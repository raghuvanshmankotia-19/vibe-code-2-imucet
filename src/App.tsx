import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Loader2, Shuffle, Sparkles } from 'lucide-react';
import { AiDoubtWidget } from './components/AiDoubtWidget';
import type { ExternalDoubtRequest } from './components/AiDoubtWidget';
import { Header } from './components/Header';
import { QuestionCard } from './components/QuestionCard';
import { ResultBanner } from './components/ResultBanner';
import { SevenYearTakeaways } from './components/SevenYearTakeaways';
import { Sidebar } from './components/Sidebar';
import { SyllabusModal } from './components/SyllabusModal';
import { EXTRA_TOPIC_VARIANTS } from './data/extraVariants';
import { SYLLABUS_DATA } from './data/syllabusData';
import type {
  EvaluationItem,
  SubjectColor,
  SyllabusQuestion,
  ToastColor,
  TopicMasteryRecord,
  TopicResponseState,
} from './types/syllabus';

const STORAGE_KEY = 'imucet_2026_mastery_v2';
const AI_SETS_STORAGE_KEY = 'imucet_2026_ai_sets_v1';
const LETTERS = ['A', 'B', 'C', 'D'];

const SUBJECT_BADGE_CLASS: Record<SubjectColor, string> = {
  cyan: 'bg-cyan-100 text-cyan-800',
  blue: 'bg-blue-100 text-blue-800',
  purple: 'bg-purple-100 text-purple-800',
  emerald: 'bg-emerald-100 text-emerald-800',
  amber: 'bg-amber-100 text-amber-800',
};

const TOAST_COLOR_CLASS: Record<ToastColor, string> = {
  cyan: 'bg-cyan-50 border-cyan-300 text-cyan-900',
  amber: 'bg-amber-50 border-amber-300 text-amber-900',
  rose: 'bg-rose-50 border-rose-300 text-rose-900',
  emerald: 'bg-emerald-50 border-emerald-300 text-emerald-900',
};

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionResultEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionResultEvent {
  resultIndex: number;
  results: ArrayLike<{
    0: { transcript: string };
  }>;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

function createEmptyTopicState(): TopicResponseState {
  return {
    answers: {},
    submitted: false,
    score: 0,
    imuNetScore: 0,
    wrongCount: 0,
    unattemptedCount: 0,
    results: [],
  };
}

function normalizeText(str: string): string {
  return String(str || '')
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "'")
    .replace(/[.,!?;:()]/g, '')
    .replace(/\s+/g, ' ');
}

function parseFracOrNum(s: string): number | null {
  if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);
  const m = s.match(/^(-?\d+)\s*\/\s*(\d+)$/);
  if (m && parseFloat(m[2]) !== 0) return parseFloat(m[1]) / parseFloat(m[2]);
  return null;
}

function evaluateWrittenAnswer(userRaw: string, acceptedList: string[]): boolean {
  const userNorm = normalizeText(userRaw);
  if (!userNorm) return false;
  const userNum = parseFracOrNum(userNorm);

  for (const acc of acceptedList) {
    const accNorm = normalizeText(acc);
    if (userNorm === accNorm) return true;
    const accNum = parseFracOrNum(accNorm);
    if (userNum !== null && accNum !== null && Math.abs(userNum - accNum) < 1e-4) {
      return true;
    }
  }
  return false;
}

function loadMastery(): Record<string, TopicMasteryRecord> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, TopicMasteryRecord>) : {};
  } catch {
    return {};
  }
}

