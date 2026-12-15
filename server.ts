import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface PageQuestionContext {
  qNum: number;
  type: 'mcq' | 'text';
  q: string;
  opts?: string[];
  concept?: string;
  userAnswer?: string;
}

interface DoubtContextInput {
  subject?: string;
  topic?: string;
  question?: string;
  pageQuestions?: PageQuestionContext[];
}

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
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
  const contextLines: string[] = [];
  if (context?.subject) contextLines.push(`Active Subject Tab: ${context.subject}`);
  if (context?.topic) contextLines.push(`Active Chapter/Topic Tab: ${context.topic}`);
  if (context?.question) contextLines.push(`Directly Selected Question: ${context.question}`);

  let pageQuestionsBlock = '';
  if (Array.isArray(context?.pageQuestions) && context.pageQuestions.length > 0) {
    const letters = ['A', 'B', 'C', 'D'];
    const formatted = context.pageQuestions.slice(0, 25).map((item) => {
      const optsStr =
        Array.isArray(item.opts) && item.opts.length > 0
          ? ` | Options: ${item.opts.map((o, i) => `${letters[i] || i + 1}) ${o}`).join('; ')}`
          : '';
      const userStr = item.userAnswer ? ` | Student selected: ${item.userAnswer}` : '';
      return `Q${item.qNum}: ${item.q}${optsStr}${userStr}`;
    });
    pageQuestionsBlock = `\nQuestions Currently Open on the Student's Screen (${context.topic || 'Current Tab'}):\n${formatted.join('\n')}`;
  }

  return [
    'You are a fast, friendly, expert IMU-CET 2026 Doubt-Solving Tutor.',
    '',
    'Rules:',
    '1. Start IMMEDIATELY with the solution—no long greetings or filler.',
    '2. If the student mentions a question number (e.g., "Q3", "question 3", "3rd", "explain 7", "why is my answer wrong in Q4"), AUTOMATICALLY find that exact question from the "Questions Currently Open on the Student\'s Screen" list below and solve it right away. Never ask them to paste a question that is already in the list.',
    '3. Use VERY SIMPLE, easy-to-understand English so any Class 11/12 student grasps it immediately.',
    '4. Always give the COMPLETE, FULL step-by-step solution (never skip calculation, unit conversion, or reasoning steps).',
    '5. Format cleanly with Markdown:',
    '   - **Question**: briefly state which question is being solved (e.g., Q3 from the active chapter)',
    '   - **Simple Concept**: 1–2 easy sentences',
    '   - **Formula / Rule**: clearly written',
    '   - **Full Step-by-Step Solution**: numbered steps with every substitution & calculation',
    '   - **Final Answer**: bold (include option letter if MCQ)',
    '   - **Quick Exam Tip**: 1 short shortcut or trap to avoid',
    '6. NEVER use LaTeX or TeX syntax (NO dollar signs $, NO \\frac, NO \\times, NO \\Delta, NO \\left/\\right). Write math in plain readable text with Unicode symbols, e.g., K = (1/2) × m × v², ΔK/K × 100 = Δm/m × 100 + 2 × (Δv/v × 100).',
    contextLines.length > 0 ? `\nCurrent Tab Context:\n${contextLines.join('\n')}` : '',
    pageQuestionsBlock,
  ].join('\n');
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
        'Too many requests right now. Please wait a few seconds and try asking your doubt again.',
    };
  }
  if (raw.includes('UNAVAILABLE') || raw.includes('503')) {
    return {
      status: 503,
      message:
        'The AI tutor is experiencing temporary high demand. Please try sending your doubt again in a moment.',
    };
  }
  return {
    status: 500,
    message: 'Could not generate the solution right now. Please try again in a moment.',
  };
}

function isTransientError(err: unknown): boolean {
  const raw = err instanceof Error ? err.message : String(err);
  return raw.includes('503') || raw.includes('UNAVAILABLE') || raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED');
}

async function openDoubtStream(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string
) {
  const attempts: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  let lastError: unknown;
  for (const attempt of attempts) {
    try {
      return await ai.models.generateContentStream({
        model: attempt.model,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: attempt.thinkingLevel,
          },
        },
      });
    } catch (err) {
      lastError = err;
      if (!isTransientError(err)) {
        throw err;
      }
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/doubt', async (req: Request, res: Response) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(500).json({
        error:
          'GEMINI_API_KEY is not configured. Please add it in Settings > Secrets to enable the AI Doubt Solver.',
      });
      return;
    }

    const body = req.body as {
      messages?: unknown;
      context?: DoubtContextInput;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      res.status(400).json({ error: 'Please type a question or doubt before sending.' });
      return;
    }

    const validMessages: ChatMessageInput[] = [];
    for (const item of body.messages.slice(-16)) {
      if (
        item &&
        typeof item === 'object' &&
        ('role' in item) &&
        ('text' in item) &&
        (item.role === 'user' || item.role === 'model') &&
        typeof item.text === 'string' &&
        item.text.trim().length > 0
      ) {
        validMessages.push({
          role: item.role,
          text: item.text.trim().slice(0, 4000),
        });
      }
    }

    if (validMessages.length === 0 || validMessages[validMessages.length - 1].role !== 'user') {
      res.status(400).json({ error: 'A valid student question is required.' });
      return;
    }

    const contents = validMessages.map((msg) => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const systemInstruction = buildSystemInstruction(body.context);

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
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`IMU-CET 2026 Portal running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
