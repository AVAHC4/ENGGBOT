


export const AVAILABLE_MODELS = {
    "gpt-oss": "vaaya/free",
    "gpt-oss-120b": "openai/gpt-oss-120b:free",
    "deepseek-v4-flash": "deepseek/deepseek-v4-flash:free",
    "gemma-4": "google/gemma-4-26b-a4b-it:free",
    "gpt-oss-20b": "openai/gpt-oss-20b:free",
};


const VAAYA_API_URL = "https://vaaya.ai/api/llm/v1/chat/completions";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_FALLBACK_MODEL = "openai/gpt-oss-120b";


function isTokenExhaustionError(status: number, errorText: string): boolean {
    if (status === 429 || status === 402) {
        return true;
    }
    if (status === 400 || status === 403) {
        return /token|quota|limit|credit|balance|exhaust|insufficient|exceeded/i.test(errorText);
    }
    return false;
}


interface OpenRouterClientOptions {
    apiKey?: string;
    groqApiKey?: string;
    defaultModel?: string;
    apiUrl?: string;
    groqApiUrl?: string;
    groqFallbackModel?: string;
}


interface GenerateOptions {
    prompt: string;
    model?: string;
    temperature?: number;
    max_tokens?: number;
    thinking_mode?: boolean;
    messages?: Array<{ role: string, content: string }>;
    stream?: boolean;
}


export class OpenRouterClient {
    private apiKey: string;
    private groqApiKey: string;
    private apiUrl: string;
    private groqApiUrl: string;
    private defaultModel: string;
    private groqFallbackModel: string;
    private headers: Record<string, string>;
    private groqHeaders: Record<string, string>;

    constructor(options?: OpenRouterClientOptions) {
        const envApiKey = typeof process !== 'undefined' ? process.env.VAAYA_API_KEY : undefined;
        const envGroqApiKey = typeof process !== 'undefined' ? process.env.GROQ_API_KEY : undefined;
        this.apiKey = options?.apiKey?.trim() || envApiKey?.trim() || "";
        this.groqApiKey = options?.groqApiKey?.trim() || envGroqApiKey?.trim() || "";
        this.apiUrl = options?.apiUrl || VAAYA_API_URL;
        this.groqApiUrl = options?.groqApiUrl || GROQ_API_URL;
        this.defaultModel = options?.defaultModel || AVAILABLE_MODELS["gpt-oss"];
        this.groqFallbackModel = options?.groqFallbackModel || GROQ_FALLBACK_MODEL;

        this.headers = {
            "Authorization": `Bearer ${this.apiKey}`,
            "Content-Type": "application/json",
        };
        this.groqHeaders = {
            "Authorization": `Bearer ${this.groqApiKey}`,
            "Content-Type": "application/json",
        };

        if (!this.apiKey && !this.groqApiKey) {
            console.warn("AI client initialized without VAAYA_API_KEY or GROQ_API_KEY.");
        } else if (!this.apiKey) {
            console.warn(`Vaaya AI client initialized without VAAYA_API_KEY; will use Groq fallback (${this.groqFallbackModel}).`);
        }

        console.log(`Initialized Vaaya client with model: ${this.defaultModel}${this.groqApiKey ? ` (Groq fallback: ${this.groqFallbackModel})` : ""}`);
    }


    private buildMessages(prompt: string, messages?: Array<{ role: string, content: string }>, thinking_mode = false): Array<{ role: string, content: string }> {
        const thinkingPrompt = prompt.includes("?")
            ? " Please think step by step and show your reasoning process."
            : " Please think step by step and explain your thought process.";

        if (messages && messages.length > 0) {
            if (thinking_mode) {
                const lastMsg = messages[messages.length - 1];
                if (lastMsg.role === 'user') {
                    return [...messages.slice(0, -1), { ...lastMsg, content: lastMsg.content + thinkingPrompt }];
                }
            }
            return messages;
        }

        return [{ "role": "user", "content": thinking_mode ? prompt + thinkingPrompt : prompt }];
    }


