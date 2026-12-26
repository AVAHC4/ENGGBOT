import { NextResponse } from 'next/server';
import {
  AVAILABLE_MODELS,
  CONTINUATION_MAX_TOKENS,
  DEFAULT_MAX_TOKENS,
  MAX_CONTINUATIONS,
  THINKING_MAX_TOKENS,
  OpenRouterClient
} from '@/lib/ai/openrouter-client';
import { processAIResponse, BOT_CONFIG, generateMarkdownSystemPrompt, isIdentityQuestion, EXACT_IDENTITY_REPLY } from '@/lib/ai/response-middleware';
import { ENGINEERING_SYSTEM_PROMPT } from '@/lib/prompts/engineering-prompt';
import { getPredefinedAnswer } from '@/lib/ai/predefined-answers';

export const runtime = 'nodejs';

const CONTINUATION_INSTRUCTION =
  'Continue exactly from where your previous message stopped. Do not repeat any text already written, and finish all remaining sections with a complete, clear ending.';

interface StreamPassResult {
  content: string;
  finishReason: string | null;
  error: string | null;
}

function extractStreamError(error: unknown): string {
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object') {
    const maybeMessage = (error as { message?: unknown }).message;
    if (typeof maybeMessage === 'string' && maybeMessage.trim()) {
      return maybeMessage;
    }
    return JSON.stringify(error);
  }
  return 'Upstream streaming error';
}

