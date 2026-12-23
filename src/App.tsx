import { useEffect, useState } from 'react';
import type {
  AcademyState,
  DrawnLine,
  JournalEntry,
  MentorMessage,
  NavRoute,
  QuizAttempt,
  SimulatedTrade,
  UserSettings,
} from './types';
import { clearAcademyState, createInitialState, loadAcademyState, saveAcademyState } from './lib/db';
import {
  calculateHypotheticalPnl,
  calculateOverallProgress,
  computeRecommendedStartLevel,
  round2,
  updateLearningStreak,
} from './lib/calculations';
import { ALL_LESSONS, ALL_LEVELS } from './data/curriculum';
import { getAdaptiveQuestions, getDiagnosticQuestions, getFinalExamQuestions, getQuestionsByLevel } from './data/questions';
import { AppShell } from './components/AppShell';
import { DashboardView } from './views/DashboardView';
import { LearningPathView } from './views/LearningPathView';
import { CoursesView } from './views/CoursesView';
import { ChartLabView } from './views/ChartLabView';
import { SimulationView } from './views/SimulationView';
import { JournalView } from './views/JournalView';
import { QuizView, type ActiveQuizSession } from './views/QuizView';
import { AnalyticsView } from './views/AnalyticsView';
import { MentorView } from './views/MentorView';
import { SettingsView } from './views/SettingsView';

