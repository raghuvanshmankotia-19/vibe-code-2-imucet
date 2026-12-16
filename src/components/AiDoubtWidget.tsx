import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Markdown from 'react-markdown';
import {
  Bot,
  Loader2,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import type { SyllabusQuestion, SyllabusTopic } from '../types/syllabus';

export interface DoubtMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  retryPrompt?: string;
  fallbackQIndex?: number;
}

export interface ExternalDoubtRequest {
  id: number;
  prompt: string;
  questionSummary?: string;
}

interface AiDoubtWidgetProps {
  subjectName: string;
  currentTopic: SyllabusTopic;
  activeQuestions: SyllabusQuestion[];
  variantLabel: string;
  currentAnswers: Record<number, number | string>;
  externalRequest: ExternalDoubtRequest | null;
  onConsumeExternalRequest: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: { resultIndex: number; results: ArrayLike<{ 0: { transcript: string } }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

export function AiDoubtWidget({
  subjectName,
  currentTopic,
  activeQuestions,
  variantLabel,
  currentAnswers,
  externalRequest,
  onConsumeExternalRequest,
}: AiDoubtWidgetProps) {
  const topicTitle = currentTopic.title;
  const [isOpen, setIsOpen] = useState(false);

  const pageQuestions = useMemo(
    () =>
      activeQuestions.map((qObj, idx) => {
        const rawAns = currentAnswers[idx];
        let userAnswer: string | undefined;
        if (qObj.type === 'mcq' && typeof rawAns === 'number') {
          userAnswer = `${OPTION_LETTERS[rawAns]}. ${qObj.opts[rawAns]}`;
        } else if (qObj.type === 'text' && typeof rawAns === 'string' && rawAns.trim()) {
          userAnswer = rawAns.trim();
        }
        return {
          qNum: idx + 1,
          type: qObj.type,
          q: qObj.q,
          opts: qObj.type === 'mcq' ? qObj.opts : undefined,
          concept: qObj.concept,
          userAnswer,
        };
      }),
    [activeQuestions, currentAnswers]
  );
  const [messages, setMessages] = useState<DoubtMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [micHint, setMicHint] = useState<string | null>(null);
  const [referencedQuestion, setReferencedQuestion] = useState<string | undefined>(undefined);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const messagesRef = useRef<DoubtMessage[]>(messages);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const stopMic = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      stopMic();
    };
  }, [stopMic]);

  const sendDoubt = useCallback(
    async (rawText: string, overrideQuestionContext?: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isStreaming) return;

      stopMic();
      setMicHint(null);
      setInput('');

      const activeQuestionCtx = overrideQuestionContext ?? referencedQuestion;
      if (overrideQuestionContext) {
        setReferencedQuestion(overrideQuestionContext);
      }

      const userMsg: DoubtMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      const assistantId = `m-${Date.now() + 1}`;
      const assistantPlaceholder: DoubtMessage = {
        id: assistantId,
        role: 'model',
        text: '',
      };

      const historyToSend = [
        ...messagesRef.current
          .filter((m) => !m.isError && m.text.trim().length > 0)
          .map((m) => ({ role: m.role, text: m.text })),
        { role: 'user' as const, text: trimmed },
      ];

      setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const combinedRef = `${trimmed} ${activeQuestionCtx || ''}`;
      const numMatches = [...combinedRef.matchAll(/(?:\bq(?:uestion)?\s*#?|\bno\.?\s*|^|\b)(\d{1,2})(?:st|nd|rd|th)?\b/gi)]
        .map((m) => parseInt(m[1], 10))
        .filter((n) => n >= 1 && n <= pageQuestions.length);
      const uniqueNums = Array.from(new Set(numMatches));

      // Low-power context: send ONLY the referenced question(s) instead of all 20
      const compactPageQuestions =
        uniqueNums.length > 0
          ? pageQuestions.filter((pq) => uniqueNums.includes(pq.qNum))
          : [];
      const fallbackQIndex = uniqueNums.length === 1 ? uniqueNums[0] - 1 : undefined;

      try {
        const requestPayload = JSON.stringify({
          messages: historyToSend,
          context: {
            subject: subjectName,
            topic: topicTitle,
            question: activeQuestionCtx,
            pageQuestions: compactPageQuestions,
          },
        });

        const fetchDoubt = () =>
          fetch('/api/doubt', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: requestPayload,
          });

        let res: Response;
        try {
          res = await fetchDoubt();
          if (res.status === 502 || res.status === 503 || res.status === 504) {
            await new Promise((r) => setTimeout(r, 1200));
            res = await fetchDoubt();
          }
        } catch (firstNetErr) {
          if (firstNetErr instanceof Error && firstNetErr.name === 'AbortError') throw firstNetErr;
          await new Promise((r) => setTimeout(r, 1200));
          res = await fetchDoubt();
        }

        if (!res.ok) {
          let errMsg = `AI Doubt Solver returned HTTP ${res.status}. Please try again.`;
          try {
            const errJson = (await res.json()) as { error?: string };
            if (errJson.error) errMsg = errJson.error;
          } catch {
            if (res.status === 404 || res.status === 405) {
              errMsg =
                'AI Doubt Solver API (/api/doubt) is not active on this host. Make sure the backend server and GEMINI_API_KEY are configured.';
            }
          }
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? { ...m, text: errMsg, isError: true, retryPrompt: trimmed, fallbackQIndex }
                : m
            )
          );
          return;
        }

        const reader = res.body?.getReader();
        if (!reader) {
          throw new Error('Streaming response unavailable.');
        }

        const decoder = new TextDecoder();
        let buffer = '';
        let accumulated = '';
        let streamError: string | null = null;

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const cleaned = line.trim();
            if (!cleaned.startsWith('data:')) continue;
            const payload = cleaned.slice(5).trim();
            if (!payload || payload === '[DONE]') continue;

            try {
              const parsed = JSON.parse(payload) as { text?: string; error?: string };
              if (parsed.error) {
                streamError = parsed.error;
              } else if (parsed.text) {
                accumulated += parsed.text;
                setMessages((prev) =>
                  prev.map((m) => (m.id === assistantId ? { ...m, text: accumulated } : m))
                );
              }
            } catch {
              // Skip malformed partial chunk
            }
          }
        }

        if (streamError) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    text: accumulated ? `${accumulated}\n\n**Error:** ${streamError}` : streamError,
                    isError: !accumulated,
                    retryPrompt: !accumulated ? trimmed : undefined,
                    fallbackQIndex: !accumulated ? fallbackQIndex : undefined,
                  }
                : m
            )
          );
        } else if (!accumulated.trim()) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId
                ? {
                    ...m,
                    text: 'No response was received. Please try asking your doubt again.',
                    isError: true,
                    retryPrompt: trimmed,
                    fallbackQIndex,
                  }
                : m
            )
          );
        }
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  text: 'Network issue while solving your doubt. Please check your connection and try again.',
                  isError: true,
                  retryPrompt: trimmed,
                  fallbackQIndex,
                }
              : m
          )
        );
      } finally {
        setIsStreaming(false);
        abortRef.current = null;
      }
    },
    [isStreaming, pageQuestions, referencedQuestion, stopMic, subjectName, topicTitle]
  );

  const showBuiltInSolution = useCallback(
    (msgId: string, qIdx: number) => {
      const qObj = activeQuestions[qIdx];
      if (!qObj) return;
      const ansText =
        qObj.type === 'mcq'
          ? `${OPTION_LETTERS[qObj.ans]}. ${qObj.opts[qObj.ans]}`
          : qObj.displayAns;
      const builtInMarkdown = [
        `**Built-in Verified Solution — Q${qIdx + 1} (${topicTitle})**`,
        `**Question:** ${qObj.q}`,
        `**Simple Concept:** ${qObj.concept}`,
        `**Step-by-Step Explanation:** ${qObj.exp}`,
        `**Final Answer:** **${ansText}**`,
      ].join('\n\n');

      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId
            ? { ...m, text: builtInMarkdown, isError: false, retryPrompt: undefined, fallbackQIndex: undefined }
            : m
        )
      );
    },
    [activeQuestions, topicTitle]
  );

  // Triggered when student clicks "Ask AI" on any question card
  useEffect(() => {
    if (!externalRequest) return;
    setIsOpen(true);
    const { prompt, questionSummary } = externalRequest;
    onConsumeExternalRequest();
    void sendDoubt(prompt, questionSummary);
  }, [externalRequest, onConsumeExternalRequest, sendDoubt]);

  const handleToggleMic = () => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!Ctor) {
      setMicHint('Voice input is not supported in this browser. Please type your doubt.');
      return;
    }

    if (isListening) {
      stopMic();
      return;
    }

    setMicHint(null);
    try {
      const recognition = new Ctor();
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognitionRef.current = recognition;
      setIsListening(true);

      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript.trim());
      };

      recognition.onerror = () => {
        setMicHint('Microphone unavailable. Please type your doubt below.');
        stopMic();
      };

      recognition.onend = () => {
        recognitionRef.current = null;
        setIsListening(false);
      };

      recognition.start();
    } catch {
      setMicHint('Unable to start microphone. Please type your doubt.');
      stopMic();
    }
  };

  const handleClearChat = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setMessages([]);
    setReferencedQuestion(undefined);
    setMicHint(null);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendDoubt(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendDoubt(input);
    }
  };

  const quickStarters = [
    `Explain Question 1 from "${topicTitle}" step by step`,
    `Explain the key formulas of "${topicTitle}" in simple language`,
    `Give me an easy shortcut trick to solve ${topicTitle} numericals`,
  ];

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {/* EXPANDED FLOATING DOUBT SOLVER PANEL */}
      {isOpen && (
        <div className="mb-3 w-[420px] max-w-[calc(100vw-2rem)] h-[600px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-pop">
          {/* Header */}
          <div className="bg-[#0b1f3a] text-white px-4 py-3.5 flex items-center justify-between gap-2 border-b border-slate-700 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-950 shrink-0 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-extrabold tracking-tight leading-tight flex items-center gap-1.5">
                  <span>AI Doubt Solver</span>
                  <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                    Full Steps
                  </span>
                </h3>
                <p className="text-[11px] text-slate-300 truncate">
                  {subjectName} • {topicTitle} • {variantLabel}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChat}
                  title="Clear doubt chat"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close AI Doubt Solver"
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50">
            {messages.length === 0 ? (
              <div className="space-y-4 py-2">
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs">
                  <div className="flex items-center gap-2 text-cyan-800 font-bold text-xs uppercase tracking-wider mb-1.5">
                    <Bot className="w-4 h-4 text-cyan-600" />
                    <span>Your Personal IMU-CET Tutor</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    I can see all <strong>{activeQuestions.length} questions</strong> on your
                    current <strong>{topicTitle} ({variantLabel})</strong> tab! Just type something
                    like <strong>&ldquo;Explain question 3&rdquo;</strong>, speak your doubt, or tap{' '}
                    <strong>Ask AI</strong> on any card for a complete easy solution.
                  </p>
                </div>

                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2 px-1">
                    Quick Doubt Starters for This Chapter
                  </p>
                  <div className="space-y-2">
                    {quickStarters.map((starter, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void sendDoubt(starter)}
                        className="w-full text-left text-xs font-semibold text-slate-700 bg-white hover:bg-cyan-50 hover:border-cyan-300 hover:text-cyan-950 border border-slate-200 rounded-xl px-3.5 py-2.5 transition shadow-2xs cursor-pointer"
                      >
                        ✦ {starter}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'user' ? (
                    <div className="max-w-[88%] rounded-2xl rounded-br-md bg-[#0b1f3a] text-white px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed shadow-xs whitespace-pre-wrap">
                      {msg.text}
                    </div>
                  ) : (
                    <div
                      className={`max-w-[94%] rounded-2xl rounded-bl-md px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-xs border ${
                        msg.isError
                          ? 'bg-rose-50 border-rose-200 text-rose-900'
                          : 'bg-white border-slate-200 text-slate-800'
                      }`}
                    >
                      {msg.text ? (
                        <div>
                          <div className="space-y-2 [&_h1]:text-sm [&_h1]:font-extrabold [&_h1]:text-[#0b1f3a] [&_h2]:text-sm [&_h2]:font-extrabold [&_h2]:text-[#0b1f3a] [&_h3]:text-xs [&_h3]:font-extrabold [&_h3]:uppercase [&_h3]:tracking-wide [&_h3]:text-cyan-800 [&_h3]:mt-2 [&_strong]:font-bold [&_strong]:text-slate-950 [&_ul]:list-disc [&_ul]:pl-4 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-4 [&_ol]:space-y-1.5 [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:text-cyan-900 [&_code]:font-semibold [&_pre]:bg-slate-900 [&_pre]:text-slate-100 [&_pre]:p-2.5 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_p]:leading-relaxed">
                            <Markdown>{msg.text}</Markdown>
                          </div>
                          {msg.isError && (msg.retryPrompt || msg.fallbackQIndex !== undefined) && (
                            <div className="mt-2.5 pt-2 border-t border-rose-200 flex flex-wrap gap-2">
                              {msg.retryPrompt && (
                                <button
                                  type="button"
                                  disabled={isStreaming}
                                  onClick={() => void sendDoubt(msg.retryPrompt!)}
                                  className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold transition cursor-pointer disabled:opacity-50"
                                >
                                  Retry AI
                                </button>
                              )}
                              {msg.fallbackQIndex !== undefined && (
                                <button
                                  type="button"
                                  onClick={() => showBuiltInSolution(msg.id, msg.fallbackQIndex!)}
                                  className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-rose-300 text-rose-900 text-[11px] font-bold transition cursor-pointer"
                                >
                                  Show Built-in Solution (Q{msg.fallbackQIndex + 1})
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-cyan-700 font-semibold text-xs py-1">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Writing full step-by-step solution...</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Follow-up Quick Action when chat has solution */}
          {messages.length > 0 && !isStreaming && (
            <div className="px-3 py-1.5 bg-slate-100/80 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto shrink-0">
              <button
                type="button"
                onClick={() =>
                  void sendDoubt('Can you explain this again in even simpler words with an easy example?')
                }
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50 hover:border-cyan-300 whitespace-nowrap transition cursor-pointer"
              >
                Explain even simpler
              </button>
              <button
                type="button"
                onClick={() =>
                  void sendDoubt('Give me a quick 1-line shortcut trick to remember this for IMU-CET.')
                }
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50 hover:border-cyan-300 whitespace-nowrap transition cursor-pointer"
              >
                Shortcut trick
              </button>
              <button
                type="button"
                onClick={() =>
                  void sendDoubt('Give me one similar practice question with its full solution.')
                }
                className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-cyan-50 hover:border-cyan-300 whitespace-nowrap transition cursor-pointer"
              >
                Similar question
              </button>
            </div>
          )}

          {/* Input Composer */}
          <form
            onSubmit={handleFormSubmit}
            className="p-3 bg-white border-t border-slate-200 shrink-0"
          >
            {micHint && <p className="text-[11px] text-rose-600 font-medium mb-1.5 px-1">{micHint}</p>}
            <div className="flex items-end gap-2">
              <textarea
                ref={textareaRef}
                rows={2}
                value={input}
                disabled={isStreaming}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Ask any doubt (e.g., "Explain question 3" from ${topicTitle})...`}
                className="flex-1 resize-none px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50 text-slate-900 disabled:opacity-60"
              />
              <div className="flex flex-col gap-1.5 shrink-0">
                <button
                  type="button"
                  disabled={isStreaming}
                  onClick={handleToggleMic}
                  title={isListening ? 'Stop voice input' : 'Speak your doubt'}
                  className={`p-2 rounded-xl border transition cursor-pointer disabled:opacity-50 ${
                    isListening
                      ? 'mic-listening'
                      : 'border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
                <button
                  type="submit"
                  disabled={isStreaming || !input.trim()}
                  title="Send doubt"
                  className="p-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white shadow-xs transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isStreaming ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* FLOATING TRIGGER BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0b1f3a] hover:bg-slate-800 text-white shadow-xl border-2 border-cyan-400/70 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
        aria-label="Open AI Doubt Solver"
      >
        <span className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-950 shadow-inner">
          {isOpen ? <X className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
        </span>
        <div className="text-left pr-1">
          <div className="text-xs sm:text-sm font-extrabold leading-tight">
            {isOpen ? 'Close Tutor' : 'Ask AI Doubt'}
          </div>
          {!isOpen && (
            <div className="text-[10px] text-cyan-300 font-semibold leading-tight">
              Full Easy Solutions
            </div>
          )}
        </div>
      </button>
    </div>
  );
}
