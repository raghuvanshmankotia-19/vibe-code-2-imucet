import type { SubjectColor, SyllabusSubject, TopicMasteryRecord } from '../types/syllabus';

interface SidebarProps {
  subjects: SyllabusSubject[];
  activeSubjectIdx: number;
  activeTopicIdx: number;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  topicMastery: Record<string, TopicMasteryRecord>;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  onSelectTopic: (sIdx: number, tIdx: number) => void;
}

const DOT_COLOR_CLASS: Record<SubjectColor, string> = {
  cyan: 'bg-cyan-500',
  blue: 'bg-blue-500',
  purple: 'bg-purple-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
};

export function Sidebar({
  subjects,
  activeSubjectIdx,
  activeTopicIdx,
  searchQuery,
  onSearchChange,
  topicMastery,
  isOpenMobile,
  onCloseMobile,
  onSelectTopic,
}: SidebarProps) {
  const query = searchQuery.trim().toLowerCase();

  return (
    <>
      {/* MOBILE SIDEBAR BACKDROP */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 z-30 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* LEFT SIDEBAR: SUBJECT & CHAPTER NAVIGATION */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-80 sm:w-88 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-200 ease-in-out h-screen lg:h-[calc(100vh-65px)] lg:sticky lg:top-[65px] ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">
              IMU-CET 2026 Chapters
            </h2>
            <p className="text-xs text-slate-500">Select any topic to start 20-Q test</p>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 cursor-pointer"
            aria-label="Close Syllabus Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Search Filter */}
        <div className="p-3 border-b border-slate-100">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search chapter (e.g. Optics, Matrices, Ports)..."
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50"
          />
        </div>

        {/* Accordion Subject List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
          {subjects.map((subj, sIdx) => {
            const filteredTopics = subj.topics
              .map((t, tIdx) => ({ ...t, tIdx }))
              .filter(
                (t) =>
                  !query ||
                  t.title.toLowerCase().includes(query) ||
                  t.desc.toLowerCase().includes(query) ||
                  subj.name.toLowerCase().includes(query)
              );

            if (filteredTopics.length === 0) return null;

            const masteredInSubj = subj.topics.filter(
              (t) => topicMastery[t.id]?.bestScore === t.questions.length
            ).length;

            return (
              <div
                key={subj.id}
                className="rounded-xl border border-slate-200 overflow-hidden bg-white"
              >
                <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${DOT_COLOR_CLASS[subj.color]}`} />
                    <span className="text-xs font-extrabold text-slate-800 uppercase tracking-wide">
                      {subj.name}
                    </span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                    {masteredInSubj}/{subj.topics.length}
                  </span>
                </div>
                <div className="divide-y divide-slate-100">
                  {filteredTopics.map((t) => {
                    const isSelected = sIdx === activeSubjectIdx && t.tIdx === activeTopicIdx;
                    const mastery = topicMastery[t.id];
                    const totalQ = t.questions.length;

                    let badge = (
                      <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-500 shrink-0">
                        {totalQ} Qs
                      </span>
                    );
                    if (mastery) {
                      if (mastery.bestScore === totalQ) {
                        badge = (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700 shrink-0">
                            ★ {totalQ}/{totalQ}
                          </span>
                        );
                      } else {
                        badge = (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 shrink-0">
                            {mastery.bestScore}/{totalQ}
                          </span>
                        );
                      }
                    }

                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => onSelectTopic(sIdx, t.tIdx)}
                        className={`w-full text-left px-3.5 py-2.5 text-xs flex items-center justify-between gap-2 transition cursor-pointer ${
                          isSelected
                            ? 'bg-cyan-50 text-cyan-950 font-bold border-l-4 border-cyan-500'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span className="truncate">
                          {t.tIdx + 1}. {t.title}
                        </span>
                        {badge}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </>
  );
}
