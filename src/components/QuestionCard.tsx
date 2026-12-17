import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { EvaluationItem, SyllabusQuestion } from '../types/syllabus';

interface QuestionCardProps {
  question: SyllabusQuestion;
  index: number;
  userAnswer: number | string | undefined;
  submitted: boolean;
  evalResult: EvaluationItem | null;
  isListening: boolean;
  onSelectMcq: (qIdx: number, oIdx: number) => void;
  onChangeText: (qIdx: number, value: string) => void;
  onToggleMic: (qIdx: number) => void;
  onAskAi: (question: SyllabusQuestion, qIdx: number) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionCard({
  question,
  index,
  userAnswer,
  submitted,
  evalResult,
  isListening,
  onSelectMcq,
  onChangeText,
  onToggleMic,
  onAskAi,
}: QuestionCardProps) {
  const [textChecked, setTextChecked] = useState(false);

  useEffect(() => {
    if (!userAnswer && !submitted) {
      setTextChecked(false);
    }
  }, [userAnswer, submitted]);

  const isMcqAnswered = question.type === 'mcq' && typeof userAnswer === 'number';
  const showInstantFeedback =
    Boolean(evalResult) ||
    isMcqAnswered ||
    (question.type === 'text' && textChecked && typeof userAnswer === 'string' && userAnswer.trim().length > 0);

  let resolvedIsCorrect = evalResult?.isCorrect ?? false;
  let resolvedUserDisplay = evalResult?.userDisplay ?? 'Not Attempted';
  let resolvedCorrectDisplay = evalResult?.correctDisplay ?? '';

  if (!evalResult && showInstantFeedback) {
    if (question.type === 'mcq' && typeof userAnswer === 'number') {
      resolvedIsCorrect = userAnswer === question.ans;
      resolvedUserDisplay = `${LETTERS[userAnswer]}. ${question.opts[userAnswer] ?? ''}`;
      resolvedCorrectDisplay = `${LETTERS[question.ans]}. ${question.opts[question.ans] ?? ''}`;
    } else if (question.type === 'text') {
      const raw = typeof userAnswer === 'string' ? userAnswer.trim() : '';
      const norm = raw.toLowerCase().replace(/['’]/g, "'").replace(/[.,!?;:()]/g, '').replace(/\s+/g, ' ');
      resolvedIsCorrect = question.accepted.some(
        (acc) => acc.toLowerCase().trim() === norm
      );
      resolvedUserDisplay = raw || 'Not Attempted';
      resolvedCorrectDisplay = question.displayAns;
    }
  }

  let cardBorder = 'border-slate-200';
  if (showInstantFeedback) {
    cardBorder = resolvedIsCorrect
      ? 'border-emerald-500 ring-1 ring-emerald-400/40'
      : 'border-rose-500 ring-1 ring-rose-400/40';
  }

  const isInputLocked = submitted || isMcqAnswered || (question.type === 'text' && textChecked);

  return (
    <div className={`bg-white rounded-2xl border-2 ${cardBorder} p-5 shadow-xs transition`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-[#0b1f3a] text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
            Q{index + 1}
          </span>
          <div className="min-w-0">
            <span className="inline-block text-[11px] font-semibold text-slate-500 mb-1">
              {question.type === 'mcq'
                ? 'Multiple Choice Question'
                : 'Fill-in-the-Blank / Written & Voice'}
            </span>
            <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
              {question.q}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onAskAi(question, index)}
          title="Ask AI for complete easy step-by-step solution"
          className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-cyan-200 bg-cyan-50 hover:bg-cyan-100 text-cyan-900 text-xs font-bold transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-600" />
          <span className="hidden sm:inline">Ask AI</span>
        </button>
      </div>

      {question.type === 'mcq' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          {question.opts.map((optText, oIdx) => {
            const isChecked = userAnswer === oIdx;
            const isCorrectOption = oIdx === question.ans;

            let optStyle =
              'border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-700';
            let badgeStyle = 'border-slate-300 text-slate-500 bg-white';
            let badgeSymbol = LETTERS[oIdx];
            let statusLabel: string | null = null;

            if (showInstantFeedback) {
              if (isChecked && isCorrectOption) {
                optStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold';
                badgeStyle = 'border-emerald-600 bg-emerald-600 text-white';
                badgeSymbol = '✓';
                statusLabel = 'Correct';
              } else if (isChecked && !isCorrectOption) {
                optStyle = 'border-rose-600 bg-rose-50 text-rose-950 font-semibold';
                badgeStyle = 'border-rose-600 bg-rose-600 text-white';
                badgeSymbol = '✘';
                statusLabel = 'Incorrect';
              } else if (isCorrectOption) {
                optStyle = 'border-emerald-500 bg-emerald-50/70 text-emerald-950 font-semibold';
                badgeStyle = 'border-emerald-600 bg-emerald-600 text-white';
                badgeSymbol = '✓';
                statusLabel = 'Answer';
              } else {
                optStyle = 'border-slate-200 bg-slate-50/50 text-slate-400';
              }
            } else if (isChecked) {
              optStyle = 'border-cyan-600 bg-cyan-50/90 text-cyan-950 font-semibold shadow-xs';
              badgeStyle = 'border-cyan-600 bg-cyan-600 text-white';
              badgeSymbol = '✓';
            }

            return (
              <button
                key={oIdx}
                type="button"
                disabled={isInputLocked}
                onClick={() => onSelectMcq(index, oIdx)}
                className={`text-left rounded-xl border-2 p-3.5 flex items-center justify-between gap-2.5 transition select-none ${
                  isInputLocked ? 'cursor-default' : 'cursor-pointer'
                } ${optStyle}`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-6 h-6 rounded-md border-2 flex items-center justify-center text-xs font-extrabold shrink-0 ${badgeStyle}`}
                  >
                    {badgeSymbol}
                  </span>
                  <span className="text-sm leading-snug">{optText}</span>
                </span>
                {statusLabel && (
                  <span
                    className={`text-[11px] font-bold shrink-0 ${
                      statusLabel === 'Incorrect' ? 'text-rose-700' : 'text-emerald-700'
                    }`}
                  >
                    {statusLabel}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between mb-2 gap-2">
            <span className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1.5">
              <svg className="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
              <span>Written / Voice Answer</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {isListening ? 'Listening... Speak clearly now' : 'Type, speak, then check'}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={typeof userAnswer === 'string' ? userAnswer : ''}
              disabled={isInputLocked}
              onChange={(e) => onChangeText(index, e.target.value)}
              placeholder={question.placeholder || 'Type your answer or click Mic to speak...'}
              className={`flex-1 px-4 py-2.5 rounded-xl border-2 focus:outline-none text-sm font-semibold bg-white text-slate-900 disabled:bg-slate-100 ${
                showInstantFeedback
                  ? resolvedIsCorrect
                    ? 'border-emerald-500 bg-emerald-50/40'
                    : 'border-rose-500 bg-rose-50/40'
                  : 'border-slate-300 focus:border-cyan-500'
              }`}
            />
            <button
              type="button"
              disabled={isInputLocked}
              onClick={() => onToggleMic(index)}
              className={`px-4 py-2.5 rounded-xl border-2 border-cyan-600 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shrink-0 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed ${
                isListening ? 'mic-listening' : ''
              }`}
              title="Speak your answer using Microphone"
            >
              <span>{isListening ? 'Listening...' : 'Speak'}</span>
            </button>
            {!isInputLocked && (
              <button
                type="button"
                disabled={!(typeof userAnswer === 'string' && userAnswer.trim().length > 0)}
                onClick={() => setTextChecked(true)}
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm transition shrink-0 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                Check
              </button>
            )}
          </div>
        </div>
      )}

      {showInstantFeedback && (
        <div
          className={`mt-4 p-3.5 rounded-xl border text-xs sm:text-sm ${
            resolvedIsCorrect
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              : 'bg-rose-50/80 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="font-extrabold flex items-center gap-1.5">
              {resolvedIsCorrect ? (
                <span className="text-emerald-700">✔ Correct!</span>
              ) : (
                <>
                  <span className="text-rose-700">✘ Incorrect</span>
                  <span>•</span>
                  <span className="text-slate-700 font-normal">
                    Your Answer: <strong>{resolvedUserDisplay}</strong>
                  </span>
                </>
              )}
            </span>
            <span className="font-bold text-slate-800 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
              Correct Answer:{' '}
              <span className="text-emerald-700">{resolvedCorrectDisplay}</span>
            </span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            <strong>Concept &amp; Solution ({question.concept}):</strong> {question.exp}
          </p>
        </div>
      )}
    </div>
  );
}
