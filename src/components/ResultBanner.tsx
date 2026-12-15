import type { TopicResponseState } from '../types/syllabus';

interface ResultBannerProps {
  state: TopicResponseState;
  totalQuestions: number;
  onNextTopic: () => void;
  onResetTest: () => void;
}

export function ResultBanner({
  state,
  totalQuestions,
  onNextTopic,
  onResetTest,
}: ResultBannerProps) {
  const isPerfect = state.score === totalQuestions;
  const missedItems = state.results.filter((r) => !r.isCorrect);

  if (isPerfect) {
    return (
      <div className="mb-6 animate-pop">
        <div className="rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-700 text-white p-6 shadow-xl border border-emerald-400">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-3xl shrink-0 shadow-inner">
                🏆
              </div>
              <div>
                <div className="inline-block px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-extrabold uppercase tracking-wider mb-1">
                  Topic Mastered • Score: {totalQuestions} / {totalQuestions} (IMU-CET Net: +
                  {totalQuestions}.00)
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Congratulations! You scored {totalQuestions}/{totalQuestions}!
                </h3>
                <p className="text-sm sm:text-base text-emerald-50 mt-1 font-medium">
                  You are smarter and ready for the next topic! Check the 7-Year PYQ Takeaways
                  below or move straight to the next chapter.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href="#seven-year-takeaways-container"
                className="px-4 py-3 rounded-xl bg-emerald-900/40 hover:bg-emerald-900/60 border border-white/30 text-white font-bold text-xs sm:text-sm transition"
              >
                View 7-Yr PYQ Summary
              </a>
              <button
                type="button"
                onClick={onNextTopic}
                className="px-5 py-3 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-sm shadow-lg transition flex items-center gap-2 cursor-pointer"
              >
                <span>Next Topic →</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 animate-pop">
      <div className="rounded-2xl bg-white border-2 border-amber-400 p-6 shadow-lg">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl shrink-0">
              📘
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">
                  Score: {state.score} / {totalQuestions}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-bold">
                  IMU-CET Simulated Net: {state.imuNetScore.toFixed(2)} (+{state.score} / −
                  {(state.wrongCount * 0.25).toFixed(2)})
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                Please study the topics you selected wrong again and give the test again!
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Review the missed sub-concepts below, check the{' '}
                <strong>7-Year IMU-CET PYQ Takeaways</strong> at the bottom of the page, and retake
                to achieve <strong>{totalQuestions}/{totalQuestions} Mastery</strong>.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="#seven-year-takeaways-container"
              className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm transition"
            >
              7-Yr PYQ Takeaways ↓
            </a>
            <button
              type="button"
              onClick={onResetTest}
              className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-sm transition cursor-pointer"
            >
              Retake This Topic Test
            </button>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-xs font-extrabold uppercase tracking-wider text-rose-700 mb-2">
            Concepts to Revise ({missedItems.length} Missed):
          </p>
          <div className="flex flex-wrap gap-2">
            {missedItems.map((item) => (
              <span
                key={item.qNum}
                className="px-3 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-xs font-semibold"
              >
                Q{item.qNum}: {item.concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