function loadAiGeneratedSets(): Record<string, SyllabusQuestion[][]> {
  try {
    const raw = localStorage.getItem(AI_SETS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, SyllabusQuestion[][]>) : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [activeSubjectIdx, setActiveSubjectIdx] = useState(0);
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);
  const [selectedVariantByTopic, setSelectedVariantByTopic] = useState<Record<string, number>>({});
  const [aiGeneratedSets, setAiGeneratedSets] =
    useState<Record<string, SyllabusQuestion[][]>>(loadAiGeneratedSets);
  const [isGeneratingSet, setIsGeneratingSet] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isSyllabusModalOpen, setIsSyllabusModalOpen] = useState(false);
  const [userResponses, setUserResponses] = useState<Record<string, TopicResponseState>>({});
  const [topicMastery, setTopicMastery] = useState<Record<string, TopicMasteryRecord>>(loadMastery);
  const [toast, setToast] = useState<{ msg: string; color: ToastColor } | null>(null);
  const [activeMicQIndex, setActiveMicQIndex] = useState<number | null>(null);
  const [externalDoubt, setExternalDoubt] = useState<ExternalDoubtRequest | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const currentSubject = SYLLABUS_DATA[activeSubjectIdx];
  const currentTopic = currentSubject.topics[activeTopicIdx];

  const predefinedExtraSets = EXTRA_TOPIC_VARIANTS[currentTopic.id] ?? [];
  const aiExtraSets = aiGeneratedSets[currentTopic.id] ?? [];
  const topicQuestionSets = useMemo(
    () => [currentTopic.questions, ...predefinedExtraSets, ...aiExtraSets],
    [aiExtraSets, currentTopic.questions, predefinedExtraSets]
  );

  const rawVariantIdx = selectedVariantByTopic[currentTopic.id] ?? 0;
  const activeVariantIdx = rawVariantIdx < topicQuestionSets.length ? rawVariantIdx : 0;
  const currentQuestions = topicQuestionSets[activeVariantIdx] ?? currentTopic.questions;
  const currentVariantLabel =
    activeVariantIdx === 0
      ? 'Set 1 (Core)'
      : activeVariantIdx <= predefinedExtraSets.length
      ? `Set ${activeVariantIdx + 1}`
      : `AI Set ${activeVariantIdx + 1}`;

  const responseKey = `${currentTopic.id}::v${activeVariantIdx}`;
  const topicState = userResponses[responseKey] ?? createEmptyTopicState();
  const totalQuestions = currentQuestions.length;

  const { totalTopics, masteredCount } = useMemo(() => {
    let total = 0;
    let mastered = 0;
    SYLLABUS_DATA.forEach((subj) => {
      subj.topics.forEach((t) => {
        total++;
        if (topicMastery[t.id]?.bestScore === t.questions.length) {
          mastered++;
        }
      });
    });
    return { totalTopics: total, masteredCount: mastered };
  }, [topicMastery]);

  const answeredCount = useMemo(() => {
    let count = 0;
    currentQuestions.forEach((q, idx) => {
      const val = topicState.answers[idx];
      if (q.type === 'mcq' && typeof val === 'number') count++;
      if (q.type === 'text' && typeof val === 'string' && val.trim().length > 0) count++;
    });
    return count;
  }, [currentQuestions, topicState.answers]);

  const stopSpeechRecognition = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors if recognition already ended
      }
      recognitionRef.current = null;
    }
    setActiveMicQIndex(null);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  const showToast = useCallback((msg: string, color: ToastColor = 'cyan') => {
    setToast({ msg, color });
  }, []);

  const updateTopicAnswer = useCallback(
    (topicId: string, qIdx: number, value: number | string) => {
      setUserResponses((prev) => {
        const existing = prev[topicId] ?? createEmptyTopicState();
        if (existing.submitted) return prev;
        return {
          ...prev,
          [topicId]: {
            ...existing,
            answers: {
              ...existing.answers,
              [qIdx]: value,
            },
          },
        };
      });
    },
    []
  );

  const handleSelectTopic = useCallback(
    (sIdx: number, tIdx: number) => {
      stopSpeechRecognition();
      setActiveSubjectIdx(sIdx);
      setActiveTopicIdx(tIdx);
      setIsMobileSidebarOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [stopSpeechRecognition]
  );

  const handleSelectVariant = useCallback(
    (vIdx: number) => {
      stopSpeechRecognition();
      setSelectedVariantByTopic((prev) => ({
        ...prev,
        [currentTopic.id]: vIdx,
      }));
    },
    [currentTopic.id, stopSpeechRecognition]
  );

  const handleSelectMcq = useCallback(
    (qIdx: number, oIdx: number) => {
      updateTopicAnswer(responseKey, qIdx, oIdx);
    },
    [responseKey, updateTopicAnswer]
  );

  const handleChangeText = useCallback(
    (qIdx: number, value: string) => {
      updateTopicAnswer(responseKey, qIdx, value);
    },
    [responseKey, updateTopicAnswer]
  );

  const handleToggleMic = useCallback(
    (qIdx: number) => {
      const win = window as unknown as {
        SpeechRecognition?: SpeechRecognitionConstructor;
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
      };
      const SpeechRecognitionCtor = win.SpeechRecognition || win.webkitSpeechRecognition;

      if (!SpeechRecognitionCtor) {
        showToast(
          'Speech-to-Text is not supported in this browser. Please type your answer in the text box.',
          'amber'
        );
        return;
      }

      if (activeMicQIndex === qIdx) {
        stopSpeechRecognition();
        return;
      }

      stopSpeechRecognition();

      try {
        const recognition = new SpeechRecognitionCtor();
        recognition.lang = 'en-IN';
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        recognitionRef.current = recognition;
        setActiveMicQIndex(qIdx);

        const targetResponseKey = responseKey;

        recognition.onresult = (event) => {
          let transcript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          const cleaned = transcript.trim().replace(/\.$/, '');
          updateTopicAnswer(targetResponseKey, qIdx, cleaned);
        };

        recognition.onerror = (event) => {
          showToast(
            `Microphone error (${event.error}). You can type your answer directly in the box.`,
            'rose'
          );
          stopSpeechRecognition();
        };

        recognition.onend = () => {
          recognitionRef.current = null;
          setActiveMicQIndex(null);
        };

        recognition.start();
      } catch {
        showToast(
          'Unable to access microphone. Please check browser permissions or type your answer.',
          'rose'
        );
        stopSpeechRecognition();
      }
    },
    [activeMicQIndex, responseKey, showToast, stopSpeechRecognition, updateTopicAnswer]
  );

  const handleSubmitTest = useCallback(() => {
    stopSpeechRecognition();

    let correctCount = 0;
    let wrongCount = 0;
    let unattemptedCount = 0;
    const results: EvaluationItem[] = [];

    currentQuestions.forEach((qObj, idx) => {
      const rawAns = topicState.answers[idx];
      let isCorrect = false;
      let userDisplay = 'Not Answered';
      let correctDisplay = '';

      if (qObj.type === 'mcq') {
        correctDisplay = `${LETTERS[qObj.ans]}. ${qObj.opts[qObj.ans]}`;
        if (typeof rawAns === 'number') {
          userDisplay = `${LETTERS[rawAns]}. ${qObj.opts[rawAns]}`;
          if (rawAns === qObj.ans) {
            isCorrect = true;
            correctCount++;
          } else {
            wrongCount++;
          }
        } else {
          unattemptedCount++;
        }
      } else {
        correctDisplay = qObj.displayAns;
        if (typeof rawAns === 'string' && rawAns.trim().length > 0) {
          userDisplay = rawAns.trim();
          if (evaluateWrittenAnswer(rawAns, qObj.accepted)) {
            isCorrect = true;
            correctCount++;
          } else {
            wrongCount++;
          }
        } else {
          unattemptedCount++;
        }
      }

      results.push({
        qNum: idx + 1,
        isCorrect,
        userDisplay,
        correctDisplay,
        concept: qObj.concept,
      });
    });

    const imuNetScore = correctCount * 1 - wrongCount * 0.25;

    setUserResponses((prev) => ({
      ...prev,
      [responseKey]: {
        answers: topicState.answers,
        submitted: true,
        score: correctCount,
        imuNetScore,
        wrongCount,
        unattemptedCount,
        results,
      },
    }));

    setTopicMastery((prev) => {
      const prevRecord = prev[currentTopic.id];
      const next: Record<string, TopicMasteryRecord> = {
        ...prev,
        [currentTopic.id]: {
          bestScore: Math.max(prevRecord?.bestScore ?? 0, correctCount),
          attempts: (prevRecord?.attempts ?? 0) + 1,
        },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentQuestions, currentTopic.id, responseKey, stopSpeechRecognition, topicState.answers]);

  const handleResetTest = useCallback(() => {
    stopSpeechRecognition();
    setUserResponses((prev) => ({
      ...prev,
      [responseKey]: createEmptyTopicState(),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [responseKey, stopSpeechRecognition]);

  const handleGenerateAiSet = useCallback(async () => {
    if (isGeneratingSet) return;
    const targetTopicId = currentTopic.id;
    const nextSetNum = topicQuestionSets.length + 1;
    setIsGeneratingSet(true);

    try {
      const fetchBatch = async (
        count: number,
        avoidQuestions: string[]
      ): Promise<SyllabusQuestion[]> => {
        const res = await fetch('/api/generate-questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject: currentSubject.name,
            topicTitle: currentTopic.title,
            topicDesc: currentTopic.desc,
            existingSample: avoidQuestions.slice(0, 6),
            setNumber: nextSetNum,
            count,
          }),
        });
        const data = (await res.json()) as { questions?: SyllabusQuestion[]; error?: string };
        if (!res.ok || !Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error(
            data.error || 'Could not generate a fresh question set. Please try again.'
          );
        }
        return data.questions;
      };

      const batch1 = await fetchBatch(
        10,
        currentQuestions.slice(0, 6).map((q) => q.q)
      );
      const batch2 = await fetchBatch(
        10,
        batch1.slice(0, 6).map((q) => q.q)
      );
      const newQuestions = [...batch1, ...batch2].slice(0, 20);

      setAiGeneratedSets((prev) => {
        const existingForTopic = prev[targetTopicId] ?? [];
        const updated = {
          ...prev,
          [targetTopicId]: [...existingForTopic, newQuestions],
        };
        try {
          localStorage.setItem(AI_SETS_STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // Ignore storage quota errors
        }
        return updated;
      });

      setSelectedVariantByTopic((prev) => ({
        ...prev,
        [targetTopicId]: nextSetNum - 1,
      }));

      showToast(
        `Generated fresh AI Set ${nextSetNum} (${newQuestions.length} Qs) for ${currentTopic.title}!`,
        'emerald'
      );
    } catch (err) {
      const msg =
        err instanceof Error && err.message
          ? err.message
          : 'Could not generate an AI set right now. Try "Shuffle 20-Q Mix" for an instant set!';
      showToast(msg, 'rose');
    } finally {
      setIsGeneratingSet(false);
    }
  }, [
    currentQuestions,
    currentSubject.name,
    currentTopic.desc,
    currentTopic.id,
    currentTopic.title,
    isGeneratingSet,
    showToast,
    topicQuestionSets.length,
  ]);

  const handleCreateShuffleMixSet = useCallback(() => {
    const targetTopicId = currentTopic.id;
    const nextSetNum = topicQuestionSets.length + 1;
    const pool = [currentTopic.questions, ...predefinedExtraSets].flat();
    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    const mixedSet = shuffled.slice(0, 20);

    setAiGeneratedSets((prev) => {
      const existingForTopic = prev[targetTopicId] ?? [];
      const updated = {
        ...prev,
        [targetTopicId]: [...existingForTopic, mixedSet],
      };
      try {
        localStorage.setItem(AI_SETS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }
      return updated;
    });

    setSelectedVariantByTopic((prev) => ({
      ...prev,
      [targetTopicId]: nextSetNum - 1,
    }));

    showToast(
      `Created Shuffle Mix Set ${nextSetNum} (20 verified Qs from 80-Q bank) for ${currentTopic.title}!`,
      'cyan'
    );
  }, [
    currentTopic.id,
    currentTopic.questions,
    currentTopic.title,
    predefinedExtraSets,
    showToast,
    topicQuestionSets.length,
  ]);

  const handleGoToNextTopic = useCallback(() => {
    if (activeTopicIdx + 1 < currentSubject.topics.length) {
      handleSelectTopic(activeSubjectIdx, activeTopicIdx + 1);
    } else if (activeSubjectIdx + 1 < SYLLABUS_DATA.length) {
      handleSelectTopic(activeSubjectIdx + 1, 0);
    } else {
      handleSelectTopic(0, 0);
      showToast('You reached the end of the syllabus! Looping back to Physics Topic 1.', 'emerald');
    }
  }, [activeSubjectIdx, activeTopicIdx, currentSubject.topics.length, handleSelectTopic, showToast]);

  const handleAskAiForQuestion = useCallback((question: SyllabusQuestion, qIdx: number) => {
    const optionsText =
      question.type === 'mcq'
        ? `\nOptions:\n${question.opts.map((opt, idx) => `${LETTERS[idx]}. ${opt}`).join('\n')}`
        : '';
    const prompt = `Please give me the complete step-by-step solution in easy language for Q${qIdx + 1}:\n\n${question.q}${optionsText}`;
    setExternalDoubt({
      id: Date.now(),
      prompt,
      questionSummary: `Q${qIdx + 1}: ${question.q} (Concept: ${question.concept})`,
    });
  }, []);

  const handleConsumeExternalDoubt = useCallback(() => {
    setExternalDoubt(null);
  }, []);

  const masteryRecord = topicMastery[currentTopic.id];
  let statusPillText = 'Untested';
  let statusPillClass = 'bg-slate-100 text-slate-600';
  if (masteryRecord?.bestScore === totalQuestions) {
    statusPillText = `Mastered (${totalQuestions}/${totalQuestions})`;
    statusPillClass = 'bg-emerald-100 text-emerald-800';
  } else if (masteryRecord) {
    statusPillText = `Best: ${masteryRecord.bestScore}/${totalQuestions} • Needs Revision`;
    statusPillClass = 'bg-amber-100 text-amber-800';
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        masteredCount={masteredCount}
        totalTopics={totalTopics}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen((v) => !v)}
        onOpenSyllabusModal={() => setIsSyllabusModalOpen(true)}
      />

      {/* MAIN WORKSPACE LAYOUT */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex relative">
        <Sidebar
          subjects={SYLLABUS_DATA}
          activeSubjectIdx={activeSubjectIdx}
          activeTopicIdx={activeTopicIdx}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          topicMastery={topicMastery}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onSelectTopic={handleSelectTopic}
        />

        {/* RIGHT CONTENT: INTERACTIVE 20-QUESTION PRACTICE ARENA */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {/* Toast / Notification Bar */}
          {toast && (
            <div
              className={`mb-4 p-3.5 rounded-xl border text-sm font-medium flex items-center justify-between shadow-sm ${
                TOAST_COLOR_CLASS[toast.color]
              }`}
            >
              <span>{toast.msg}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                className="ml-3 text-xs font-bold underline cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* Active Topic Header Card */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-wider ${
                      SUBJECT_BADGE_CLASS[currentSubject.color]
                    }`}
                  >
                    {currentSubject.name}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-600">
                    Section Weightage: {currentSubject.weightage}
                  </span>
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${statusPillClass}`}>
                    {statusPillText}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {currentTopic.title}
                </h2>
                <p className="text-sm text-slate-600 mt-1">{currentTopic.desc}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetTest}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-xs sm:text-sm font-semibold transition cursor-pointer"
                >
                  Reset Answers
                </button>
                <button
                  type="button"
                  onClick={handleSubmitTest}
                  className="px-4 py-2 rounded-xl bg-[#0b1f3a] hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
                >
                  Submit Test
                </button>
              </div>
            </div>

            {/* Practice Set Switcher + AI Fresh Set Generator */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-slate-500 mr-1">Practice Sets:</span>
                {topicQuestionSets.map((setQs, vIdx) => {
                  const isActiveSet = vIdx === activeVariantIdx;
                  const isAiSet = vIdx > predefinedExtraSets.length;
                  const setKey = `${currentTopic.id}::v${vIdx}`;
                  const setResp = userResponses[setKey];
                  const label =
                    vIdx === 0
                      ? 'Set 1 (Core)'
                      : isAiSet
                      ? `AI Set ${vIdx + 1}`
                      : `Set ${vIdx + 1}`;
                  return (
                    <button
                      key={vIdx}
                      type="button"
                      onClick={() => handleSelectVariant(vIdx)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                        isActiveSet
                          ? 'bg-[#0b1f3a] text-white border-[#0b1f3a] shadow-xs'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      <span>{label}</span>
                      {setResp?.submitted && (
                        <span
                          className={`text-[10px] px-1.5 py-0.2 rounded ${
                            setResp.score === setQs.length
                              ? 'bg-emerald-500 text-white'
                              : 'bg-amber-200 text-amber-950'
                          }`}
                        >
                          {setResp.score}/{setQs.length}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCreateShuffleMixSet}
                  title="Instantly create a shuffled 20-question test from the 80 verified questions in this chapter (zero wait)"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 text-xs font-bold transition cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5 text-cyan-700" />
                  <span>Shuffle 20-Q Mix</span>
                </button>
                <button
                  type="button"
                  disabled={isGeneratingSet}
                  onClick={() => void handleGenerateAiSet()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-600 to-teal-600 hover:from-cyan-500 hover:to-teal-500 text-white text-xs font-extrabold shadow-xs transition cursor-pointer disabled:opacity-60"
                >
                  {isGeneratingSet ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Generating 20 Qs...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>AI Generate New 20-Q Set</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Live Completion Progress Bar for Current 20 Questions */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-600">
                <span className="font-semibold">Answered ({currentVariantLabel}):</span>
                <span className="font-extrabold text-cyan-700">
                  {answeredCount} / {totalQuestions}
                </span>
                <span className="text-slate-400">•</span>
                <span>Includes Clickable MCQs &amp; Voice/Text Written Answers</span>
              </div>
              <div className="w-full sm:w-56 bg-slate-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-cyan-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* SCORE & DIAGNOSTIC RESULT BANNER (Shown after Submit) */}
          {topicState.submitted && (
            <ResultBanner
              state={topicState}
              totalQuestions={totalQuestions}
              onNextTopic={handleGoToNextTopic}
              onResetTest={handleResetTest}
            />
          )}

          {/* 20 QUESTIONS LIST CONTAINER */}
          <div className="space-y-5">
            {currentQuestions.map((qObj, qIdx) => (
              <QuestionCard
                key={`${currentTopic.id}-v${activeVariantIdx}-${qIdx}`}
                question={qObj}
                index={qIdx}
                userAnswer={topicState.answers[qIdx]}
                submitted={topicState.submitted}
                evalResult={topicState.submitted ? topicState.results[qIdx] ?? null : null}
                isListening={activeMicQIndex === qIdx}
                onSelectMcq={handleSelectMcq}
                onChangeText={handleChangeText}
                onToggleMic={handleToggleMic}
                onAskAi={handleAskAiForQuestion}
              />
            ))}
          </div>

          {/* BOTTOM SUBMIT BAR */}
          <div className="mt-8 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-slate-800">
                Completed all {totalQuestions} questions for this topic?
              </p>
              <p className="text-xs text-slate-500">
                Aim for {totalQuestions}/{totalQuestions} to unlock mastery badge and advance to the
                next chapter.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleResetTest}
                className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 text-sm font-semibold transition cursor-pointer"
              >
                Clear &amp; Retry
              </button>
              <button
                type="button"
                onClick={handleSubmitTest}
                className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-extrabold shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <span>Submit &amp; Analyze Score</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.5"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* LAST 7 YEARS IMU-CET (2019–2025) MOST IMPORTANT TAKEAWAYS CARD */}
          <SevenYearTakeaways
            topic={currentTopic}
            subject={currentSubject}
            isSubmitted={topicState.submitted}
          />

          {/* CREATOR FOOTER */}
          <footer className="mt-8 pt-4 pb-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Created by <strong className="text-slate-800">Raghuvansh Mankotia</strong> • IMU-CET
              2026 Practice Portal
            </span>
            <a
              href="https://www.linkedin.com/in/raghuvansh-mankotia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-bold text-[#0a66c2] hover:underline"
            >
              <span>LinkedIn: in/raghuvansh-mankotia</span>
              <span aria-hidden="true">→</span>
            </a>
          </footer>
        </main>
      </div>

      {/* 2026 SYLLABUS & WEIGHTAGE GUIDE MODAL */}
      <SyllabusModal
        isOpen={isSyllabusModalOpen}
        onClose={() => setIsSyllabusModalOpen(false)}
      />

      {/* FLOATING AI DOUBT SOLVER */}
      <AiDoubtWidget
        subjectName={currentSubject.name}
        currentTopic={currentTopic}
        activeQuestions={currentQuestions}
        variantLabel={currentVariantLabel}
        currentAnswers={topicState.answers}
        externalRequest={externalDoubt}
        onConsumeExternalRequest={handleConsumeExternalDoubt}
      />
    </div>
  );
}
