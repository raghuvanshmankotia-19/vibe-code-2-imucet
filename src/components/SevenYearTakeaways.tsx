import type { SyllabusSubject, SyllabusTopic } from '../types/syllabus';

interface SevenYearTakeawaysProps {
  topic: SyllabusTopic;
  subject: SyllabusSubject;
  isSubmitted: boolean;
}

export function SevenYearTakeaways({ topic, subject, isSubmitted }: SevenYearTakeawaysProps) {
  const pyq = topic.pyq7yr;
  if (!pyq) return null;

  return (
    <div id="seven-year-takeaways-container" className="mt-8">
      <div
        className={`rounded-2xl bg-[#0b1f3a] text-white border-2 overflow-hidden ${
          isSubmitted ? 'border-cyan-400 shadow-xl' : 'border-slate-700 shadow-lg'
        }`}
      >
        <div className="px-6 py-4 bg-gradient-to-r from-[#0f294a] to-[#133661] border-b border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-cyan-500 text-slate-950">
                  7-Year PYQ Intelligence (2019–2025)
                </span>
                <span className="text-xs text-cyan-300 font-semibold">{subject.name}</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">
                Most Important &amp; Repeated Takeaways: {topic.title}
              </h3>
            </div>
          </div>
          {isSubmitted && (
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
              Post-Test Revision Highlight
            </span>
          )}
        </div>

        <div className="p-6 space-y-5">
          {/* Most Repeated Question Patterns */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-2.5 flex items-center gap-1.5">
              <span>📌 Most Repeated Question Patterns in IMU-CET (2019–2025)</span>
            </h4>
            <ul className="space-y-2 text-sm text-slate-200">
              {pyq.patterns.map((pt, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 bg-slate-900/50 p-3 rounded-xl border border-slate-700/80"
                >
                  <span className="text-cyan-400 font-extrabold mt-0.5">▸</span>
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Must-Memorize Formula & Exam Trap Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/40">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 mb-1.5">
                ⚡ Must-Memorize Formula / Core Rule
              </div>
              <p className="text-sm font-bold text-white leading-relaxed">{pyq.mustMemorize}</p>
            </div>

            <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/40">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-1.5">
                ⚠️ Negative Marking Trap (−0.25) to Avoid
              </div>
              <p className="text-sm text-amber-100 leading-relaxed">{pyq.examTrap}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
