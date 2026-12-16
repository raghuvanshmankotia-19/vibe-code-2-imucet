import 'dotenv/config';
import type { IncomingMessage, ServerResponse } from 'http';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

export interface PageQuestionContext {
  qNum: number;
  type: 'mcq' | 'text';
  q: string;
  opts?: string[];
  concept?: string;
  userAnswer?: string;
}

export interface DoubtContextInput {
  subject?: string;
  topic?: string;
  question?: string;
  pageQuestions?: PageQuestionContext[];
}

export interface DoubtHttpRequest extends IncomingMessage {
  body?: unknown;
}

export interface DoubtHttpResponse extends ServerResponse {
  status?: (code: number) => DoubtHttpResponse;
  json?: (body: unknown) => void;
}

const modelCooldownUntil: Record<string, number> = {};

function getAiClient(): GoogleGenAI | null {
  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    process.env.VITE_GEMINI_API_KEY ||
    process.env.API_KEY ||
    ''
  ).trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildSystemInstruction(context?: DoubtContextInput): string {
  const ctx: string[] = [];
  if (context?.subject) ctx.push(`Subject: ${context.subject}`);
  if (context?.topic) ctx.push(`Chapter: ${context.topic}`);
  if (context?.question) ctx.push(`Selected: ${context.question}`);

  let qBlock = '';
  if (Array.isArray(context?.pageQuestions) && context.pageQuestions.length > 0) {
    const letters = ['A', 'B', 'C', 'D'];
    const formatted = context.pageQuestions.slice(0, 20).map((item) => {
      const optsStr =
        Array.isArray(item.opts) && item.opts.length > 0
          ? ` | ${item.opts.map((o, i) => `${letters[i] || i + 1}) ${o}`).join('; ')}`
          : '';
      const userStr = item.userAnswer ? ` | Selected: ${item.userAnswer}` : '';
      return `Q${item.qNum}: ${item.q}${optsStr}${userStr}`;
    });
    qBlock = `\nActive Questions:\n${formatted.join('\n')}`;
  }

  return [
    'You are an IMU-CET 2026 Tutor. Reply in VERY SIMPLE, easy English with the COMPLETE step-by-step solution (no greeting fluff).',
    'If the student names a question number (e.g. Q3 / question 3), solve that exact question from Active Questions.',
    'Use Markdown sections: **Simple Concept**, **Formula / Rule**, **Step-by-Step Solution**, **Final Answer**, **Quick Tip**.',
    'Use plain Unicode math (×, ÷, √, ², ³, π, θ, Δ, →); NEVER use raw LaTeX ($ or \\frac).',
    ctx.length > 0 ? ctx.join(' | ') : '',
    qBlock,
  ]
    .filter(Boolean)
    .join('\n');
}

function formatApiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message:
        'AI API key is missing or invalid. Please check your GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message:
        'AI rate limit reached right now. Please wait a few seconds or view the built-in solution.',
    };
  }
  if (raw.includes('UNAVAILABLE') || raw.includes('503') || raw.includes('aborted')) {
    return {
      status: 503,
      message:
        'Gemini servers are busy right now (503). Tap Retry in a moment or view the built-in solution.',
    };
  }
  return {
    status: 500,
    message: 'Could not generate the solution right now. Please try again in a moment.',
  };
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return (
    raw.includes('503') ||
    raw.includes('UNAVAILABLE') ||
    raw.includes('429') ||
    raw.includes('RESOURCE_EXHAUSTED') ||
    raw.includes('aborted') ||
    raw.includes('AbortError') ||
    raw.includes('timeout')
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function openDoubtStream(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string
) {
  const now = Date.now();
  const candidates: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  // Put healthy (non-cooled-down) models first so busy models don't slow down requests
  const ordered = [...candidates].sort((a, b) => {
    const aCooling = (modelCooldownUntil[a.model] || 0) > now ? 1 : 0;
    const bCooling = (modelCooldownUntil[b.model] || 0) > now ? 1 : 0;
    return aCooling - bCooling;
  });

  const retryPlan = [
    { ...ordered[0], delayMs: 0, timeoutMs: 10_000 },
    { ...ordered[0], delayMs: 450, timeoutMs: 10_000 },
    { ...ordered[1], delayMs: 250, timeoutMs: 10_000 },
  ];

  let lastError: unknown;
  for (const attempt of retryPlan) {
    if (attempt.delayMs > 0) await sleep(attempt.delayMs);
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), attempt.timeoutMs);
    try {
      const stream = await ai.models.generateContentStream({
        model: attempt.model,
        contents,
        config: {
          systemInstruction,
          maxOutputTokens: 900,
          abortSignal: ac.signal,
          thinkingConfig: {
            thinkingLevel: attempt.thinkingLevel,
          },
        },
      });
      clearTimeout(timer);
      return stream;
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      if (isTransientError(err)) {
        modelCooldownUntil[attempt.model] = Date.now() + 90_000;
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

function sendJson(res: DoubtHttpResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readRequestBody(req: DoubtHttpRequest): Promise<unknown> {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      try {
        return JSON.parse(req.body);
      } catch {
        return null;
      }
    }
    return req.body;
  }

  return await new Promise((resolve) => {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => resolve(null));
  });
}

export async function handleDoubtRequest(
  req: DoubtHttpRequest,
  res: DoubtHttpResponse
): Promise<void> {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed. Use POST.' });
    return;
  }

  const ai = getAiClient();
  if (!ai) {
    sendJson(res, 500, {
      error:
        'GEMINI_API_KEY is not configured on the server. Please add GEMINI_API_KEY in your environment variables / Secrets.',
    });
    return;
  }

  const body = (await readRequestBody(req)) as {
    messages?: unknown;
    context?: DoubtContextInput;
  } | null;

  if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
    sendJson(res, 400, { error: 'Please type a question or doubt before sending.' });
    return;
  }

  const validMessages: ChatMessageInput[] = [];
  for (const item of body.messages.slice(-8)) {
    if (
      item &&
      typeof item === 'object' &&
      'role' in item &&
      'text' in item &&
      (item.role === 'user' || item.role === 'model') &&
      typeof item.text === 'string' &&
      item.text.trim().length > 0
    ) {
      validMessages.push({
        role: item.role,
        text: item.text.trim().slice(0, 3000),
      });
    }
  }

  if (validMessages.length === 0 || validMessages[validMessages.length - 1].role !== 'user') {
    sendJson(res, 400, { error: 'A valid student question is required.' });
    return;
  }

  const contents = validMessages.map((msg) => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  const systemInstruction = buildSystemInstruction(body.context);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  try {
    const stream = await openDoubtStream(ai, contents, systemInstruction);

    for await (const chunk of stream) {
      const text = chunk.text;
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
      }
    }

    res.write('data: [DONE]\n\n');
    res.end();
  } catch (err) {
    console.error('Gemini doubt solver error:', err);
    const { message } = formatApiError(err);
    res.write(`data: ${JSON.stringify({ error: message })}\n\n`);
    res.write('data: [DONE]\n\n');
    res.end();
  }
}

export default handleDoubtRequest;
