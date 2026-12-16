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

function sanitizeQuestions(rawList: RawGeneratedQuestion[]) {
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
        placeholder: (item.placeholder || 'Type or speak your answer...').trim(),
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

  return sanitized.slice(0, 20);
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
  } | null;

  if (!body?.topicTitle || !body?.subject) {
    sendJson(res, 400, { error: 'Subject and topic title are required.' });
    return;
  }

  const prompt = [
    `Generate a brand-new, high-yield 20-question IMU-CET 2026 practice set (Set ${body.setNumber || 5}) for:`,
    `Subject: ${body.subject}`,
    `Chapter/Topic: ${body.topicTitle}`,
    body.topicDesc ? `Syllabus Scope: ${body.topicDesc}` : '',
    '',
    'Requirements:',
    '- Return EXACTLY 20 original exam-level questions matching real IMU-CET PYQ patterns (Class 11/12 NCERT + Merchant Navy aptitude/English/maritime standards).',
    '- Make 17 questions type "mcq" (4 clear options in "opts", correct 0-based index 0..3 in "ans") and 3 questions type "text" (short one-word or numeric fill-in-the-blank with "accepted" lowercase variants and "displayAns").',
    '- Write clear, complete step-by-step explanations ("exp") in simple language using Unicode math symbols (×, ÷, √, ², ³, π, θ, Δ, →) — NO raw LaTeX $ signs.',
    '- Ensure every mathematical calculation, chemical equation, and factual answer is 100% verified and accurate.',
    Array.isArray(body.existingSample) && body.existingSample.length > 0
      ? `Avoid repeating these existing questions:\n${body.existingSample.slice(0, 12).map((q) => `- ${q}`).join('\n')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  const config = {
    responseMimeType: 'application/json',
    responseSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          type: { type: Type.STRING, description: '"mcq" or "text"' },
          q: { type: Type.STRING, description: 'Question statement' },
          opts: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Exactly 4 options for mcq, empty array for text',
          },
          ans: { type: Type.INTEGER, description: '0-3 index of correct option for mcq' },
          accepted: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: 'Accepted lowercase answers for text questions',
          },
          displayAns: { type: Type.STRING, description: 'Clean display answer for text questions' },
          placeholder: { type: Type.STRING, description: 'Input hint for text questions' },
          concept: { type: Type.STRING, description: 'Short concept name (2-5 words)' },
          exp: { type: Type.STRING, description: 'Easy step-by-step full solution' },
        },
        required: ['type', 'q', 'concept', 'exp'],
      },
    },
  };

  const modelsToTry: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
  ];

  let lastError: unknown;
  for (const attempt of modelsToTry) {
    try {
      const response = await ai.models.generateContent({
        model: attempt.model,
        contents: prompt,
        config: {
          ...config,
          thinkingConfig: {
            thinkingLevel: attempt.thinkingLevel,
          },
        },
      });

      const rawText = (response.text ?? '[]').trim();
      const parsed = JSON.parse(rawText) as RawGeneratedQuestion[];
      const questions = sanitizeQuestions(Array.isArray(parsed) ? parsed : []);

      if (questions.length < 10) {
        throw new Error('Generated too few valid questions.');
      }

      sendJson(res, 200, { questions });
      return;
    } catch (err) {
      lastError = err;
    }
  }

  console.error('Question set generation error:', lastError);
  sendJson(res, 500, {
    error: 'Could not generate a fresh question set right now. Please try again in a moment.',
  });
}

export default handleGenerateQuestionsRequest;
