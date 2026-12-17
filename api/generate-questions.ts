import 'dotenv/config';
import type { IncomingMessage, ServerResponse } from 'http';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

interface GenerateRequest extends IncomingMessage {
  body?: unknown;
}

interface GenerateResponse extends ServerResponse {
  status?: (code: number) => GenerateResponse;
  json?: (body: unknown) => void;
}

interface RawGeneratedQuestion {
  type?: string;
  q?: string;
  opts?: string[];
  ans?: number;
  accepted?: string[];
  displayAns?: string;
  placeholder?: string;
  concept?: string;
  exp?: string;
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

function sendJson(res: GenerateResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readBody(req: GenerateRequest): Promise<unknown> {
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

function sanitizeQuestions(rawList: RawGeneratedQuestion[], limit: number) {
  const sanitized: Array<
    | {
        type: 'mcq';
        q: string;
        opts: string[];
        ans: number;
        concept: string;
        exp: string;
      }
    | {
        type: 'text';
        q: string;
        accepted: string[];
        displayAns: string;
        placeholder: string;
        concept: string;
        exp: string;
      }
  > = [];

  for (const item of rawList) {
    if (!item || typeof item.q !== 'string' || !item.q.trim()) continue;
    const concept = (item.concept || 'IMU-CET Key Concept').trim();
    const exp = (item.exp || 'Apply standard NCERT / IMU-CET principles step by step.').trim();

    if (
      item.type === 'text' &&
      typeof item.displayAns === 'string' &&
      item.displayAns.trim().length > 0
    ) {
      const displayAns = item.displayAns.trim();
      const acceptedRaw = Array.isArray(item.accepted) ? item.accepted : [displayAns];
      const accepted = acceptedRaw
        .map((s) => String(s).trim().toLowerCase())
        .filter((s) => s.length > 0);
      if (accepted.length === 0) accepted.push(displayAns.toLowerCase());

      sanitized.push({
        type: 'text',
        q: item.q.trim(),
        accepted,
        displayAns,
        placeholder: (item.placeholder || 'Type or speak answer...').trim(),
        concept,
        exp,
      });
    } else if (Array.isArray(item.opts) && item.opts.length >= 4) {
      const opts = item.opts.slice(0, 4).map((o) => String(o).trim());
      if (opts.some((o) => !o)) continue;
      const ans =
        typeof item.ans === 'number' && item.ans >= 0 && item.ans <= 3 ? Math.floor(item.ans) : 0;
      sanitized.push({
        type: 'mcq',
        q: item.q.trim(),
        opts,
        ans,
        concept,
        exp,
      });
    }
  }

  return sanitized.slice(0, limit);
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

export async function handleGenerateQuestionsRequest(
  req: GenerateRequest,
  res: GenerateResponse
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
        'GEMINI_API_KEY is not configured on the server. Please add GEMINI_API_KEY in Settings > Secrets.',
    });
    return;
  }

  const body = (await readBody(req)) as {
    subject?: string;
    topicTitle?: string;
    topicDesc?: string;
    existingSample?: string[];
    setNumber?: number;
    count?: number;
    pyqPattern?: boolean;
  } | null;

  if (!body?.topicTitle || !body?.subject) {
    sendJson(res, 400, { error: 'Subject and topic title are required.' });
    return;
  }

  const count = Math.min(20, Math.max(5, Number(body.count) || 10));
  const textCount = body.pyqPattern ? 0 : count >= 10 ? 2 : 1;
  const mcqCount = count - textCount;
  const avoidList = Array.isArray(body.existingSample)
    ? body.existingSample
        .map((s) => String(s || '').trim().slice(0, 95))
        .filter(Boolean)
        .slice(0, 35)
    : [];

  const prompt = [
    `Create ${count} brand-new, non-repeating IMU-CET 2026 questions (Set ${body.setNumber || 5}) for ${body.subject} — ${body.topicTitle}.`,
    body.topicDesc ? `Scope: ${body.topicDesc}` : '',
    body.pyqPattern
      ? `All ${count} must be "mcq" (4 distinct opts, 0-3 ans) matching real IMU-CET PYQ difficulty & conceptual depth.`
      : `Mix: ${mcqCount} "mcq" (4 opts, 0-3 ans) + ${textCount} "text" (1-word/number accepted[], displayAns).`,
    'CRITICAL: Invent fresh numerical values and distinct problem scenarios. NEVER repeat or paraphrase any question in Avoid-repeating.',
    'Keep "exp" clear and concise (2-3 short steps) using Unicode math (×, ÷, √, ², π, θ, Δ, →), NO LaTeX $.',
    avoidList.length > 0 ? `Avoid-repeating:\n- ${avoidList.join('\n- ')}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const config = {
    responseMimeType: 'application/json',
    maxOutputTokens: count >= 10 ? 2800 : 1600,
    responseSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING },
          q: { type: Type.STRING },
          opts: { type: Type.ARRAY, items: { type: Type.STRING } },
          ans: { type: Type.INTEGER },
          accepted: { type: Type.ARRAY, items: { type: Type.STRING } },
          displayAns: { type: Type.STRING },
          concept: { type: Type.STRING },
          exp: { type: Type.STRING },
        },
        required: ['type', 'q', 'concept', 'exp'],
      },
    },
  };

  const now = Date.now();
  const candidates: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  const ordered = [...candidates].sort((a, b) => {
    const aCooling = (modelCooldownUntil[a.model] || 0) > now ? 1 : 0;
    const bCooling = (modelCooldownUntil[b.model] || 0) > now ? 1 : 0;
    return aCooling - bCooling;
  });

  const retryPlan = [
    { ...ordered[0], delayMs: 0, timeoutMs: 15_000 },
    { ...ordered[0], delayMs: 500, timeoutMs: 15_000 },
    { ...ordered[1], delayMs: 250, timeoutMs: 12_000 },
  ];

  let lastError: unknown;
  for (const attempt of retryPlan) {
    if (attempt.delayMs > 0) await sleep(attempt.delayMs);
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), attempt.timeoutMs);
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: prompt,
        config: {
          ...config,
          abortSignal: ac.signal,
          thinkingConfig: {
            thinkingLevel: attempt.thinkingLevel,
          },
        },
      });
      clearTimeout(timer);

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText) as RawGeneratedQuestion[];
      const questions = sanitizeQuestions(Array.isArray(parsed) ? parsed : [], count);

      if (questions.length < Math.min(5, count)) {
        throw new Error('Generated too few valid questions.');
      }

      sendJson(res, 200, { questions });
      return;
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
      if (isTransientError(err)) {
        modelCooldownUntil[attempt.model] = Date.now() + 90_000;
      }
    }
  }

  console.error('Question set generation error:', lastError);
  const rawErr = lastError instanceof Error ? lastError.message : String(lastError);
  if (rawErr.includes('503') || rawErr.includes('UNAVAILABLE') || rawErr.includes('aborted')) {
    sendJson(res, 503, {
      error:
        'Gemini AI servers are temporarily busy (503). Retry in a moment or switch to Unnati 200-Q Mock!',
    });
    return;
  }
  sendJson(res, 500, {
    error:
      'Could not generate a fresh AI set right now. Retry in a moment or try Unnati 200-Q Mock!',
  });
}

export default handleGenerateQuestionsRequest;
