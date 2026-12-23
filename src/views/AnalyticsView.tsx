import { ALL_LESSONS } from '../data/curriculum';
import {
  analyzeTopicMastery,
  calculateOverallProgress,
  calculateSimulationStats,
  formatUsd,
} from '../lib/calculations';
import type { AcademyState } from '../types';

interface AnalyticsViewProps {
  state: AcademyState;
}

export function AnalyticsView({ state }: AnalyticsViewProps) {
  const overallProgress = calculateOverallProgress(state, ALL_LESSONS.length);
  const simStats = calculateSimulationStats(state.trades, state.settings.startingBalance);
  const mastery = analyzeTopicMastery(state.quizAttempts);

  const avgQuiz =
    state.quizAttempts.length > 0
      ? Math.round(state.quizAttempts.reduce((s, a) => s + a.scorePercent, 0) / state.quizAttempts.length)
      : 0;

  const avgDiscipline =
    state.journalEntries.length > 0
      ? (state.journalEntries.reduce((s, j) => s + j.disciplineRating, 0) / state.journalEntries.length).toFixed(1)
      : '—';

  // Equity curve SVG geometry
  const curve = simStats.equityCurve;
  const svgW = 560;
  const svgH = 180;
  const padX = 42;
  const padY = 22;
  const minVal = Math.min(...curve.map((c) => c.balance), state.settings.startingBalance * 0.96);
  const maxVal = Math.max(...curve.map((c) => c.balance), state.settings.startingBalance * 1.04);
  const span = Math.max(10, maxVal - minVal);
  const points = curve
    .map((c, i) => {
      const x = curve.length === 1 ? svgW / 2 : padX + (i / (curve.length - 1)) * (svgW - padX * 2);
      const y = padY + ((maxVal - c.balance) / span) * (svgH - padY * 2);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="space-y-8">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Analitik Performa Belajar</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">Akurasi Analitis, Risiko & Konsistensi</h1>
        <p className="text-sm text-[#94A3B8] max-w-2xl">
          Evaluasi mengutamakan pemahaman konsep, kedisiplinan jurnal, dan kesadaran risiko — bukan sekadar besarnya profit simulasi.
        </p>
      </header>

      {/* Top KPI Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Materi Selesai</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F2D675]">
            {state.completedLessonIds.length}/{ALL_LESSONS.length}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] tabular-nums">{overallProgress}% progres total</div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Rata-Rata Nilai Kuis</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F3F4F6]">
            {state.quizAttempts.length > 0 ? `${avgQuiz}%` : '—'}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] tabular-nums">{state.quizAttempts.length} ujian tercatat</div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Rata-Rata Disiplin Jurnal</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#6EE7B7]">
            {avgDiscipline}{avgDiscipline !== '—' ? '/5' : ''}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] tabular-nums">{state.journalEntries.length} catatan refleksi</div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5">
          <div className="text-xs text-[#8B98AC]">Streak Belajar</div>
          <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F3F4F6]">
            {state.streakDays} hari
          </div>
          <div className="mt-1 text-xs text-[#94A3B8] tabular-nums">
            {state.completedChartExercises.length} latihan grafik selesai
          </div>
        </div>
      </section>

      {/* Equity Curve + Sim Metrics */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-base font-semibold text-[#F3F4F6]">Kurva Saldo Simulasi (Hipotetis)</h2>
            <span className="text-xs font-mono tabular-nums text-[#8B98AC]">{simStats.totalClosed} trade tertutup</span>
          </div>

          <div className="overflow-x-auto">
            <svg viewBox={`0 0 ${svgW} ${svgH}`} className="w-full h-auto min-w-[320px]" role="img" aria-label="Grafik kurva saldo virtual simulasi">
              <rect width={svgW} height={svgH} rx="8" fill="#0B0F17" />
              <line x1={padX} y1={padY} x2={svgW - padX} y2={padY} stroke="#1E2736" strokeDasharray="3 3" />
              <line x1={padX} y1={svgH / 2} x2={svgW - padX} y2={svgH / 2} stroke="#1E2736" strokeDasharray="3 3" />
              <line x1={padX} y1={svgH - padY} x2={svgW - padX} y2={svgH - padY} stroke="#1E2736" strokeDasharray="3 3" />
              <text x={8} y={padY + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">{Math.round(maxVal)}</text>
              <text x={8} y={svgH - padY + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono">{Math.round(minVal)}</text>
              {curve.length > 1 ? (
                <polyline
                  points={points}
                  fill="none"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <text x={svgW / 2} y={svgH / 2} textAnchor="middle" fill="#8B98AC" fontSize="12" fontFamily="DM Sans">
                  Tutup minimal 1 simulasi untuk membentuk kurva historis
                </text>
              )}
              {curve.map((c, i) => {
                const x = curve.length === 1 ? svgW / 2 : padX + (i / (curve.length - 1)) * (svgW - padX * 2);
                const y = padY + ((maxVal - c.balance) / span) * (svgH - padY * 2);
                return <circle key={i} cx={x} cy={y} r="3.5" fill="#D4AF37" />;
              })}
            </svg>
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-3">
          <h2 className="text-base font-semibold text-[#F3F4F6]">Statistik Kualitas Simulasi</h2>
          <dl className="divide-y divide-[#1A2230] text-sm">
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Win Rate</dt>
              <dd className="font-mono tabular-nums text-[#F3F4F6]">{simStats.winRatePercent}%</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Expectancy per Trade</dt>
              <dd className={`font-mono tabular-nums font-semibold ${simStats.expectancyUsd >= 0 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                {simStats.expectancyUsd >= 0 ? '+' : ''}
                {formatUsd(simStats.expectancyUsd)}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Max Drawdown</dt>
              <dd className="font-mono tabular-nums text-[#FDA4AF]">{simStats.maxDrawdownPercent}%</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Rata-Rata Win</dt>
              <dd className="font-mono tabular-nums text-[#6EE7B7]">{formatUsd(simStats.avgWinUsd)}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Rata-Rata Loss</dt>
              <dd className="font-mono tabular-nums text-[#FDA4AF]">{formatUsd(simStats.avgLossUsd)}</dd>
            </div>
            <div className="py-2.5 flex justify-between">
              <dt className="text-[#8B98AC]">Rata-Rata R-Multiple</dt>
              <dd className="font-mono tabular-nums text-[#F2D675]">{simStats.avgRMultiple}R</dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Topic Mastery Breakdown */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#6EE7B7]">Topik Kuat (≥ 80%)</h2>
          {mastery.strongTopics.length === 0 ? (
            <p className="text-xs text-[#8B98AC]">Selesaikan kuis atau tes diagnostik untuk memetakan kekuatan Anda.</p>
          ) : (
            <div className="space-y-3">
              {mastery.strongTopics.map((t) => (
                <div key={t.topic} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#E2E8F0]">{t.topic}</span>
                    <span className="font-mono tabular-nums text-[#6EE7B7]">{t.accuracyPercent}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1B2433] overflow-hidden">
                    <div
                      className="h-full bg-[#22A06B]"
                      style={{ width: `${Math.min(100, t.accuracyPercent)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
          <h2 className="text-base font-semibold text-[#FDA4AF]">Topik Perlu Diperkuat (&lt; 70%)</h2>
          {mastery.weakTopics.length === 0 ? (
            <p className="text-xs text-[#8B98AC]">Belum ada topik lemah yang terdeteksi dari riwayat ujian Anda.</p>
          ) : (
            <div className="space-y-3">
              {mastery.weakTopics.map((t) => (
                <div key={t.topic} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-[#E2E8F0]">{t.topic}</span>
                    <span className="font-mono tabular-nums text-[#FDA4AF]">{t.accuracyPercent}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1B2433] overflow-hidden">
                    <div
                      className="h-full bg-[#D14B59]"
                      style={{ width: `${Math.min(100, Math.max(4, t.accuracyPercent))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Quiz History */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Riwayat Ujian & Kuis ({state.quizAttempts.length})</h2>
        {state.quizAttempts.length === 0 ? (
          <p className="text-sm text-[#8B98AC]">Belum ada riwayat ujian.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#1E2736] text-[#8B98AC]">
                  <th className="py-2 pr-4 font-medium">Tanggal</th>
                  <th className="py-2 pr-4 font-medium">Jenis</th>
                  <th className="py-2 pr-4 font-medium text-right">Benar/Total</th>
                  <th className="py-2 pr-4 font-medium text-right">Skor</th>
                  <th className="py-2 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A2230]">
                {[...state.quizAttempts].reverse().map((q) => (
                  <tr key={q.id}>
                    <td className="py-2.5 pr-4 font-mono tabular-nums text-[#CBD5E1]">{q.timestamp.slice(0, 10)}</td>
                    <td className="py-2.5 pr-4 text-[#F3F4F6]">
                      {q.kind === 'diagnostic'
                        ? 'Diagnostik'
                        : q.kind === 'adaptive'
                        ? 'Adaptif'
                        : q.kind === 'final'
                        ? 'Ujian Akhir'
                        : `Level ${q.levelId ?? ''}`}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-[#CBD5E1]">
                      {q.correctCount}/{q.totalCount}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-[#F2D675]">{q.scorePercent}%</td>
                    <td className={`py-2.5 text-right font-medium ${q.passed ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                      {q.passed ? 'Lulus' : 'Ulangi'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