export default function App() {
  const [state, setState] = useState<AcademyState>(() => createInitialState());
  const [hydrated, setHydrated] = useState(false);
  const [activeRoute, setActiveRoute] = useState<NavRoute>('dashboard');
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [activeQuizSession, setActiveQuizSession] = useState<ActiveQuizSession | null>(null);
  const [prefillJournalTrade, setPrefillJournalTrade] = useState<SimulatedTrade | null>(null);
  const [initialMentorPrompt, setInitialMentorPrompt] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadAcademyState().then((loaded) => {
      if (!active) return;
      const streak = updateLearningStreak(
        loaded.lastActiveDate,
        loaded.streakDays,
        new Date().toISOString().slice(0, 10)
      );
      setState({
        ...loaded,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      });
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    void saveAcademyState(state);
  }, [state, hydrated]);

  const mutate = (updater: (prev: AcademyState) => AcademyState) => {
    setState((prev) => {
      const today = new Date().toISOString().slice(0, 10);
      const streak = updateLearningStreak(prev.lastActiveDate, prev.streakDays, today);
      return updater({
        ...prev,
        streakDays: streak.streakDays,
        lastActiveDate: streak.lastActiveDate,
      });
    });
  };

  const handleOpenLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setActiveRoute('courses');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleStartQuiz = (kind: 'diagnostic' | 'adaptive' | 'level' | 'final', levelId?: number) => {
    if (kind === 'diagnostic') {
      setActiveQuizSession({
        kind: 'diagnostic',
        title: 'Tes Diagnostik Pemetaan Awal',
        passingScore: 60,
        questions: getDiagnosticQuestions(),
      });
    } else if (kind === 'adaptive') {
      setActiveQuizSession({
        kind: 'adaptive',
        title: 'Kuis Adaptif Penguatan Topik',
        passingScore: 70,
        questions: getAdaptiveQuestions([], 8),
      });
    } else if (kind === 'final') {
      setActiveQuizSession({
        kind: 'final',
        levelId: 7,
        title: 'Ujian Komprehensif Akhir (Level 1–7)',
        passingScore: 80,
        questions: getFinalExamQuestions(),
      });
    } else if (levelId) {
      const lvl = ALL_LEVELS.find((l) => l.id === levelId);
      setActiveQuizSession({
        kind: 'level',
        levelId,
        title: `Evaluasi ${lvl?.title ?? `Level ${levelId}`}`,
        passingScore: lvl?.passingScore ?? 70,
        questions: getQuestionsByLevel(levelId),
      });
    }
    setActiveRoute('quiz');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleCompleteLesson = (lessonId: string, checkPassed: boolean) => {
    mutate((prev) => ({
      ...prev,
      completedLessonIds: prev.completedLessonIds.includes(lessonId)
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lessonId],
      lessonCheckPassedIds:
        checkPassed && !prev.lessonCheckPassedIds.includes(lessonId)
          ? [...prev.lessonCheckPassedIds, lessonId]
          : prev.lessonCheckPassedIds,
    }));
  };

  const handleCompleteQuizAttempt = (attempt: QuizAttempt) => {
    mutate((prev) => {
      const nextPassed = [...prev.passedLevelIds];
      if ((attempt.kind === 'level' || attempt.kind === 'final') && attempt.levelId && attempt.passed) {
        if (!nextPassed.includes(attempt.levelId)) {
          nextPassed.push(attempt.levelId);
        }
      }
      return {
        ...prev,
        quizAttempts: [...prev.quizAttempts, attempt],
        passedLevelIds: nextPassed.sort((a, b) => a - b),
        diagnosticCompleted: attempt.kind === 'diagnostic' ? true : prev.diagnosticCompleted,
        diagnosticScore: attempt.kind === 'diagnostic' ? attempt.scorePercent : prev.diagnosticScore,
        recommendedStartLevel:
          attempt.kind === 'diagnostic'
            ? computeRecommendedStartLevel(attempt.scorePercent)
            : prev.recommendedStartLevel,
      };
    });
  };

  const handleAddTrade = (trade: SimulatedTrade) => {
    mutate((prev) => ({
      ...prev,
      trades: [trade, ...prev.trades],
    }));
  };

  const handleCloseTrade = (tradeId: string, exitPrice: number) => {
    mutate((prev) => {
      let balanceDelta = 0;
      const updated = prev.trades.map((t) => {
        if (t.id !== tradeId || t.status === 'CLOSED') return t;
        const { pnlUsd, rMultiple } = calculateHypotheticalPnl(
          t.direction,
          t.entryPrice,
          exitPrice,
          t.positionOunces,
          t.stopLoss
        );
        balanceDelta += pnlUsd;
        return {
          ...t,
          status: 'CLOSED' as const,
          exitPrice,
          closedAt: new Date().toISOString(),
          resultPnlUsd: pnlUsd,
          rMultiple,
        };
      });
      return {
        ...prev,
        trades: updated,
        virtualBalance: round2(prev.virtualBalance + balanceDelta),
      };
    });
  };

  const handleResetBalance = () => {
    mutate((prev) => ({
      ...prev,
      virtualBalance: prev.settings.startingBalance,
    }));
  };

  const handleSaveJournal = (entry: JournalEntry) => {
    mutate((prev) => ({
      ...prev,
      journalEntries: [entry, ...prev.journalEntries],
    }));
  };

  const handleDeleteJournal = (id: string) => {
    mutate((prev) => ({
      ...prev,
      journalEntries: prev.journalEntries.filter((e) => e.id !== id),
    }));
  };

  const handleAddDrawnLine = (line: DrawnLine) => {
    mutate((prev) => ({
      ...prev,
      drawnLines: [...prev.drawnLines, line],
    }));
  };

  const handleClearDrawnLines = (scenarioId: string) => {
    mutate((prev) => ({
      ...prev,
      drawnLines: prev.drawnLines.filter((l) => l.scenarioId !== scenarioId),
    }));
  };

  const handleCompleteChartExercise = (scenarioId: string) => {
    mutate((prev) => ({
      ...prev,
      completedChartExercises: prev.completedChartExercises.includes(scenarioId)
        ? prev.completedChartExercises
        : [...prev.completedChartExercises, scenarioId],
    }));
  };

  const handleAppendMentorMessages = (msgs: MentorMessage[]) => {
    mutate((prev) => ({
      ...prev,
      mentorMessages: [...prev.mentorMessages, ...msgs],
    }));
  };

  const handleClearMentorMessages = () => {
    mutate((prev) => ({
      ...prev,
      mentorMessages: [],
    }));
  };

  const handleUpdateSettings = (patch: Partial<UserSettings>) => {
    mutate((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  };

  const handleResetAllData = () => {
    void clearAcademyState().then((fresh) => {
      setState(fresh);
      setSelectedLessonId(null);
      setActiveQuizSession(null);
    });
  };

  const overallProgress = calculateOverallProgress(state, ALL_LESSONS.length);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#090C11] text-[#94A3B8] flex items-center justify-center p-6 text-sm">
        Memuat Gold Trading Academy...
      </div>
    );
  }

  return (
    <AppShell
      activeRoute={activeRoute}
      onNavigate={(route) => {
        if (route !== 'courses') setSelectedLessonId(null);
        setActiveRoute(route);
      }}
      overallProgress={overallProgress}
      streakDays={state.streakDays}
      showDisclaimerBanner={state.settings.showDisclaimerBanner}
      onDismissDisclaimer={() => handleUpdateSettings({ showDisclaimerBanner: false })}
    >
      {activeRoute === 'dashboard' && (
        <DashboardView
          state={state}
          onNavigate={setActiveRoute}
          onOpenLesson={handleOpenLesson}
          onStartQuiz={handleStartQuiz}
        />
      )}

      {activeRoute === 'learning-path' && (
        <LearningPathView
          state={state}
          onStartDiagnostic={() => handleStartQuiz('diagnostic')}
          onOpenLesson={handleOpenLesson}
          onNavigate={setActiveRoute}
        />
      )}

      {activeRoute === 'courses' && (
        <CoursesView
          state={state}
          selectedLessonId={selectedLessonId}
          onSelectLesson={setSelectedLessonId}
          onCompleteLesson={handleCompleteLesson}
          onStartLevelQuiz={(levelId) => handleStartQuiz('level', levelId)}
          onAskMentor={(prompt) => {
            setInitialMentorPrompt(prompt);
            setActiveRoute('mentor');
          }}
        />
      )}

      {activeRoute === 'chart-lab' && (
        <ChartLabView
          state={state}
          onAddDrawnLine={handleAddDrawnLine}
          onClearDrawnLines={handleClearDrawnLines}
          onCompleteChartExercise={handleCompleteChartExercise}
        />
      )}

      {activeRoute === 'simulation' && (
        <SimulationView
          state={state}
          onAddTrade={handleAddTrade}
          onCloseTrade={handleCloseTrade}
          onResetBalance={handleResetBalance}
          onOpenJournalForTrade={(trade) => {
            setPrefillJournalTrade(trade);
            setActiveRoute('journal');
          }}
        />
      )}

      {activeRoute === 'journal' && (
        <JournalView
          state={state}
          prefillTrade={prefillJournalTrade}
          onClearPrefill={() => setPrefillJournalTrade(null)}
          onSaveEntry={handleSaveJournal}
          onDeleteEntry={handleDeleteJournal}
        />
      )}

      {activeRoute === 'quiz' && (
        <QuizView
          state={state}
          activeSession={activeQuizSession}
          onStartSession={setActiveQuizSession}
          onClearSession={() => setActiveQuizSession(null)}
          onCompleteAttempt={handleCompleteQuizAttempt}
          onOpenLesson={handleOpenLesson}
        />
      )}

      {activeRoute === 'analytics' && <AnalyticsView state={state} />}

      {activeRoute === 'mentor' && (
        <MentorView
          state={state}
          initialPrompt={initialMentorPrompt}
          onClearInitialPrompt={() => setInitialMentorPrompt(null)}
          onAppendMessages={handleAppendMentorMessages}
          onClearMessages={handleClearMentorMessages}
        />
      )}

      {activeRoute === 'settings' && (
        <SettingsView
          state={state}
          onUpdateSettings={handleUpdateSettings}
          onImportState={(next) => setState(next)}
          onResetAllData={handleResetAllData}
        />
      )}
    </AppShell>
  );
}