    private async requestChatCompletion(
        provider: "Vaaya" | "Groq",
        url: string,
        headers: Record<string, string>,
        payload: Record<string, unknown>,
        signal?: AbortSignal
    ): Promise<Response> {
        const response = await fetch(url, {
            method: 'POST',
            headers,
            body: JSON.stringify(payload),
            signal
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => "No error details available");
            const modelName = String(payload.model);
            console.warn(`${provider} API error for model ${modelName} (${response.status}): ${errorText}`);
            const err = new Error(`API Error: ${response.status} ${response.statusText} - ${errorText.substring(0, 200)}`) as Error & { status?: number; errorText?: string };
            err.status = response.status;
            err.errorText = errorText;
            throw err;
        }

        return response;
    }


    private async requestWithFallback(
        modelName: string,
        messagePayload: Array<{ role: string, content: string }>,
        temperature: number,
        max_tokens: number,
        stream: boolean,
        signal?: AbortSignal
    ): Promise<Response> {
        const vaayaPayload = {
            model: modelName,
            messages: messagePayload,
            temperature,
            max_tokens,
            stream
        };

        if (!this.apiKey) {
            if (this.groqApiKey) {
                console.warn(`VAAYA_API_KEY missing; routing request to Groq (${this.groqFallbackModel}).`);
                return this.requestChatCompletion(
                    "Groq",
                    this.groqApiUrl,
                    this.groqHeaders,
                    { ...vaayaPayload, model: this.groqFallbackModel },
                    signal
                );
            }
            return this.requestChatCompletion("Vaaya", this.apiUrl, this.headers, vaayaPayload, signal);
        }

        try {
            return await this.requestChatCompletion("Vaaya", this.apiUrl, this.headers, vaayaPayload, signal);
        } catch (err) {
            const typedErr = err as Error & { status?: number; errorText?: string };
            const shouldFallback =
                Boolean(this.groqApiKey) &&
                typeof typedErr.status === "number" &&
                isTokenExhaustionError(typedErr.status, typedErr.errorText || "");

            if (!shouldFallback) {
                throw err;
            }

            console.warn(`Vaaya token/rate limit hit (${typedErr.status}); falling back to Groq (${this.groqFallbackModel}).`);
            return this.requestChatCompletion(
                "Groq",
                this.groqApiUrl,
                this.groqHeaders,
                { ...vaayaPayload, model: this.groqFallbackModel },
                signal
            );
        }
    }


    async generate(options: GenerateOptions): Promise<string> {
        try {
            const { prompt, model, temperature = 0.7, max_tokens = 1024, thinking_mode = false, messages, stream = false } = options;
            const modelName = model || this.defaultModel;
            const messagePayload = this.buildMessages(prompt, messages, thinking_mode);

            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 60000);

            try {
                const response = await this.requestWithFallback(
                    modelName,
                    messagePayload,
                    temperature,
                    max_tokens,
                    stream,
                    controller.signal
                );

                const result = await response.json();
                if (result.choices && result.choices.length > 0) {
                    return result.choices[0].message.content;
                } else {
                    return "No content returned from the API.";
                }
            } finally {
                clearTimeout(timeoutId);
            }
        } catch (error) {
            console.error("Error generating AI response:", error);
            return `Error: ${error instanceof Error ? error.message : String(error)}`;
        }
    }


    async generateStream(options: GenerateOptions): Promise<ReadableStream> {
        const { prompt, model, temperature = 0.7, max_tokens = 1024, thinking_mode = false, messages } = options;
        const modelName = model || this.defaultModel;
        const messagePayload = this.buildMessages(prompt, messages, thinking_mode);

        const controller = new AbortController();
        const response = await this.requestWithFallback(
            modelName,
            messagePayload,
            temperature,
            max_tokens,
            true,
            controller.signal
        );

        return response.body!;
    }


    switchModel(modelKey: string): boolean {
        if (modelKey in AVAILABLE_MODELS) {
            this.defaultModel = AVAILABLE_MODELS[modelKey as keyof typeof AVAILABLE_MODELS];
            console.log(`Switched to model: ${this.defaultModel}`);
            return true;
        } else {
            console.log(`Model key '${modelKey}' not found. Available keys: ${Object.keys(AVAILABLE_MODELS)}`);
            return false;
        }
    }


    listModels(): Record<string, string> {
        return AVAILABLE_MODELS;
    }
}