function processOpenRouterStream(
  initialStream: ReadableStream,
  userMessage: string,
  options: {
    openRouterClient: OpenRouterClient;
    modelName: string;
    messages: Array<{ role: string; content: string }>;
    thinkingMode: boolean;
    abortController: AbortController;
  },
  encoder = new TextEncoder()
): ReadableStream {
  let activeReader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  let isCanceled = false;

  return new ReadableStream({
    async start(controller) {
      let isClosed = false;

      const safeEnqueue = (chunk: Uint8Array) => {
        try {
          if (!isClosed && !isCanceled) {
            controller.enqueue(chunk);
          }
        } catch {
          isClosed = true;
        }
      };

      const safeClose = () => {
        try {
          if (!isClosed) {
            isClosed = true;
            controller.close();
          }
        } catch {
          isClosed = true;
        }
      };

      const consumePass = async (stream: ReadableStream): Promise<StreamPassResult> => {
        const reader = stream.getReader();
        activeReader = reader;
        const decoder = new TextDecoder();
        let buffer = '';
        let passContent = '';
        let finishReason: string | null = null;
        let error: string | null = null;

        const handleLine = (rawLine: string) => {
          const line = rawLine.trim();
          if (!line || !line.startsWith('data:')) return;

          const jsonData = line.slice(5).trim();
          if (!jsonData || jsonData === '[DONE]') return;

          try {
            const data = JSON.parse(jsonData);

            if (data.error) {
              error = extractStreamError(data.error);
              return;
            }

            const choice = data.choices?.[0];
            if (!choice) return;

            const content = choice.delta?.content;
            if (typeof content === 'string' && content.length > 0) {
              passContent += content;
              const processedContent = processAIResponse(content, userMessage);
              safeEnqueue(encoder.encode(`data: ${JSON.stringify({ text: processedContent })}\n\n`));
            }

            if (typeof choice.finish_reason === 'string' && choice.finish_reason.length > 0) {
              finishReason = choice.finish_reason;
            }
          } catch (e) {
            console.error('Error processing stream line:', e, 'Line:', line);
          }
        };

        try {
          while (!isCanceled) {
            const { done, value } = await reader.read();
            if (done) break;

            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n');
            buffer = lines.pop() || '';

            for (const line of lines) {
              handleLine(line);
            }
          }

          if (!isCanceled) {
            buffer += decoder.decode();
            if (buffer.trim()) {
              for (const line of buffer.split('\n')) {
                handleLine(line);
              }
            }
          }
        } finally {
          if (activeReader === reader) {
            activeReader = null;
          }
          try {
            reader.releaseLock();
          } catch {
            // Reader may already be canceled or released
          }
        }

        return { content: passContent, finishReason, error };
      };

      try {
        let result = await consumePass(initialStream);
        let totalContent = result.content;

        // If thinking tokens consumed the entire budget with no visible text, retry once without thinking prompt
        if (
          !isCanceled &&
          !result.error &&
          result.finishReason === 'length' &&
          totalContent.trim().length === 0 &&
          options.thinkingMode
        ) {
          console.warn('Thinking mode exhausted output budget before emitting content; retrying without thinking prompt.');
          try {
            const retryStream = await options.openRouterClient.generateStream({
              prompt: '',
              model: options.modelName,
              messages: options.messages,
              temperature: 0.7,
              max_tokens: THINKING_MAX_TOKENS,
              thinking_mode: false,
              stream: true,
              signal: options.abortController.signal
            });
            result = await consumePass(retryStream);
            totalContent += result.content;
          } catch (retryError) {
            console.error('Retry after empty thinking exhaustion failed:', retryError);
            if (!result.error) {
              result.error = retryError instanceof Error ? retryError.message : String(retryError);
            }
          }
        }

        // Automatically continue when the upstream model stops due to finish_reason === "length"
        let continuations = 0;
        while (
          !isCanceled &&
          !result.error &&
          result.finishReason === 'length' &&
          totalContent.trim().length > 0 &&
          continuations < MAX_CONTINUATIONS
        ) {
          continuations++;
          console.info(`Response hit length limit; starting continuation ${continuations}/${MAX_CONTINUATIONS}.`);

          const continuationMessages = [
            ...options.messages,
            { role: 'assistant', content: totalContent },
            { role: 'user', content: CONTINUATION_INSTRUCTION }
          ];

          try {
            const nextStream = await options.openRouterClient.generateStream({
              prompt: '',
              model: options.modelName,
              messages: continuationMessages,
              temperature: 0.7,
              max_tokens: CONTINUATION_MAX_TOKENS,
              thinking_mode: false,
              stream: true,
              signal: options.abortController.signal
            });
            result = await consumePass(nextStream);
            if (!result.content) {
              break;
            }
            totalContent += result.content;
          } catch (contError) {
            console.warn(`Continuation ${continuations} failed; ending cleanly with generated output:`, contError);
            break;
          }
        }

        if (!isCanceled && result.error && totalContent.trim().length === 0) {
          safeEnqueue(encoder.encode(`data: ${JSON.stringify({ error: result.error })}\n\n`));
        }

        if (!isCanceled) {
          safeEnqueue(encoder.encode(`data: [DONE]\n\n`));
        }
      } catch (error) {
        if (!isCanceled) {
          console.error('Stream processing error:', error);
          isClosed = true;
          controller.error(error);
        }
      } finally {
        safeClose();
      }
    },

    async cancel() {
      isCanceled = true;
      options.abortController.abort();
      if (activeReader) {
        await activeReader.cancel().catch(() => { });
      }
    }
  });
}

