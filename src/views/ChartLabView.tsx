import { useMemo, useState } from 'react';
import { CheckCircle2, Eye, Lightbulb, PencilLine, Trash2 } from 'lucide-react';
import type { AcademyState, Candle, DrawnLine, Timeframe } from '../types';
import { CHART_SCENARIOS, scaleCandlesForTimeframe } from '../data/chartScenarios';
import { XAUUSDChartCanvas } from '../components/XAUUSDChartCanvas';
import { formatPrice } from '../lib/calculations';

interface ChartLabViewProps {
  state: AcademyState;
  onAddDrawnLine: (line: DrawnLine) => void;
  onClearDrawnLines: (scenarioId: string) => void;
  onCompleteChartExercise: (scenarioId: string) => void;
}

const CHART_BANNER_IMG = `${import.meta.env.BASE_URL}src/assets/images/banner_chart_lab_1798010287523.jpg`;
const TIMEFRAMES: Timeframe[] = ['M15', 'H1', 'H4', 'D1'];

export function ChartLabView({
  state,
  onAddDrawnLine,
  onClearDrawnLines,
  onCompleteChartExercise,
}: ChartLabViewProps) {
  const [scenarioId, setScenarioId] = useState(CHART_SCENARIOS[0].id);
  const scenario = CHART_SCENARIOS.find((s) => s.id === scenarioId) ?? CHART_SCENARIOS[0];

  const [timeframe, setTimeframe] = useState<Timeframe>(scenario.timeframe);
  const [showSR, setShowSR] = useState(true);
  const [showOB, setShowOB] = useState(false);
  const [showFVG, setShowFVG] = useState(false);
  const [showLiquidity, setShowLiquidity] = useState(false);
  const [showStructure, setShowStructure] = useState(true);
  const [drawMode, setDrawMode] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hoveredCandle, setHoveredCandle] = useState<Candle | null>(null);
  const [drawFeedback, setDrawFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [optionSubmitted, setOptionSubmitted] = useState(false);

  const displayedCandles = useMemo(
    () => scaleCandlesForTimeframe(scenario.candles, timeframe, scenario.timeframe),
    [scenario, timeframe]
  );

  const scenarioLines = state.drawnLines.filter((l) => l.scenarioId === scenario.id);
  const isCompleted = state.completedChartExercises.includes(scenario.id);
  const lastCandle = hoveredCandle ?? displayedCandles[displayedCandles.length - 1];

  const handleChangeScenario = (newId: string) => {
    const next = CHART_SCENARIOS.find((s) => s.id === newId) ?? CHART_SCENARIOS[0];
    setScenarioId(next.id);
    setTimeframe(next.timeframe);
    setDrawFeedback(null);
    setSelectedOptionId(null);
    setOptionSubmitted(false);
    setShowHint(false);
    setDrawMode(false);
  };

  const handleAddLine = (price: number) => {
    const line: DrawnLine = {
      id: `line-${Date.now()}`,
      scenarioId: scenario.id,
      price,
      label: `Garis S&R #${scenarioLines.length + 1}`,
      color: '#D4AF37',
    };
    onAddDrawnLine(line);
    if (timeframe === scenario.timeframe) {
      if (price >= scenario.targetPriceMin && price <= scenario.targetPriceMax) {
        setDrawFeedback({ ok: true, text: scenario.targetExplanation });
        onCompleteChartExercise(scenario.id);
      } else {
        setDrawFeedback({
          ok: false,
          text: `Garis ditempatkan di ${formatPrice(price)}. Belum berada di zona target utama (${scenario.exerciseHint})`,
        });
      }
    } else {
      setDrawFeedback({
        ok: true,
        text: `Garis S&R tersimpan di ${formatPrice(price)} (${timeframe}). Gunakan timeframe asli skenario (${scenario.timeframe}) untuk evaluasi latihan otomatis.`,
      });
    }
  };

  const handleCheckOption = () => {
    if (!selectedOptionId) return;
    setOptionSubmitted(true);
    const chosen = scenario.options.find((o) => o.id === selectedOptionId);
    if (chosen?.isCorrect) {
      onCompleteChartExercise(scenario.id);
    }
  };

  const chosenOption = scenario.options.find((o) => o.id === selectedOptionId);

  return (
    <div className="space-y-6">
      {/* Compact Editorial Banner */}
      <section className="relative rounded-2xl border border-[#1E2736] overflow-hidden bg-[#0F141E]">
        <img
          src={CHART_BANNER_IMG}
          alt="Meja analisis teknikal dengan jangka kuningan dan penggaris di atas kertas grafik gelap"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          referrerPolicy="no-referrer"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="relative bg-gradient-to-r from-[#090C11]/95 via-[#0F141E]/85 to-[#0F141E]/60 p-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-medium text-[#D4AF37]">
              Lab Grafik XAUUSD · Label Data: {scenario.dataLabel}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Laboratorium Membaca Grafik & Struktur
            </h1>
            <p className="text-xs sm:text-sm text-[#CBD5E1]">
              Seluruh grafik di bawah menggunakan data {scenario.dataLabel.toLowerCase()} edukasi — bukan kuotasi live pasar nyata.
            </p>
          </div>
          <div className="text-xs font-mono tabular-nums text-[#E2E8F0] shrink-0">
            {state.completedChartExercises.length} / {CHART_SCENARIOS.length} latihan selesai
          </div>
        </div>
      </section>

      {/* Scenario Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {CHART_SCENARIOS.map((s) => {
          const active = s.id === scenario.id;
          const done = state.completedChartExercises.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => handleChangeScenario(s.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors inline-flex items-center justify-center gap-1.5 text-center ${
                active
                  ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#F2D675]'
                  : 'border-[#1E2736] bg-[#0F141E] text-[#94A3B8] hover:text-[#F3F4F6]'
              }`}
            >
              {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#22A06B] shrink-0" />}
              <span className="line-clamp-1">{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Main Two-Zone Chart Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chart Stage */}
        <section className="lg:col-span-8 rounded-2xl border border-[#1E2736] bg-[#0F141E] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-[#F3F4F6] flex items-center gap-2">
                <span>{scenario.title}</span>
                {isCompleted && <span className="text-xs text-[#6EE7B7] font-normal">· Selesai</span>}
              </div>
              <div className="text-xs text-[#8B98AC]">{scenario.session} · Skala {scenario.dataLabel}</div>
            </div>

            {/* Timeframe Switcher */}
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#090C11] border border-[#1E2736]">
              {TIMEFRAMES.map((tf) => (
                <button
                  key={tf}
                  type="button"
                  onClick={() => setTimeframe(tf)}
                  className={`min-h-[34px] px-3 rounded-md text-xs font-mono font-semibold transition-colors ${
                    timeframe === tf ? 'bg-[#D4AF37] text-[#090C11]' : 'text-[#94A3B8] hover:text-[#F3F4F6]'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* OHLC Readout Bar */}
          {lastCandle && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono tabular-nums text-[#94A3B8] border-y border-[#1A2230] py-2">
              <span className="text-[#E2E8F0]">{lastCandle.timeLabel}</span>
              <span>O <strong className="text-[#F3F4F6]">{formatPrice(lastCandle.open)}</strong></span>
              <span>H <strong className="text-[#6EE7B7]">{formatPrice(lastCandle.high)}</strong></span>
              <span>L <strong className="text-[#FDA4AF]">{formatPrice(lastCandle.low)}</strong></span>
              <span>C <strong className="text-[#F3F4F6]">{formatPrice(lastCandle.close)}</strong></span>
            </div>
          )}

          {/* Toolbar Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawMode((v) => !v)}
              aria-pressed={drawMode}
              className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-lg border text-xs font-semibold transition-colors ${
                drawMode
                  ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090C11]'
                  : 'border-[#2A3447] bg-[#141B27] text-[#E5E7EB] hover:border-[#D4AF37]/60'
              }`}
            >
              <PencilLine className="w-3.5 h-3.5" />
              {drawMode ? 'Mode Gambar Aktif (Klik Grafik)' : 'Gambar S&R'}
            </button>

            {scenarioLines.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClearDrawnLines(scenario.id);
                  setDrawFeedback(null);
                }}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs text-[#FDA4AF] hover:border-[#D14B59]/60"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Hapus Garis ({scenarioLines.length})
              </button>
            )}

            <div className="h-5 w-px bg-[#1E2736] hidden sm:block mx-1" />

            {[
              { label: 'S&R', active: showSR, toggle: () => setShowSR((v) => !v) },
              { label: 'Struktur', active: showStructure, toggle: () => setShowStructure((v) => !v) },
              { label: 'Order Block', active: showOB, toggle: () => setShowOB((v) => !v) },
              { label: 'FVG', active: showFVG, toggle: () => setShowFVG((v) => !v) },
              { label: 'Likuiditas', active: showLiquidity, toggle: () => setShowLiquidity((v) => !v) },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.toggle}
                aria-pressed={item.active}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-2.5 rounded-lg border text-xs font-medium transition-colors ${
                  item.active
                    ? 'border-[#22A06B]/60 bg-[#22A06B]/15 text-[#6EE7B7]'
                    : 'border-[#1E2736] bg-[#141B27] text-[#8B98AC] hover:text-[#CBD5E1]'
                }`}
              >
                <Eye className="w-3 h-3" />
                {item.label}
              </button>
            ))}
          </div>

          <XAUUSDChartCanvas
            candles={displayedCandles}
            zones={scenario.zones}
            structureMarkers={scenario.structureMarkers}
            drawnLines={scenarioLines}
            showSR={showSR}
            showOB={showOB}
            showFVG={showFVG}
            showLiquidity={showLiquidity}
            showStructure={showStructure}
            drawMode={drawMode}
            dataLabel={scenario.dataLabel}
            onAddLine={handleAddLine}
            onHoverCandle={setHoveredCandle}
          />

          {drawFeedback && (
            <div
              className={`rounded-lg border p-3.5 text-xs leading-relaxed ${
                drawFeedback.ok
                  ? 'border-[#22A06B]/50 bg-[#22A06B]/10 text-[#A7F3D0]'
                  : 'border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#FDE68A]'
              }`}
            >
              {drawFeedback.text}
            </div>
          )}

          {/* Annotations legend */}
          <div className="space-y-2 pt-2 border-t border-[#1A2230]">
            <h3 className="text-xs font-semibold text-[#CBD5E1]">Catatan Zona & Struktur pada Skenario Ini</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {scenario.zones.map((z) => (
                <div key={z.id} className="rounded-lg border border-[#1A2230] bg-[#141B27] p-3 text-xs">
                  <div className="font-mono font-semibold text-[#F2D675]">
                    {z.label} ({formatPrice(z.bottomPrice)}–{formatPrice(z.topPrice)})
                  </div>
                  <p className="mt-1 text-[#94A3B8] leading-relaxed">{z.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Interactive Exercise Deck */}
        <aside className="lg:col-span-4 space-y-5">
          <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-5 space-y-4">
            <div>
              <h2 className="text-base font-semibold text-[#F3F4F6]">Latihan Praktik Skenario</h2>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">{scenario.summary}</p>
            </div>

            <div className="pt-3 border-t border-[#1A2230] space-y-2.5">
              <div className="text-xs font-semibold text-[#D4AF37]">Tugas Gambar Zona</div>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{scenario.exercisePrompt}</p>
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-[#F2D675]"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                {showHint ? 'Sembunyikan Petunjuk' : 'Tampilkan Petunjuk'}
              </button>
              {showHint && (
                <p className="rounded-lg border border-[#1E2736] bg-[#141B27] p-3 text-xs text-[#CBD5E1]">
                  {scenario.exerciseHint}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-[#1A2230] space-y-3">
              <div className="text-xs font-semibold text-[#F3F4F6]">Uji Interpretasi Grafik</div>
              <div className="space-y-2">
                {scenario.options.map((opt) => {
                  const selected = selectedOptionId === opt.id;
                  const showCorrect = optionSubmitted && opt.isCorrect;
                  const showWrong = optionSubmitted && selected && !opt.isCorrect;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        if (!optionSubmitted) setSelectedOptionId(opt.id);
                      }}
                      className={`w-full min-h-[44px] text-left rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                        showCorrect
                          ? 'border-[#22A06B] bg-[#22A06B]/15 text-[#ECFDF5]'
                          : showWrong
                          ? 'border-[#D14B59] bg-[#D14B59]/15 text-[#FFE4E6]'
                          : selected
                          ? 'border-[#D4AF37] bg-[#D4AF37]/15 text-[#FEF3C7]'
                          : 'border-[#243043] bg-[#141B27] text-[#CBD5E1] hover:border-[#D4AF37]/50'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {!optionSubmitted ? (
                <button
                  type="button"
                  disabled={!selectedOptionId}
                  onClick={handleCheckOption}
                  className="w-full min-h-[42px] rounded-lg bg-[#D4AF37] text-[#090C11] text-xs font-semibold hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Evaluasi Analisis
                </button>
              ) : (
                <div className="space-y-2">
                  <p className={`text-xs leading-relaxed ${chosenOption?.isCorrect ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                    {chosenOption?.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOptionSubmitted(false);
                      setSelectedOptionId(null);
                    }}
                    className="text-xs font-semibold text-[#D4AF37] hover:underline"
                  >
                    Ulangi Pilihan
                  </button>
                </div>
              )}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
