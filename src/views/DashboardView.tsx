import { ArrowRight, BookOpen, CandlestickChart, ClipboardCheck, FileText, ShieldCheck, TrendingUp } from 'lucide-react';
import type { AcademyState, NavRoute } from '../types';
import { ALL_LESSONS, ALL_LEVELS, getLessonsByLevel } from '../data/curriculum';
import {
  analyzeTopicMastery,
  calculateOverallProgress,
  calculateSimulationStats,
  formatUsd,
  isLevelUnlocked,
} from '../lib/calculations';

interface DashboardViewProps {
  state: AcademyState;
  onNavigate: (route: NavRoute) => void;
  onOpenLesson: (lessonId: string) => void;
  onStartQuiz: (kind: 'diagnostic' | 'adaptive' | 'level' | 'final', levelId?: number) => void;
}

const HERO_IMG = `${import.meta.env.BASE_URL}src/assets/images/hero_gold_terminal_1798010288459.jpg`;

export function DashboardView({ state, onNavigate, onOpenLesson, onStartQuiz }: DashboardViewProps) {
  const overallProgress = calculateOverallProgress(state, ALL_LESSONS.length);
  const simStats = calculateSimulationStats(state.trades, state.settings.startingBalance);
  const mastery = analyzeTopicMastery(state.quizAttempts);

  const nextLesson =
    ALL_LESSONS.find(
      (l) => !state.completedLessonIds.includes(l.id) && isLevelUnlocked(l.levelId, state.passedLevelIds)
    ) ?? ALL_LESSONS[0];

  const avgQuizScore =
    state.quizAttempts.length > 0
      ? Math.round(state.quizAttempts.reduce((acc, q) => acc + q.scorePercent, 0) / state.quizAttempts.length)
      : null;

  return (
    <div className="space-y-8">
      {/* Hero Split — single dominant focal anchor */}
      <section className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-[#1E2736] bg-[#0F141E] overflow-hidden items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#D4AF37]">
              Akademi Analitik XAUUSD · {state.settings.studentName}
            </p>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#F3F4F6] leading-[1.15] max-w-xl">
              Bangun Kemampuan Analisis Emas dari Nol hingga Mandiri
            </h1>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl leading-relaxed">
              Kuasai struktur pasar XAUUSD, likuiditas, makro ekonomi AS, manajemen risiko matematis, dan disiplin jurnal melalui latihan simulasi yang terukur.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenLesson(nextLesson.id)}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors whitespace-nowrap"
            >
              {state.completedLessonIds.length === 0 ? 'Mulai Level 1' : 'Lanjutkan Pelajaran'}
              <ArrowRight className="w-4 h-4" />
            </button>

            {!state.diagnosticCompleted ? (
              <button
                type="button"
                onClick={() => onStartQuiz('diagnostic')}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] px-4 py-2.5 text-sm font-medium text-[#E5E7EB] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap"
              >
                Ikuti Tes Diagnostik
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('chart-lab')}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] px-4 py-2.5 text-sm font-medium text-[#E5E7EB] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap"
              >
                Buka Lab Grafik
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[200px] lg:min-h-full bg-gradient-to-br from-[#141B27] via-[#0B0F17] to-[#1D180C]">
          <img
            src={HERO_IMG}
            alt="Batangan emas matte di atas batu tulis gelap"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090C11]/90 via-[#090C11]/35 to-transparent lg:bg-gradient-to-r lg:from-[#0F141E] lg:via-[#0F141E]/25 lg:to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 flex items-center justify-between gap-4 text-xs text-[#E2E8F0]">
            <span>Kurikulum 7 Level</span>
            <span className="font-mono tabular-nums text-[#F2D675]">{state.completedLessonIds.length} / {ALL_LESSONS.length} Materi</span>
          </div>
        </div>
      </section>

      {/* 4-Column Key Metrics Strip */}
      <section aria-label="Ringkasan progres belajar" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Progres Akademi</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F2D675]">{overallProgress}%</div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            {state.passedLevelIds.length} dari 7 level lulus
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Rata-Rata Kuis</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F3F4F6]">
            {avgQuizScore !== null ? `${avgQuizScore}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] tabular-nums">
            {state.quizAttempts.length} percobaan tercatat
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Saldo Virtual (Simulasi)</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F3F4F6]">
            {formatUsd(state.virtualBalance)}
          </div>
          <div className={`mt-1 text-xs font-mono tabular-nums ${simStats.totalPnlUsd >= 0 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            {simStats.totalClosed} simulasi selesai
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Konsistensi Jurnal</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F3F4F6]">
            {state.journalEntries.length}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            Streak {state.streakDays} hari aktif
          </div>
        </div>
      </section>

      {/* Two-Column Action & Curriculum Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Curriculum Levels List */}
        <section className="lg:col-span-7 rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
          <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#1A2230]">
            <div>
              <h2 className="text-lg font-semibold text-[#F3F4F6]">Peta Kurikulum XAUUSD</h2>
              <p className="mt-1 text-xs text-[#8B98AC]">
                Level lanjutan terbuka setelah Anda lulus kuis prasyarat.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="text-xs font-semibold text-[#D4AF37] hover:text-[#E5C158] whitespace-nowrap shrink-0"
            >
              Lihat Semua
            </button>
          </div>

          <div className="divide-y divide-[#1A2230]">
            {ALL_LEVELS.map((level) => {
              const unlocked = isLevelUnlocked(level.id, state.passedLevelIds);
              const passed = state.passedLevelIds.includes(level.id);
              const levelLessons = getLessonsByLevel(level.id);
              const doneCount = levelLessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
              return (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-[#141B27]/60 px-2 -mx-2 rounded-lg transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#F3F4F6] truncate">{level.title}</div>
                    <div className="mt-0.5 text-xs text-[#8B98AC] flex items-center gap-2 flex-wrap">
                      <span>{level.subtitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{doneCount}/{levelLessons.length} materi</span>
                    </div>
                  </div>
                  <div className="text-xs font-medium whitespace-nowrap shrink-0">
                    {passed ? (
                      <span className="text-[#6EE7B7]">Lulus</span>
                    ) : unlocked ? (
                      <span className="text-[#F2D675]">Aktif</span>
                    ) : (
                      <span className="text-[#64748B]">Terkunci</span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quick Practice & Focus Panel */}
        <aside className="lg:col-span-5 space-y-6">
          <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
            <h2 className="text-lg font-semibold text-[#F3F4F6]">Langkah Berikutnya</h2>
            <p className="mt-1 text-xs text-[#8B98AC]">
              Materi aktif: {nextLesson.title} ({nextLesson.durationMin} menit)
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { route: 'chart-lab' as NavRoute, label: 'Lab Grafik', desc: 'Latihan struktur & S&R', icon: CandlestickChart },
                { route: 'simulation' as NavRoute, label: 'Simulator', desc: 'Hitung risiko & R:R', icon: TrendingUp },
                { route: 'journal' as NavRoute, label: 'Jurnal', desc: 'Tulis refleksi jujur', icon: FileText },
                { route: 'quiz' as NavRoute, label: 'Uji Kuis', desc: 'Evaluasi pemahaman', icon: ClipboardCheck },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.route}
                    type="button"
                    onClick={() => onNavigate(action.route)}
                    className="min-h-[68px] p-3.5 rounded-xl border border-[#1E2736] bg-[#141B27] hover:border-[#D4AF37]/50 text-left transition-colors flex items-start gap-3"
                  >
                    <Icon className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold text-[#F3F4F6]">{action.label}</div>
                      <div className="text-xs text-[#8B98AC] mt-0.5">{action.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F3F4F6]">
              <ShieldCheck className="w-4 h-4 text-[#22A06B]" />
              Fokus Penguatan Topik
            </div>
            {mastery.weakTopics.length > 0 ? (
              <div className="space-y-2.5">
                {mastery.weakTopics.slice(0, 3).map((t) => (
                  <div key={t.topic} className="flex items-center justify-between text-xs border-b border-[#1A2230] pb-2 last:border-0 last:pb-0">
                    <span className="text-[#CBD5E1]">{t.topic}</span>
                    <span className="font-mono tabular-nums text-[#FDA4AF]">{t.accuracyPercent}% akurasi</span>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => onStartQuiz('adaptive')}
                  className="mt-2 w-full min-h-[40px] rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-xs font-semibold text-[#F2D675] hover:bg-[#D4AF37]/20 transition-colors"
                >
                  Latihan Adaptif Topik Lemah
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  Belum ada catatan topik lemah. Ikuti Tes Diagnostik atau selesaikan kuis Level 1 agar sistem merekomendasikan urutan belajar paling efektif untuk Anda.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('learning-path')}
                  className="w-full min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-medium text-[#E5E7EB] hover:border-[#D4AF37]/50 transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Buka Alur Belajar
                </button>
              </div>
            )}
          </section>
        </aside>
      </div>
    </div>
  );
}
