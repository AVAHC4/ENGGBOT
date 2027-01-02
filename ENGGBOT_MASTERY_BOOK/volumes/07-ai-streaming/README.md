# 07 · Artificial Intelligence and Streaming Chat Systems

[All volumes](../../TABLE_OF_CONTENTS.md)

## 07.01 Models and inference

Prior study — 06.07. Specification lines 750–754.

Artificial intelligence · Machine learning · Neural networks · Large language models · Training versus inference

## 07.02 Tokens, prompts and limits

Prior study — 07.01. Specification lines 755–768.

Tokens · Context windows · Prompts · System and user messages · Reasoning models · Temperature and generation settings · Token limits · Rate limits · API-based model inference

## 07.03 Provider selection and fallback

Prior study — 07.02. Specification lines 769–774.

Vaaya AI · Groq · OpenAI-compatible APIs · Model configuration · Provider selection · Provider fallback

## 07.04 Budgets, retries and modes

Prior study — 07.03. Specification lines 775–779.

Token-budget estimation · Automatic continuation · Retry logic · Thinking mode · Engineering mode

## 07.05 Answers and middleware

Prior study — 07.04. Specification lines 780–788.

Predefined answers · Response middleware · Prompt construction · Error handling

## 07.06 From bytes to streamed events

Prior study — 07.05. Specification lines 789–795.

Why streaming exists · Traditional HTTP responses versus streaming responses · Network chunks · UTF-8 encoding · TextDecoder · ReadableStream · Server-Sent Events

## 07.07 Buffering, stopping and progressive display

Prior study — 07.06. Specification lines 796–803.

SSE framing · Partial-line buffering · Stream cancellation · AbortController · Client-side progressive rendering

## 07.08 Trace provider and UI branches

Prior study — 07.07. Specification lines 804–821.

`AI_UI/src/app/api/chat/route.ts` · `AI_UI/src/app/api/chat/stream/route.ts` · `AI_UI/src/lib/ai/openrouter-client.ts` · `AI_UI/src/lib/ai/response-middleware.ts` · `AI_UI/src/lib/ai/predefined-answers.ts` · `AI_UI/src/lib/ai/preload-client.ts` · `AI_UI/src/lib/prompts/engineering-prompt.ts` · `AI_UI/src/context/chat-context.tsx` · Relevant chat UI files

End with revision, practical project, oral exam, written assessment, checklist and targeted review.
