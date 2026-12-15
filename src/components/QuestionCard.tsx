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
  let cardBorder = 'border-slate-200';
  if (evalResult) {
    cardBorder = evalResult.isCorrect
      ? 'border-emerald-400 ring-1 ring-emerald-400/40'
      : 'border-rose-400 ring-1 ring-rose-400/40';
  }

  return (
    <div className={`bg-white rounded-2xl border-2 ${cardBorder} p-5 shadow-xs transition`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="w-7 h-7 rounded-lg bg-[#0b1f3a] text-white font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
            Q{index + 1}
          </span>
          <div className="min-w-0">
            <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-600 mb-1.5">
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
            let optStyle = isChecked
              ? 'border-cyan-600 bg-cyan-50/90 text-cyan-950 font-semibold shadow-xs'
              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';

            if (evalResult) {
              if (oIdx === question.ans) {
                optStyle = 'border-emerald-600 bg-emerald-50 text-emerald-950 font-bold';
              } else if (isChecked && !evalResult.isCorrect) {
                optStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
              }
            }

            return (
              <button
                key={oIdx}
                type="button"
                disabled={submitted}
                onClick={() => onSelectMcq(index, oIdx)}
                className={`text-left rounded-xl border-2 p-3.5 flex items-center gap-3 transition select-none ${
                  submitted ? 'cursor-default' : 'cursor-pointer'
                } ${optStyle}`}
              >
                <span
                  className={`w-6 h-6 rounded-md border-2 flex items-center justify-center text-xs font-extrabold shrink-0 ${
                    isChecked
                      ? 'border-cyan-600 bg-cyan-600 text-white'
                      : 'border-slate-300 text-slate-500'
                  }`}
                >
                  {isChecked ? '✓' : LETTERS[oIdx]}
                </span>
                <span className="text-sm leading-snug">{optText}</span>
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
              <span>Written / Voice Answer Dialog Box</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-500">
              {isListening ? '🔴 Listening... Speak clearly now' : 'Type or tap Mic to speak'}
            </span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              value={typeof userAnswer === 'string' ? userAnswer : ''}
              disabled={submitted}
              onChange={(e) => onChangeText(index, e.target.value)}
              placeholder={question.placeholder || 'Type your answer or click Mic to speak...'}
              className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-300 focus:border-cyan-500 focus:outline-none text-sm font-semibold bg-white text-slate-900 disabled:bg-slate-100"
            />
            <button
              type="button"
              disabled={submitted}
              onClick={() => onToggleMic(index)}
              className={`px-4 py-2.5 rounded-xl border-2 border-cyan-600 bg-cyan-50 hover:bg-cyan-100 text-cyan-800 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition shrink-0 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed ${
                isListening ? 'mic-listening' : ''
              }`}
              title="Speak your answer using Microphone"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                />
              </svg>
              <span>{isListening ? 'Listening...' : 'Speak Answer'}</span>
            </button>
          </div>
        </div>
      )}

      {evalResult && (
        <div
          className={`mt-4 p-3.5 rounded-xl border text-xs sm:text-sm ${
            evalResult.isCorrect
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
              : 'bg-rose-50/80 border-rose-200 text-rose-950'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <span className="font-extrabold flex items-center gap-1.5">
              {evalResult.isCorrect ? (
                <span className="text-emerald-600">✔ Correct!</span>
              ) : (
                <>
                  <span className="text-rose-600">✘ Incorrect</span>
                  <span>•</span>
                  <span className="text-slate-700 font-normal">
                    Your Answer: <strong>{evalResult.userDisplay}</strong>
                  </span>
                </>
              )}
            </span>
            <span className="font-bold text-slate-800 bg-white px-2.5 py-0.5 rounded-lg border border-slate-200">
              Correct Answer:{' '}
              <span className="text-emerald-700">{evalResult.correctDisplay}</span>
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
