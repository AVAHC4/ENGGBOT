import { NextResponse } from 'next/server';
import { AVAILABLE_MODELS, OpenRouterClient } from '@/lib/ai/openrouter-client';
import { processAIResponse, BOT_CONFIG, generateMarkdownSystemPrompt, isIdentityQuestion, EXACT_IDENTITY_REPLY } from '@/lib/ai/response-middleware';
import { ENGINEERING_SYSTEM_PROMPT } from '@/lib/prompts/engineering-prompt';
import { getPredefinedAnswer } from '@/lib/ai/predefined-answers';

export const runtime = 'nodejs';

function processOpenRouterStream(
  stream: ReadableStream,
  userMessage: string,
  encoder = new TextEncoder(),
  decoder = new TextDecoder()
): ReadableStream {
  const reader = stream.getReader();

  return new ReadableStream({
    async start(controller) {
      let isClosed = false;

      const safeEnqueue = (chunk: Uint8Array) => {
        try {
          if (!isClosed) {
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

      try {
        let buffer = '';
        let doneSent = false;

        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split('\n');
          buffer = lines.pop() || '';

          for (const line of lines) {
            if (line.trim() === '') continue;
            if (!line.startsWith('data:')) continue;

            try {
              const jsonData = line.slice(5).trim();
              if (!jsonData) continue;

              if (jsonData === "[DONE]") {
                safeEnqueue(encoder.encode(`data: [DONE]\n\n`));
                doneSent = true;
                continue;
              }
              const data = JSON.parse(jsonData);

              if (data.choices && data.choices[0]?.delta?.content) {
                const content = data.choices[0].delta.content;
                const processedContent = processAIResponse(content, userMessage);
                const event = `data: ${JSON.stringify({ text: processedContent })}\n\n`;
                safeEnqueue(encoder.encode(event));
              }
            } catch (e) {
              console.error("Error processing stream line:", e, "Line:", line);
              continue;
            }
          }
        }

        // Only send [DONE] if it wasn't already sent from the upstream data
        if (!doneSent) {
          safeEnqueue(encoder.encode(`data: [DONE]\n\n`));
        }
      } catch (error) {
        console.error("Stream processing error:", error);
        if (!isClosed) {
          isClosed = true;
          controller.error(error);
        }
      } finally {
        safeClose();
      }
    },

    async cancel() {
      await reader.cancel();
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

      const stream = await openRouterClient.generateStream({
        prompt: "",
        model: modelName,
        messages: messages,
        temperature: 0.7,
        max_tokens: 1024,
        thinking_mode: thinkingMode,
        stream: true
      });

      const processedStream = processOpenRouterStream(stream, identityProbeText);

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
