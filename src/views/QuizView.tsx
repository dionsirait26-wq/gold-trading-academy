import { useState } from 'react';
import { ArrowRight, CheckCircle2, ClipboardCheck, RotateCcw } from 'lucide-react';
import type { AcademyState, QuizAttempt, QuizQuestion } from '../types';
import {
  getAdaptiveQuestions,
  getDiagnosticQuestions,
  getFinalExamQuestions,
  getQuestionsByLevel,
} from '../data/questions';
import { ALL_LEVELS, getLessonsByTopic } from '../data/curriculum';
import { analyzeTopicMastery, isLevelUnlocked } from '../lib/calculations';

export interface ActiveQuizSession {
  kind: 'diagnostic' | 'level' | 'adaptive' | 'final';
  levelId?: number;
  title: string;
  passingScore: number;
  questions: QuizQuestion[];
}

interface QuizViewProps {
  state: AcademyState;
  activeSession: ActiveQuizSession | null;
  onStartSession: (session: ActiveQuizSession) => void;
  onClearSession: () => void;
  onCompleteAttempt: (attempt: QuizAttempt) => void;
  onOpenLesson: (lessonId: string) => void;
}

const TYPE_LABELS: Record<QuizQuestion['type'], string> = {
  'multiple-choice': 'Pilihan Ganda',
  'true-false': 'Benar / Salah',
  scenario: 'Analisis Skenario',
  candlestick: 'Interpretasi Candlestick',
  'chart-reading': 'Pembacaan Grafik',
  'risk-math': 'Hitungan Risiko',
  fundamental: 'Analisis Fundamental',
};

