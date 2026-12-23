import { ArrowRight, CheckCircle2, Lock, Target } from 'lucide-react';
import type { AcademyState, NavRoute } from '../types';
import { ALL_LEVELS, getLessonsByLevel } from '../data/curriculum';
import { analyzeTopicMastery, isLevelUnlocked } from '../lib/calculations';

interface LearningPathViewProps {
  state: AcademyState;
  onStartDiagnostic: () => void;
  onOpenLesson: (lessonId: string) => void;
  onNavigate: (route: NavRoute) => void;
}

export function LearningPathView({ state, onStartDiagnostic, onOpenLesson, onNavigate }: LearningPathViewProps) {
  const mastery = analyzeTopicMastery(state.quizAttempts);

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#1A2230]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#D4AF37]">Alur Belajar Personal</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
            Urutan Belajar Adaptif dari Nol hingga Mahir
          </h1>
          <p className="text-sm text-[#94A3B8] leading-relaxed">
            Mulai dari tes diagnostik untuk memetakan pemahaman awal Anda. Sistem memprioritaskan pemahaman konsep dan risiko di atas sekadar hafalan istilah.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDiagnostic}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors whitespace-nowrap shrink-0"
        >
          <Target className="w-4 h-4" />
          {state.diagnosticCompleted ? 'Ulangi Tes Diagnostik' : 'Mulai Tes Diagnostik'}
        </button>
      </header>

      {/* Diagnostic summary */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Status Diagnostik</div>
          <div className="mt-2 text-lg font-semibold text-[#F3F4F6]">
            {state.diagnosticCompleted ? 'Sudah Selesai' : 'Belum Dikerjakan'}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] font-mono tabular-nums">
            {state.diagnosticScore !== null ? `Skor awal: ${state.diagnosticScore}%` : '10 soal lintas topik'}
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Fokus Rekomendasi Saat Ini</div>
          <div className="mt-2 text-lg font-semibold text-[#F2D675]">
            Level {state.recommendedStartLevel}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            Urutan tetap menghormati kelulusan prasyarat.
          </div>
        </div>

        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Topik Perlu Diperkuat</div>
          <div className="mt-2 text-lg font-semibold text-[#F3F4F6]">
            {mastery.weakTopics.length > 0 ? mastery.weakTopics[0].topic : 'Belum ada catatan'}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            {mastery.weakTopics.length > 0
              ? `Akurasi ${mastery.weakTopics[0].accuracyPercent}% · perlu ulasan ulang`
              : 'Ikuti kuis untuk pemetaan otomatis'}
          </div>
        </div>
      </section>

      {/* 8-Step Learning Philosophy */}
      <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Standar 8 Bagian di Setiap Pelajaran</h2>
        <p className="mt-1 text-xs text-[#8B98AC]">
          Dirancang agar Anda memahami cara kerja pasar secara nyata, bukan sekadar menghafal definisi.
        </p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {[
            '01. Penjelasan Konsep',
            '02. Mengapa Penting',
            '03. Cara Kerjanya',
            '04. Contoh Visual',
            '05. Kesalahan Umum',
            '06. Latihan Terpandu',
            '07. Latihan Mandiri',
            '08. Cek Pemahaman',
          ].map((label) => (
            <div key={label} className="rounded-lg border border-[#1A2230] bg-[#141B27] px-3 py-2.5 text-[#CBD5E1] font-medium">
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* 7-Level Milestone Timeline */}
      <section aria-label="Tahapan kurikulum 7 level" className="space-y-4">
        <h2 className="text-lg font-semibold text-[#F3F4F6]">Peta Jalan 7 Level</h2>
        <div className="space-y-3">
          {ALL_LEVELS.map((level) => {
            const unlocked = isLevelUnlocked(level.id, state.passedLevelIds);
            const passed = state.passedLevelIds.includes(level.id);
            const lessons = getLessonsByLevel(level.id);
            const doneCount = lessons.filter((l) => state.completedLessonIds.includes(l.id)).length;
            const firstIncomplete = lessons.find((l) => !state.completedLessonIds.includes(l.id)) ?? lessons[0];
            const isRecommended = state.recommendedStartLevel === level.id;

            return (
              <div
                key={level.id}
                className={`rounded-xl border p-5 transition-colors ${
                  passed
                    ? 'border-[#22A06B]/40 bg-[#0F141E]'
                    : unlocked
                    ? 'border-[#2A3447] bg-[#0F141E]'
                    : 'border-[#1A2230] bg-[#0C1018] opacity-80'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono text-[#D4AF37]">Level {level.id}</span>
                      <span aria-hidden="true" className="text-[#475569]">·</span>
                      <span className={passed ? 'text-[#6EE7B7]' : unlocked ? 'text-[#F2D675]' : 'text-[#64748B]'}>
                        {passed ? 'Lulus' : unlocked ? 'Terbuka' : 'Terkunci'}
                      </span>
                      {isRecommended && !passed && (
                        <>
                          <span aria-hidden="true" className="text-[#475569]">·</span>
                          <span className="text-[#6EE7B7]">Rekomendasi awal</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-[#475569]">·</span>
                      <span className="font-mono tabular-nums text-[#8B98AC]">
                        {doneCount}/{lessons.length} selesai
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#F3F4F6]">{level.title}</h3>
                    <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{level.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {passed ? (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(lessons[0].id)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-[#22A06B]/40 bg-[#22A06B]/10 px-4 py-2 text-xs font-semibold text-[#6EE7B7] hover:bg-[#22A06B]/20 transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Ulas Materi
                      </button>
                    ) : unlocked ? (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(firstIncomplete.id)}
                        className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-4 py-2 text-xs font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors"
                      >
                        {doneCount === 0 ? 'Mulai Level' : 'Lanjutkan'}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-[#243043] bg-[#111621] px-4 py-2 text-xs font-medium text-[#64748B] cursor-not-allowed"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        Lulus Level {level.id - 1}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold text-[#F3F4F6]">Ingin berlatih langsung sambil membaca?</h3>
          <p className="text-xs text-[#8B98AC] mt-1">
            Hubungkan teori di materi dengan praktik visual di Lab Grafik dan perhitungan risiko di Simulasi.
          </p>
        </div>
        <div className="flex gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('chart-lab')}
            className="min-h-[40px] px-4 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-semibold text-[#E5E7EB] hover:border-[#D4AF37]/60"
          >
            Lab Grafik
          </button>
          <button
            type="button"
            onClick={() => onNavigate('simulation')}
            className="min-h-[40px] px-4 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-semibold text-[#E5E7EB] hover:border-[#D4AF37]/60"
          >
            Simulasi
          </button>
        </div>
      </section>
    </div>
  );
}
