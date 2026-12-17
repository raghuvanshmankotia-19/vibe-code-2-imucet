import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Home, Loader2, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { SYLLABUS_DATA } from '../data/syllabusData';
import type { SyllabusQuestion, SyllabusTopic } from '../types/syllabus';
import { buildNonRepeatingMockTest, normalizeStem } from '../utils/mockTestGenerator';
import type { MockQuestion } from '../utils/mockTestGenerator';
import { AiDoubtWidget } from './AiDoubtWidget';
import type { ExternalDoubtRequest } from './AiDoubtWidget';

interface UnnatiMockTestProps {
  onBackHome: () => void;
}

const TOTAL_SECONDS = 180 * 60; // 180 minutes
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function formatCountdown(secondsLeft: number): string {
  const safe = Math.max(0, secondsLeft);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function UnnatiMockTest({ onBackHome }: UnnatiMockTestProps) {
  const [testSessionId, setTestSessionId] = useState(1);
  const [{ questions, freshCount }, setMockBundle] = useState(() => buildNonRepeatingMockTest());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [isGeneratingAiBatch, setIsGeneratingAiBatch] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [externalDoubt, setExternalDoubt] = useState<ExternalDoubtRequest | null>(null);

  useEffect(() => {
    if (isSubmitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setIsSubmitted(true);
          setShowSummaryModal(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isSubmitted, testSessionId]);

  const currentQ = questions[currentIdx];
  const selectedOpt = answers[currentIdx];
  const isCurrentAnswered = typeof selectedOpt === 'number';

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    const bySubject: Record<
      string,
      { name: string; total: number; correct: number; wrong: number }
    > = {};

    questions.forEach((q, idx) => {
      if (!bySubject[q.subjectId]) {
        bySubject[q.subjectId] = { name: q.subjectName, total: 0, correct: 0, wrong: 0 };
      }
      bySubject[q.subjectId].total++;

      const pick = answers[idx];
      if (typeof pick === 'number') {
        if (pick === q.ans) {
          correct++;
          bySubject[q.subjectId].correct++;
        } else {
          wrong++;
          bySubject[q.subjectId].wrong++;
        }
      }
    });

    const attempted = correct + wrong;
    const unattempted = questions.length - attempted;
    const netScore = Number((correct - wrong * 0.25).toFixed(2));
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { correct, wrong, attempted, unattempted, netScore, accuracy, bySubject };
  }, [answers, questions]);

  const handleSelectOption = useCallback(
    (optIdx: number) => {
      if (isSubmitted || typeof answers[currentIdx] === 'number') return;
      setAnswers((prev) => ({
        ...prev,
        [currentIdx]: optIdx,
      }));
    },
    [answers, currentIdx, isSubmitted]
  );

  const handleSubmitTest = useCallback(() => {
    setIsSubmitted(true);
    setShowSummaryModal(true);
  }, []);

  const handleStartFreshTest = useCallback(() => {
    const nextBundle = buildNonRepeatingMockTest(questions.map((q) => q.q));
    setMockBundle(nextBundle);
    setAnswers({});
    setCurrentIdx(0);
    setSecondsLeft(TOTAL_SECONDS);
    setIsSubmitted(false);
    setShowSummaryModal(false);
    setTestSessionId((n) => n + 1);
    setStatusNote(`Loaded a fresh 200-question IMU-CET set (${nextBundle.freshCount} unseen questions).`);
  }, [questions]);

  const handleInjectAiPyqQuestions = useCallback(async () => {
    if (isGeneratingAiBatch || isSubmitted) return;
    setIsGeneratingAiBatch(true);
    setStatusNote(null);

    try {
      const subjectSample = SYLLABUS_DATA[Math.floor(Math.random() * SYLLABUS_DATA.length)];
      const topicSample =
        subjectSample.topics[Math.floor(Math.random() * subjectSample.topics.length)];
      const usedSet = new Set(questions.map((q) => normalizeStem(q.q)));

      const res = await fetch('/api/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: subjectSample.name,
          topicTitle: topicSample.title,
          topicDesc: topicSample.desc,
          existingSample: questions
            .filter((q) => q.subjectId === subjectSample.id)
            .slice(0, 25)
            .map((q) => q.q),
          setNumber: testSessionId + 10,
          count: 10,
          pyqPattern: true,
        }),
      });

      const data = (await res.json()) as { questions?: SyllabusQuestion[]; error?: string };
      if (!res.ok || !Array.isArray(data.questions)) {
        throw new Error(data.error || 'Could not generate new AI PYQ questions right now.');
      }

      const freshMcqs: MockQuestion[] = [];
      for (const item of data.questions) {
        if (item.type !== 'mcq') continue;
        const norm = normalizeStem(item.q);
        if (!norm || usedSet.has(norm)) continue;
        usedSet.add(norm);
        freshMcqs.push({
          ...item,
          id: `ai-unnati-${Date.now()}-${freshMcqs.length}`,
          subjectId: subjectSample.id,
          subjectName: subjectSample.name,
          topicId: topicSample.id,
          topicTitle: topicSample.title,
          isAiFresh: true,
        });
      }

      if (freshMcqs.length === 0) {
        throw new Error('AI returned overlapping stems. Tap again to retry.');
      }

      // Replace upcoming unanswered slots in that subject (or after currentIdx) so current answers stay intact
      let injected = 0;
      let firstInjectedIdx = -1;
      setMockBundle((prev) => {
        const nextQs = [...prev.questions];
        for (let i = currentIdx + 1; i < nextQs.length && injected < freshMcqs.length; i++) {
          if (typeof answers[i] !== 'number' && nextQs[i].subjectId === subjectSample.id) {
            nextQs[i] = freshMcqs[injected++];
            if (firstInjectedIdx === -1) firstInjectedIdx = i;
          }
        }
        for (let i = currentIdx + 1; i < nextQs.length && injected < freshMcqs.length; i++) {
          if (typeof answers[i] !== 'number' && !nextQs[i].isAiFresh) {
            nextQs[i] = freshMcqs[injected++];
            if (firstInjectedIdx === -1) firstInjectedIdx = i;
          }
        }
        return {
          questions: nextQs,
          freshCount: prev.freshCount + injected,
        };
      });

      setStatusNote(
        `Added ${injected} brand-new AI PYQ questions (${subjectSample.name} · ${topicSample.title}) into upcoming unanswered slots.`
      );
    } catch (err) {
      setStatusNote(
        err instanceof Error ? err.message : 'Could not load extra AI PYQ questions right now.'
      );
    } finally {
      setIsGeneratingAiBatch(false);
    }
  }, [answers, currentIdx, isGeneratingAiBatch, isSubmitted, questions, testSessionId]);

  const progressPct = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#eef2f6] flex flex-col">
      {/* TOP BAR MATCHING REFERENCE SCREENSHOT */}
      <header className="bg-[#232e42] text-white sticky top-0 z-30 border-b border-slate-700/80 shadow-sm">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#374357] hover:bg-[#445269] text-white text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <Home className="w-4 h-4 text-amber-300" />
              <span>Home</span>
            </button>
          </div>

          <div className="text-center min-w-0">
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white truncate">
              Unnati · IMU-CET 2026 Mock Test
            </h1>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleStartFreshTest}
              title="Start a brand new non-repeating 200-question test"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#374357] hover:bg-[#445269] text-slate-100 text-xs font-semibold transition cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>New Set</span>
            </button>
            <div
              className={`px-3.5 py-1.5 rounded-lg font-extrabold text-sm sm:text-base tabular-nums tracking-tight ${
                secondsLeft <= 600
                  ? 'bg-rose-600 text-white animate-pulse'
                  : 'bg-[#df5753] text-white'
              }`}
              title="180-minute IMU-CET countdown timer"
            >
              {formatCountdown(secondsLeft)}
            </div>
          </div>
        </div>
      </header>

      {/* MAIN MOCK TEST ARENA */}
      <main className="flex-1 max-w-[1220px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {statusNote && (
          <div className="mb-4 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-700 flex items-center justify-between gap-3 shadow-xs">
            <span>{statusNote}</span>
            <button
              type="button"
              onClick={() => setStatusNote(null)}
              className="text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Thin horizontal progress bar with active marker dot */}
        <div className="mb-5 relative">
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#5b9bd5] transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <div
            className="w-2.5 h-2.5 rounded-full bg-[#4a8bc6] absolute -top-0.5 -translate-x-1/2 transition-all duration-200"
            style={{ left: `${progressPct}%` }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_340px] gap-6 items-start">
          {/* LEFT: QUESTION + OPTIONS + NAV */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs sm:text-sm text-slate-500 font-medium">
              <div>
                <span>
                  Question <strong className="text-slate-800 tabular-nums">{currentIdx + 1}</strong>{' '}
                  of {questions.length}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-700 font-semibold">{currentQ.subjectName}</span>
                <span className="mx-1.5" aria-hidden="true">
                  /
                </span>
                <span>{currentQ.topicTitle}</span>
                {currentQ.isAiFresh && (
                  <>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-cyan-700 font-semibold">AI Fresh PYQ</span>
                  </>
                )}
              </div>
              <div className="text-xs text-slate-500 tabular-nums">
                Fresh Bank: {freshCount}/200 unseen
              </div>
            </div>

            {/* White Question Card */}
            <div className="bg-white rounded-xl border border-slate-200/80 shadow-xs p-5 sm:p-6 mb-4 flex items-start justify-between gap-3">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed">
                {currentQ.q}
              </h2>
              <button
                type="button"
                onClick={() => {
                  const optsText = currentQ.opts
                    .map((opt, idx) => `${OPTION_LETTERS[idx]}. ${opt}`)
                    .join('\n');
                  setExternalDoubt({
                    id: Date.now(),
                    prompt: `Please give me the complete step-by-step solution in easy language for (${currentQ.subjectName} - ${currentQ.topicTitle}) Q${currentIdx + 1}:\n\n${currentQ.q}\nOptions:\n${optsText}`,
                    questionSummary: `Q${currentIdx + 1}: ${currentQ.q} (Concept: ${currentQ.concept})`,
                  });
                }}
                title="Ask AI for step-by-step solution"
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold transition cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span className="hidden sm:inline">Ask AI</span>
              </button>
            </div>

            {/* 4 Stacked Full-Width Options */}
            <div className="space-y-3">
              {currentQ.opts.map((optText, oIdx) => {
                const isSelected = selectedOpt === oIdx;
                const isRightOption = oIdx === currentQ.ans;

                let rowStyle =
                  'border-slate-200 bg-white hover:border-sky-400 text-slate-800';
                let circleStyle = 'border-slate-400 bg-white';
                let feedbackText: string | null = null;

                if (isCurrentAnswered || isSubmitted) {
                  if (isSelected && isRightOption) {
                    rowStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold';
                    circleStyle = 'border-emerald-600 bg-emerald-600';
                    feedbackText = 'Correct (+1)';
                  } else if (isSelected && !isRightOption) {
                    rowStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
                    circleStyle = 'border-rose-600 bg-rose-600';
                    feedbackText = 'Incorrect (-0.25)';
                  } else if (isRightOption) {
                    rowStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-900 font-semibold';
                    circleStyle = 'border-emerald-600 bg-emerald-600';
                    feedbackText = 'Correct Answer';
                  } else {
                    rowStyle = 'border-slate-200 bg-white/70 text-slate-400';
                    circleStyle = 'border-slate-300 bg-white';
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={isCurrentAnswered || isSubmitted}
                    onClick={() => handleSelectOption(oIdx)}
                    className={`w-full text-left rounded-xl border-2 px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 transition ${
                      isCurrentAnswered || isSubmitted ? 'cursor-default' : 'cursor-pointer'
                    } ${rowStyle}`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${circleStyle}`}
                      >
                        {(isCurrentAnswered || isSubmitted) && (isSelected || isRightOption) && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </span>
                      <span className="text-sm sm:text-base leading-snug">{optText}</span>
                    </span>
                    {feedbackText && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
                          feedbackText.startsWith('Incorrect')
                            ? 'text-rose-700'
                            : 'text-emerald-700'
                        }`}
                      >
                        {feedbackText.startsWith('Incorrect') ? (
                          <XCircle className="w-3.5 h-3.5" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        )}
                        <span>{feedbackText}</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Instant Concept & Explanation after clicking an option */}
            {(isCurrentAnswered || isSubmitted) && (
              <div
                className={`mt-4 p-4 rounded-xl border text-xs sm:text-sm ${
                  selectedOpt === currentQ.ans
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/90 border-rose-200 text-rose-950'
                }`}
              >
                <p className="leading-relaxed">
                  <strong>
                    {selectedOpt === currentQ.ans
                      ? 'Correct!'
                      : isCurrentAnswered
                      ? 'Incorrect.'
                      : 'Not Attempted.'}{' '}
                    ({currentQ.concept}):
                  </strong>{' '}
                  {currentQ.exp}
                </p>
              </div>
            )}

            {/* Bottom Action Bar matching screenshot */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-4 sm:px-5 py-2.5 rounded-lg bg-[#dde3ea] hover:bg-slate-300 text-slate-700 text-xs sm:text-sm font-semibold transition disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  disabled={currentIdx === questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-5 sm:px-6 py-2.5 rounded-lg bg-[#5b9bd5] hover:bg-[#498ac6] text-white text-xs sm:text-sm font-semibold transition disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
                >
                  Next →
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                {!isSubmitted && (
                  <button
                    type="button"
                    disabled={isGeneratingAiBatch}
                    onClick={() => void handleInjectAiPyqQuestions()}
                    title="Generate 10 fresh brand-new AI PYQ questions into upcoming slots"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer disabled:opacity-50 whitespace-nowrap"
                  >
                    {isGeneratingAiBatch ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Adding AI Qs...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                        <span>+10 Fresh AI PYQ Qs</span>
                      </>
                    )}
                  </button>
                )}

                {isSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setShowSummaryModal(true)}
                    className="px-5 py-2.5 rounded-lg bg-[#232e42] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer whitespace-nowrap"
                  >
                    View Scorecard
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitTest}
                    className="px-5 sm:px-6 py-2.5 rounded-lg bg-[#6bbf8a] hover:bg-[#5aad79] text-white text-xs sm:text-sm font-bold shadow-xs transition cursor-pointer whitespace-nowrap"
                  >
                    Submit Test
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: STICKY 200-QUESTION PALETTE CARD MATCHING SCREENSHOT */}
          <aside className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-4 lg:sticky lg:top-20">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-4 text-xs font-medium text-slate-700">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className="w-3.5 h-3.5 rounded bg-[#68b984] inline-block" />
                  <span>Correct ({stats.correct})</span>
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className="w-3.5 h-3.5 rounded bg-[#e27874] inline-block" />
                  <span>Wrong ({stats.wrong})</span>
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                Net: {stats.netScore}
              </span>
            </div>

            <div className="grid grid-cols-10 gap-1">
              {questions.map((q, idx) => {
                const pick = answers[idx];
                const isActive = idx === currentIdx;
                let cellClass = 'bg-[#edf2f7] hover:bg-slate-200 text-slate-600';

                if (typeof pick === 'number') {
                  cellClass =
                    pick === q.ans
                      ? 'bg-[#68b984] text-white'
                      : 'bg-[#e27874] text-white';
                }

                const activeRing = isActive
                  ? typeof pick === 'number'
                    ? 'ring-2 ring-slate-900 ring-offset-1 font-extrabold z-10'
                    : 'bg-white border-2 border-slate-900 text-slate-900 font-extrabold z-10'
                  : '';

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-6 rounded text-[10px] font-bold tabular-nums flex items-center justify-center transition cursor-pointer ${cellClass} ${activeRing}`}
                    title={`Q${idx + 1} · ${q.subjectName}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </main>

      {/* SUBMITTED MOCK TEST SCORECARD MODAL */}
      {showSummaryModal && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowSummaryModal(false)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#232e42] text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-extrabold">Unnati · IMU-CET 200-Q Mock Scorecard</h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  +1 per Correct · -0.25 per Wrong · 180-Minute Real Exam Format
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowSummaryModal(false)}
                className="text-xs font-bold px-3 py-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white cursor-pointer"
              >
                Review Questions
              </button>
            </div>

            <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Net Score</div>
                  <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {stats.netScore} / 200
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <div className="text-xs text-emerald-700">Correct (+1)</div>
                  <div className="text-2xl font-extrabold text-emerald-700 tabular-nums mt-0.5">
                    {stats.correct}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                  <div className="text-xs text-rose-700">Wrong (-0.25)</div>
                  <div className="text-2xl font-extrabold text-rose-700 tabular-nums mt-0.5">
                    {stats.wrong}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs text-slate-500">Accuracy</div>
                  <div className="text-2xl font-extrabold text-slate-900 tabular-nums mt-0.5">
                    {stats.accuracy}%
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Subject-Wise Performance (PYQ Pattern)
                </h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 text-sm">
                  {Object.entries(stats.bySubject).map(([sid, s]) => {
                    const subjNet = Number((s.correct - s.wrong * 0.25).toFixed(2));
                    return (
                      <div
                        key={sid}
                        className="px-4 py-2.5 flex items-center justify-between gap-2 bg-white"
                      >
                        <span className="font-semibold text-slate-800">{s.name}</span>
                        <div className="flex items-center gap-4 text-xs tabular-nums">
                          <span className="text-emerald-700 font-semibold">
                            ✔ {s.correct}
                          </span>
                          <span className="text-rose-700 font-semibold">
                            ✘ {s.wrong}
                          </span>
                          <span className="font-extrabold text-slate-900 w-20 text-right">
                            {subjNet} / {s.total}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={onBackHome}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Back to Home
                </button>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowSummaryModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold cursor-pointer"
                  >
                    Review Answers
                  </button>
                  <button
                    type="button"
                    onClick={handleStartFreshTest}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold shadow-xs cursor-pointer"
                  >
                    Start New Unique 200-Q Mock
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <AiDoubtWidget
        subjectName={currentQ.subjectName}
        currentTopic={
          {
            id: currentQ.topicId,
            title: currentQ.topicTitle,
            desc: 'Unnati Full 200-Question IMU-CET PYQ Mock Test',
            questions,
          } satisfies SyllabusTopic
        }
        activeQuestions={questions}
        variantLabel={`Unnati 200-Q Mock (Q${currentIdx + 1})`}
        currentAnswers={answers}
        externalRequest={externalDoubt}
        onConsumeExternalRequest={() => setExternalDoubt(null)}
      />
    </div>
  );
}