export function QuizView({
  state,
  activeSession,
  onStartSession,
  onClearSession,
  onCompleteAttempt,
  onOpenLesson,
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});
  const [finishedAttempt, setFinishedAttempt] = useState<QuizAttempt | null>(null);

  const mastery = analyzeTopicMastery(state.quizAttempts);

  const resetLocalState = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setSubmittedIds({});
    setFinishedAttempt(null);
  };

  const launch = (kind: ActiveQuizSession['kind'], levelId?: number) => {
    resetLocalState();
    if (kind === 'diagnostic') {
      onStartSession({
        kind: 'diagnostic',
        title: 'Tes Diagnostik Pemetaan Awal',
        passingScore: 60,
        questions: getDiagnosticQuestions(),
      });
    } else if (kind === 'adaptive') {
      onStartSession({
        kind: 'adaptive',
        title: 'Kuis Adaptif Penguatan Topik',
        passingScore: 70,
        questions: getAdaptiveQuestions(
          mastery.weakTopics.map((t) => t.topic),
          8
        ),
      });
    } else if (kind === 'final') {
      onStartSession({
        kind: 'final',
        levelId: 7,
        title: 'Ujian Komprehensif Akhir (Level 1–7)',
        passingScore: 80,
        questions: getFinalExamQuestions(),
      });
    } else if (levelId) {
      const level = ALL_LEVELS.find((l) => l.id === levelId);
      onStartSession({
        kind: 'level',
        levelId,
        title: `Evaluasi ${level?.title ?? `Level ${levelId}`}`,
        passingScore: level?.passingScore ?? 70,
        questions: getQuestionsByLevel(levelId),
      });
    }
  };

  if (activeSession && finishedAttempt) {
    const weakInAttempt = Object.entries(finishedAttempt.topicBreakdown)
      .filter(([, s]) => s.correct / s.total < 0.7)
      .map(([topic]) => topic);

    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-8 text-center space-y-4">
          <div className="text-xs font-medium text-[#D4AF37]">{activeSession.title}</div>
          <div
            className={`font-mono text-5xl font-bold tabular-nums ${
              finishedAttempt.passed ? 'text-[#6EE7B7]' : 'text-[#F2D675]'
            }`}
          >
            {finishedAttempt.scorePercent}%
          </div>
          <p className="text-sm text-[#CBD5E1] tabular-nums">
            {finishedAttempt.correctCount} benar dari {finishedAttempt.totalCount} soal · Batas lulus {activeSession.passingScore}%
          </p>
          <p className={`text-sm font-semibold ${finishedAttempt.passed ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            {finishedAttempt.passed
              ? 'Selamat! Anda lulus evaluasi ini dan progres telah diperbarui.'
              : 'Belum mencapai batas lulus. Pelajari rekomendasi materi di bawah lalu coba kembali.'}
          </p>

          <div className="pt-4 border-t border-[#1A2230] text-left space-y-2">
            <h3 className="text-xs font-semibold text-[#94A3B8]">Rincian Per Topik</h3>
            {Object.entries(finishedAttempt.topicBreakdown).map(([topic, stat]) => {
              const pct = Math.round((stat.correct / stat.total) * 100);
              return (
                <div key={topic} className="flex items-center justify-between text-xs py-1">
                  <span className="text-[#E2E8F0]">{topic}</span>
                  <span className={`font-mono tabular-nums ${pct >= 75 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                    {stat.correct}/{stat.total} ({pct}%)
                  </span>
                </div>
              );
            })}
          </div>

          {weakInAttempt.length > 0 && (
            <div className="pt-4 border-t border-[#1A2230] text-left space-y-2">
              <h3 className="text-xs font-semibold text-[#F2D675]">Rekomendasi Materi Penguatan</h3>
              <div className="flex flex-wrap gap-2">
                {weakInAttempt.flatMap((topic) => getLessonsByTopic(topic).slice(0, 1)).map((lesson) => (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      resetLocalState();
                      onClearSession();
                      onOpenLesson(lesson.id);
                    }}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-xs font-medium text-[#F2D675] hover:bg-[#D4AF37]/20"
                  >
                    Ulangi: {lesson.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => launch(activeSession.kind, activeSession.levelId)}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] px-4 py-2 text-sm text-[#E5E7EB] hover:border-[#D4AF37]/60"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Tes
            </button>
            <button
              type="button"
              onClick={() => {
                resetLocalState();
                onClearSession();
              }}
              className="min-h-[44px] rounded-lg bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158]"
            >
              Kembali ke Bank Soal
            </button>
          </div>
        </section>
      </div>
    );
  }

  if (activeSession) {
    const q = activeSession.questions[currentIndex];
    const selectedIdx = selectedAnswers[q.id];
    const isSubmitted = Boolean(submittedIds[q.id]);
    const isLast = currentIndex === activeSession.questions.length - 1;
    const isCorrect = selectedIdx === q.correctIndex;

    const handleFinish = () => {
      let correctCount = 0;
      const topicBreakdown: Record<string, { correct: number; total: number }> = {};

      for (const question of activeSession.questions) {
        const right = selectedAnswers[question.id] === question.correctIndex;
        if (right) correctCount++;
        const prev = topicBreakdown[question.topic] ?? { correct: 0, total: 0 };
        topicBreakdown[question.topic] = {
          correct: prev.correct + (right ? 1 : 0),
          total: prev.total + 1,
        };
      }

      const scorePercent = Math.round((correctCount / activeSession.questions.length) * 100);
      const attempt: QuizAttempt = {
        id: `qa-${Date.now()}`,
        timestamp: new Date().toISOString(),
        kind: activeSession.kind,
        levelId: activeSession.levelId,
        scorePercent,
        correctCount,
        totalCount: activeSession.questions.length,
        topicBreakdown,
        passed: scorePercent >= activeSession.passingScore,
      };
      onCompleteAttempt(attempt);
      setFinishedAttempt(attempt);
    };

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#1A2230]">
          <div>
            <div className="text-xs font-medium text-[#D4AF37]">{activeSession.title}</div>
            <div className="text-xs text-[#8B98AC] font-mono tabular-nums mt-0.5">
              Soal {currentIndex + 1} dari {activeSession.questions.length} · {q.topic} · {TYPE_LABELS[q.type]}
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              resetLocalState();
              onClearSession();
            }}
            className="text-xs text-[#94A3B8] hover:text-[#F3F4F6]"
          >
            Keluar
          </button>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[#1B2433] overflow-hidden">
          <div
            className="h-full bg-[#D4AF37] transition-transform duration-300 origin-left"
            style={{ transform: `scaleX(${(currentIndex + 1) / activeSession.questions.length})` }}
          />
        </div>

        <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-5">
          {q.visualNote && (
            <div className="rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2 font-mono text-xs text-[#F2D675]">
              {q.visualNote}
            </div>
          )}

          <h2 className="text-base sm:text-lg font-semibold text-[#F3F4F6] leading-relaxed">{q.prompt}</h2>

          <fieldset className="space-y-2.5">
            <legend className="sr-only">Pilihan jawaban soal</legend>
            {q.options.map((opt, idx) => {
              const chosen = selectedIdx === idx;
              const rightOpt = isSubmitted && idx === q.correctIndex;
              const wrongChosen = isSubmitted && chosen && !rightOpt;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (!isSubmitted) setSelectedAnswers((prev) => ({ ...prev, [q.id]: idx }));
                  }}
                  className={`w-full min-h-[48px] text-left rounded-lg border px-4 py-3 text-sm transition-colors ${
                    rightOpt
                      ? 'border-[#22A06B] bg-[#22A06B]/15 text-[#ECFDF5]'
                      : wrongChosen
                      ? 'border-[#D14B59] bg-[#D14B59]/15 text-[#FFE4E6]'
                      : chosen
                      ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#FEF3C7]'
                      : 'border-[#243043] bg-[#141B27] text-[#CBD5E1] hover:border-[#D4AF37]/50'
                  }`}
                >
                  <span className="font-mono text-xs mr-2 opacity-75">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </fieldset>

          {!isSubmitted ? (
            <button
              type="button"
              disabled={selectedIdx === undefined}
              onClick={() => setSubmittedIds((prev) => ({ ...prev, [q.id]: true }))}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#090C11] text-sm font-semibold hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Kirim Jawaban
            </button>
          ) : (
            <div
              className={`rounded-lg border p-4 space-y-3 ${
                isCorrect ? 'border-[#22A06B]/50 bg-[#22A06B]/10' : 'border-[#D14B59]/50 bg-[#D14B59]/10'
              }`}
            >
              <div className={`text-sm font-semibold ${isCorrect ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                {isCorrect ? 'Benar!' : 'Belum tepat.'}
              </div>
              <p className="text-sm text-[#E2E8F0] leading-relaxed">{q.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  if (isLast) handleFinish();
                  else setCurrentIndex((i) => i + 1);
                }}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#090C11] hover:bg-[#E5C158]"
              >
                {isLast ? 'Lihat Hasil Evaluasi' : 'Soal Berikutnya'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Evaluasi Adaptif & Bank Soal</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">Uji Pengetahuan XAUUSD</h1>
        <p className="text-sm text-[#94A3B8] max-w-2xl">
          Mencakup pilihan ganda, benar/salah, analisis skenario, candlestick, pembacaan grafik, hitungan risiko, dan fundamental. Jawaban tidak pernah dibuka sebelum Anda mengirimkan pilihan.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs text-[#D4AF37] font-medium">10 Soal · Lintas Level</div>
            <h2 className="text-lg font-semibold text-[#F3F4F6]">Tes Diagnostik Awal</h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Petakan tingkat pemahaman Anda saat ini untuk rekomendasi urutan belajar yang sesuai.
            </p>
          </div>
          <button
            type="button"
            onClick={() => launch('diagnostic')}
            className="min-h-[42px] rounded-lg bg-[#D4AF37] text-[#090C11] text-xs font-semibold hover:bg-[#E5C158]"
          >
            Mulai Diagnostik
          </button>
        </section>

        <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs text-[#6EE7B7] font-medium">8 Soal · Adaptif</div>
            <h2 className="text-lg font-semibold text-[#F3F4F6]">Latihan Topik Lemah</h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Memprioritaskan topik dengan akurasi terendah dari riwayat kuis Anda.
            </p>
          </div>
          <button
            type="button"
            onClick={() => launch('adaptive')}
            className="min-h-[42px] rounded-lg border border-[#22A06B]/50 bg-[#22A06B]/15 text-[#6EE7B7] text-xs font-semibold hover:bg-[#22A06B]/25"
          >
            Mulai Kuis Adaptif
          </button>
        </section>

        <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs text-[#F2D675] font-medium">16 Soal · Target 80%</div>
            <h2 className="text-lg font-semibold text-[#F3F4F6]">Ujian Akhir Komprehensif</h2>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Menguji integrasi penuh Level 1 sampai 7, hitungan risiko, dan skenario lintas disiplin.
            </p>
          </div>
          <button
            type="button"
            onClick={() => launch('final')}
            className="min-h-[42px] rounded-lg border border-[#2A3447] bg-[#141B27] text-[#F3F4F6] text-xs font-semibold hover:border-[#D4AF37]/60"
          >
            Mulai Ujian Akhir
          </button>
        </section>
      </div>

      {/* Per-level Quizzes */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6] inline-flex items-center gap-2">
          <ClipboardCheck className="w-4 h-4 text-[#D4AF37]" />
          Kuis Kelulusan Per Level
        </h2>
        <div className="divide-y divide-[#1A2230]">
          {ALL_LEVELS.map((level) => {
            const unlocked = isLevelUnlocked(level.id, state.passedLevelIds);
            const passed = state.passedLevelIds.includes(level.id);
            const best = state.quizAttempts
              .filter((a) => a.kind === 'level' && a.levelId === level.id)
              .reduce((max, a) => Math.max(max, a.scorePercent), 0);

            return (
              <div key={level.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-[#F3F4F6] flex items-center gap-2">
                    {passed && <CheckCircle2 className="w-4 h-4 text-[#22A06B]" />}
                    {level.title}
                  </div>
                  <div className="text-xs text-[#8B98AC] font-mono tabular-nums mt-0.5">
                    Target lulus {level.passingScore}% {best > 0 ? `· Skor terbaik ${best}%` : ''}
                  </div>
                </div>
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => launch('level', level.id)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-semibold text-[#F2D675] hover:border-[#D4AF37]/60 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
                >
                  {passed ? 'Ulangi' : unlocked ? 'Kerjakan Kuis' : 'Terkunci'}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