function formatConversationHistory(history: any[]): Array<{ role: string, content: string }> {
  if (!history || history.length === 0) return [];

  return history.map(msg => {
    const role = msg.isUser ? 'user' : 'assistant';
    return { role, content: msg.content };
  });
}
export async function POST(request: Request) {
  try {
    const {
      message,
      rawMessage,
      hasAttachments = false,
      model = AVAILABLE_MODELS["gpt-oss"],
      thinkingMode = true,
      engineeringMode = false,
      conversationHistory = []
    } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required and must be a string' },
        { status: 400 }
      );
    }

    const identityProbeText = typeof rawMessage === 'string' && rawMessage.trim().length > 0 ? rawMessage : message;

    // ── Predefined answers – stream in chunks to feel natural (3-5s) ──
    const predefined = getPredefinedAnswer(identityProbeText);
    if (predefined) {
      const encoder = new TextEncoder();

      // Split answer into small word-based chunks for realistic streaming
      const words = predefined.split(/(\s+)/); // keep whitespace as separate tokens
      const CHUNK_SIZE = 6; // words per chunk
      const chunks: string[] = [];
      for (let i = 0; i < words.length; i += CHUNK_SIZE) {
        chunks.push(words.slice(i, i + CHUNK_SIZE).join(''));
      }
      // Target ~4 seconds total; compute delay per chunk
      const totalMs = 6000;
      const delayMs = Math.max(15, Math.floor(totalMs / chunks.length));

      const stream = new ReadableStream({
        async start(controller) {
          try {
            for (const chunk of chunks) {
              const event = `data: ${JSON.stringify({ text: chunk })}\n\n`;
              controller.enqueue(encoder.encode(event));
              await new Promise(resolve => setTimeout(resolve, delayMs));
            }
            controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
            controller.close();
          } catch {
            controller.close();
          }
        }
      });

      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache, no-transform',
          'Connection': 'keep-alive',
          'Transfer-Encoding': 'chunked',
          'X-Accel-Buffering': 'no'
        }
      });
    }

    if (isIdentityQuestion(identityProbeText)) {
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        start(controller) {
          const event = `data: ${JSON.stringify({ text: EXACT_IDENTITY_REPLY })}\n\n`;
          controller.enqueue(encoder.encode(event));
          const doneEvent = `data: [DONE]\n\n`;
          controller.enqueue(encoder.encode(doneEvent));
          controller.close();
        }
      });
      return new Response(stream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache, no-transform',
          'Connection': 'keep-alive',
          'Transfer-Encoding': 'chunked',
          'X-Accel-Buffering': 'no'
        }
      });
    }
    const apiKey = process.env.VAAYA_API_KEY;
    const groqApiKey = process.env.GROQ_API_KEY;
    console.log("Debug: VAAYA_API_KEY present:", !!apiKey, "GROQ_API_KEY present:", !!groqApiKey);
    if (!apiKey && !groqApiKey) {
      console.warn("Neither VAAYA_API_KEY nor GROQ_API_KEY is set. Configure these env vars in production.");
    } else if (!groqApiKey) {
      console.warn("GROQ_API_KEY is not set; Groq fallback is disabled.");
    }
    const openRouterClient = new OpenRouterClient({ apiKey, groqApiKey });

    const modelName = AVAILABLE_MODELS["gpt-oss"];

    const messages = [];

    messages.push({
      role: 'system',
      content: engineeringMode ? ENGINEERING_SYSTEM_PROMPT : generateMarkdownSystemPrompt()
    });


    if (conversationHistory && conversationHistory.length > 0) {

      const formattedMessages = formatConversationHistory(conversationHistory);
      messages.push(...formattedMessages);
    }

    messages.push({
      role: 'user',
      content: hasAttachments
        ? `${message} (The user has also provided some files or attachments with this message)`
        : message,
    });

    try {
      const abortController = new AbortController();

      const stream = await openRouterClient.generateStream({
        prompt: "",
        model: modelName,
        messages: messages,
        temperature: 0.7,
        max_tokens: thinkingMode ? THINKING_MAX_TOKENS : DEFAULT_MAX_TOKENS,
        thinking_mode: thinkingMode,
        stream: true,
        signal: abortController.signal
      });

      const processedStream = processOpenRouterStream(stream, identityProbeText, {
        openRouterClient,
        modelName,
        messages,
        thinkingMode,
        abortController
      });

      return new Response(processedStream, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache, no-transform',
          'Connection': 'keep-alive',
          'Transfer-Encoding': 'chunked',
          'X-Accel-Buffering': 'no'
        }
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      console.error("Error generating streaming response:", errorMessage, error);
      return new Response(`data: ${JSON.stringify({ error: `Error generating streaming response: ${errorMessage}` })}\n\ndata: [DONE]\n\n`, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive'
        }
      });
    }
  } catch (error) {
    console.error('Error processing chat message:', error);
    return NextResponse.json(
      { error: 'Failed to process your message' },
      { status: 500 }
    );
  }
}
