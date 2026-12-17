import { EXTRA_TOPIC_VARIANTS } from '../data/extraVariants';
import { SYLLABUS_DATA } from '../data/syllabusData';
import type { McqQuestion } from '../types/syllabus';

export interface MockQuestion extends McqQuestion {
  id: string;
  subjectId: string;
  subjectName: string;
  topicId: string;
  topicTitle: string;
  isAiFresh?: boolean;
}

const USED_STEMS_STORAGE_KEY = 'unnati_imucet_used_stems_v1';

// Official IMU-CET 200-question distribution across 5 subjects
const SUBJECT_QUOTAS: Record<string, number> = {
  mathematics: 50,
  physics: 50,
  chemistry: 25,
  english: 25,
  aptitude: 50,
};

export function normalizeStem(text: string): string {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadUsedStems(): Set<string> {
  try {
    const raw = localStorage.getItem(USED_STEMS_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function saveUsedStems(stems: Set<string>): void {
  try {
    // Keep up to the most recent 2,600 stems so storage stays compact and cycles smoothly
    const list = Array.from(stems).slice(-2600);
    localStorage.setItem(USED_STEMS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildNonRepeatingMockTest(extraSeenStems: string[] = []): {
  questions: MockQuestion[];
  freshCount: number;
} {
  const usedStems = loadUsedStems();
  for (const s of extraSeenStems) {
    const norm = normalizeStem(s);
    if (norm) usedStems.add(norm);
  }

  const chosen: MockQuestion[] = [];
  const chosenNorms = new Set<string>();
  let freshCount = 0;

  for (const subject of SYLLABUS_DATA) {
    const quota = SUBJECT_QUOTAS[subject.id] ?? 0;
    if (quota <= 0) continue;

    // Gather all MCQs per topic in this subject so topics are balanced like real PYQs
    const topicBuckets: MockQuestion[][] = subject.topics.map((topic) => {
      const sets = [topic.questions, ...(EXTRA_TOPIC_VARIANTS[topic.id] ?? [])];
      const mcqs: MockQuestion[] = [];
      sets.forEach((qs, sIdx) => {
        qs.forEach((q, qIdx) => {
          if (q.type === 'mcq') {
            mcqs.push({
              ...q,
              id: `${topic.id}-s${sIdx}-q${qIdx}`,
              subjectId: subject.id,
              subjectName: subject.name,
              topicId: topic.id,
              topicTitle: topic.title,
            });
          }
        });
      });
      return shuffleArray(mcqs);
    });

    const subjectPicked: MockQuestion[] = [];
    const pickRound = (onlyUnseen: boolean) => {
      let progress = true;
      while (subjectPicked.length < quota && progress) {
        progress = false;
        const bucketOrder = shuffleArray(topicBuckets.map((_, i) => i));
        for (const bIdx of bucketOrder) {
          if (subjectPicked.length >= quota) break;
          const bucket = topicBuckets[bIdx];
          const matchIdx = bucket.findIndex((cand) => {
            const norm = normalizeStem(cand.q);
            if (!norm || chosenNorms.has(norm)) return false;
            if (onlyUnseen && usedStems.has(norm)) return false;
            return true;
          });
          if (matchIdx !== -1) {
            const [picked] = bucket.splice(matchIdx, 1);
            const norm = normalizeStem(picked.q);
            chosenNorms.add(norm);
            subjectPicked.push(picked);
            if (!usedStems.has(norm)) freshCount++;
            progress = true;
          }
        }
      }
    };

    // First pass: strictly unseen questions across all topics in this subject
    pickRound(true);

    // If all questions in this subject were exhausted across prior mock tests, fill remaining slots cleanly without duplicates
    if (subjectPicked.length < quota) {
      pickRound(false);
    }

    chosen.push(...subjectPicked);
  }

  // Record selected stems so subsequent mock tests keep delivering fresh non-repeated questions
  for (const q of chosen) {
    usedStems.add(normalizeStem(q.q));
  }
  saveUsedStems(usedStems);

  // Order questions in realistic IMU-CET sections: Maths -> Physics -> Chemistry -> English -> Aptitude
  return {
    questions: chosen,
    freshCount,
  };
}
