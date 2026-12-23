import type { AcademyState } from '../types';

const DB_NAME = 'gold-trading-academy-db';
const DB_VERSION = 1;
const STORE_NAME = 'academyState';
const STATE_KEY = 'primary';
const LS_BACKUP_KEY = 'gold_trading_academy_state_v1';

export function createInitialState(): AcademyState {
  const today = new Date().toISOString().slice(0, 10);
  return {
    version: 1,
    startedAt: new Date().toISOString(),
    lastActiveDate: today,
    streakDays: 1,
    diagnosticCompleted: false,
    diagnosticScore: null,
    recommendedStartLevel: 1,
    completedLessonIds: [],
    lessonCheckPassedIds: [],
    passedLevelIds: [],
    completedChartExercises: [],
    quizAttempts: [],
    trades: [],
    journalEntries: [],
    mentorMessages: [],
    drawnLines: [],
    virtualBalance: 10000,
    settings: {
      studentName: 'Pelajar XAUUSD',
      startingBalance: 10000,
      defaultRiskPercent: 1,
      defaultMentorMode: 'teacher',
      showDisclaimerBanner: true,
      fontSizeScale: 'normal',
    },
  };
}

function openDatabase(): Promise<IDBDatabase | null> {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function mergeWithDefaults(parsed: Partial<AcademyState> | null): AcademyState {
  const base = createInitialState();
  if (!parsed || typeof parsed !== 'object') {
    return base;
  }
  return {
    ...base,
    ...parsed,
    settings: {
      ...base.settings,
      ...(parsed.settings ?? {}),
    },
    completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
    lessonCheckPassedIds: Array.isArray(parsed.lessonCheckPassedIds) ? parsed.lessonCheckPassedIds : [],
    passedLevelIds: Array.isArray(parsed.passedLevelIds) ? parsed.passedLevelIds : [],
    completedChartExercises: Array.isArray(parsed.completedChartExercises) ? parsed.completedChartExercises : [],
    quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
    trades: Array.isArray(parsed.trades) ? parsed.trades : [],
    journalEntries: Array.isArray(parsed.journalEntries) ? parsed.journalEntries : [],
    mentorMessages: Array.isArray(parsed.mentorMessages) ? parsed.mentorMessages : [],
    drawnLines: Array.isArray(parsed.drawnLines) ? parsed.drawnLines : [],
  };
}

export async function loadAcademyState(): Promise<AcademyState> {
  const db = await openDatabase();
  if (db) {
    try {
      const result = await new Promise<AcademyState | undefined>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(STATE_KEY);
        req.onsuccess = () => resolve(req.result as AcademyState | undefined);
        req.onerror = () => resolve(undefined);
      });
      if (result) {
        return mergeWithDefaults(result);
      }
    } catch {
      // Fall through to localStorage fallback
    }
  }

  try {
    const raw = window.localStorage.getItem(LS_BACKUP_KEY);
    if (raw) {
      return mergeWithDefaults(JSON.parse(raw) as Partial<AcademyState>);
    }
  } catch {
    // Ignore parse/storage errors
  }

  return createInitialState();
}

export async function saveAcademyState(state: AcademyState): Promise<void> {
  try {
    window.localStorage.setItem(LS_BACKUP_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota issues
  }

  const db = await openDatabase();
  if (!db) return;

  await new Promise<void>((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(state, STATE_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    } catch {
      resolve();
    }
  });
}

export async function clearAcademyState(): Promise<AcademyState> {
  const fresh = createInitialState();
  try {
    window.localStorage.removeItem(LS_BACKUP_KEY);
  } catch {
    // Ignore
  }
  const db = await openDatabase();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  return fresh;
}

export function validateImportedState(rawJson: string): { ok: true; state: AcademyState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<AcademyState>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'Format file JSON tidak valid.' };
    }
    if (typeof parsed.virtualBalance !== 'number' && !Array.isArray(parsed.completedLessonIds)) {
      return { ok: false, error: 'File tidak berisi struktur data Gold Trading Academy yang sesuai.' };
    }
    return { ok: true, state: mergeWithDefaults(parsed) };
  } catch {
    return { ok: false, error: 'File gagal dibaca. Pastikan format JSON valid.' };
  }
}
