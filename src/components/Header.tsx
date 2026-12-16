interface HeaderProps {
  masteredCount: number;
  totalTopics: number;
  onToggleMobileSidebar: () => void;
  onOpenSyllabusModal: () => void;
}

export function Header({
  masteredCount,
  totalTopics,
  onToggleMobileSidebar,
  onOpenSyllabusModal,
}: HeaderProps) {
  return (
    <header className="bg-[#0b1f3a] text-white shadow-lg sticky top-0 z-30 border-b border-slate-700">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Brand & Mobile Drawer Button */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-cyan-400 focus:outline-none cursor-pointer"
            aria-label="Toggle Syllabus Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-md shrink-0">
            <svg className="w-6 h-6 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.2"
                d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-extrabold tracking-tight text-white">
                IMU-CET 2026 Portal
              </h1>
              <span className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 rounded-full">
                40 Topics • 3,200+ Qs
              </span>
            </div>
            <p className="text-xs text-slate-300">
              Syllabus Explorer &amp; Topic-Wise Mastery Engine
            </p>
          </div>
        </div>

        {/* Quick Exam Pattern Pills */}
        <div className="hidden xl:flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
            <strong className="text-cyan-400">200</strong> MCQs
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
            <strong className="text-cyan-400">180</strong> Mins
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
            <strong className="text-emerald-400">+1</strong> /{' '}
            <strong className="text-rose-400">-0.25</strong> Marking
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-800/90 border border-slate-700 text-slate-200">
            Tie-Breaker: <strong className="text-amber-300">Maths &gt; Physics</strong>
          </span>
        </div>

        {/* Actions, Creator Attribution & Mastery Counter */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <a
            href="https://www.linkedin.com/in/raghuvansh-mankotia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 transition"
            title="Connect with Raghuvansh Mankotia on LinkedIn"
          >
            <span className="text-slate-400">Created by</span>
            <span className="font-bold text-white">Raghuvansh Mankotia</span>
            <span className="inline-flex items-center justify-center w-4 h-4 rounded bg-[#0a66c2] text-white font-extrabold text-[10px] leading-none">
              in
            </span>
          </a>
          <div className="hidden sm:flex items-center gap-2 bg-slate-800/90 px-3 py-1.5 rounded-xl border border-slate-700">
            <span className="text-xs text-slate-300">Mastered:</span>
            <span className="text-sm font-extrabold text-emerald-400">
              {masteredCount} / {totalTopics}
            </span>
          </div>
          <button
            type="button"
            onClick={onOpenSyllabusModal}
            className="px-3 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm transition shadow-md flex items-center gap-1.5 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <span>2026 Syllabus Guide</span>
          </button>
        </div>
      </div>
    </header>
  );
}
