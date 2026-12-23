import { useMemo, useState } from 'react';
import { AlertTriangle, Calculator, PlusCircle, RotateCcw } from 'lucide-react';
import type { AcademyState, SimulatedTrade, Timeframe } from '../types';
import {
  calculateHypotheticalPnl,
  calculatePositionRisk,
  calculateSimulationStats,
  formatPrice,
  formatUsd,
} from '../lib/calculations';

interface SimulationViewProps {
  state: AcademyState;
  onAddTrade: (trade: SimulatedTrade) => void;
  onCloseTrade: (tradeId: string, exitPrice: number) => void;
  onResetBalance: () => void;
  onOpenJournalForTrade: (trade: SimulatedTrade) => void;
}

const PRESETS = [
  {
    name: 'Uptrend Retest H1 (BUY)',
    direction: 'BUY' as const,
    timeframe: 'H1' as Timeframe,
    entry: 2330,
    sl: 2320,
    tp: 2355,
    condition: 'Uptrend',
    hypothesis: 'Retest zona Role Reversal 2.330 setelah Bullish BOS menuju puncak baru.',
  },
  {
    name: 'Liquidity Sweep SSL M15 (BUY)',
    direction: 'BUY' as const,
    timeframe: 'M15' as Timeframe,
    entry: 2355,
    sl: 2343,
    tp: 2382,
    condition: 'Pembalikan pasca sweep',
    hypothesis: 'Sapuan SSL Equal Lows diikuti Bullish CHoCH dan retest FVG.',
  },
  {
    name: 'Bearish OB + FVG H4 (SELL)',
    direction: 'SELL' as const,
    timeframe: 'H4' as Timeframe,
    entry: 2408,
    sl: 2418,
    tp: 2378,
    condition: 'Downtrend',
    hypothesis: 'Penolakan di zona Bearish OB dan FVG setelah Bearish CHoCH.',
  },
];

export function SimulationView({
  state,
  onAddTrade,
  onCloseTrade,
  onResetBalance,
  onOpenJournalForTrade,
}: SimulationViewProps) {
  const [direction, setDirection] = useState<'BUY' | 'SELL'>('BUY');
  const [timeframe, setTimeframe] = useState<Timeframe>('H1');
  const [scenarioName, setScenarioName] = useState('Latihan Struktur H1');
  const [marketCondition, setMarketCondition] = useState('Uptrend');
  const [entryPrice, setEntryPrice] = useState('2350');
  const [stopLoss, setStopLoss] = useState('2340');
  const [takeProfit, setTakeProfit] = useState('2375');
  const [riskPercent, setRiskPercent] = useState(String(state.settings.defaultRiskPercent));
  const [hypothesis, setHypothesis] = useState('');
  const [formError, setFormError] = useState('');
  const [customExitPrices, setCustomExitPrices] = useState<Record<string, string>>({});

  const calc = useMemo(
    () =>
      calculatePositionRisk({
        accountBalance: state.virtualBalance,
        riskPercent: Number(riskPercent),
        entryPrice: Number(entryPrice),
        stopLoss: Number(stopLoss),
        takeProfit: Number(takeProfit),
        direction,
      }),
    [state.virtualBalance, riskPercent, entryPrice, stopLoss, takeProfit, direction]
  );

  const stats = useMemo(
    () => calculateSimulationStats(state.trades, state.settings.startingBalance),
    [state.trades, state.settings.startingBalance]
  );

  const openTrades = state.trades.filter((t) => t.status === 'OPEN');
  const closedTrades = state.trades.filter((t) => t.status === 'CLOSED');

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setDirection(preset.direction);
    setTimeframe(preset.timeframe);
    setScenarioName(preset.name);
    setMarketCondition(preset.condition);
    setEntryPrice(String(preset.entry));
    setStopLoss(String(preset.sl));
    setTakeProfit(String(preset.tp));
    setHypothesis(preset.hypothesis);
    setFormError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!calc.valid) {
      setFormError(calc.error ?? 'Parameter simulasi belum valid.');
      return;
    }
    if (!hypothesis.trim()) {
      setFormError('Tuliskan hipotesis analitis singkat sebelum mencatat simulasi.');
      return;
    }

    const trade: SimulatedTrade = {
      id: `sim-${Date.now()}`,
      createdAt: new Date().toISOString(),
      symbol: 'XAUUSD',
      direction,
      timeframe,
      scenarioName: scenarioName.trim() || 'Simulasi Mandiri',
      entryPrice: Number(entryPrice),
      stopLoss: Number(stopLoss),
      takeProfit: Number(takeProfit),
      riskPercent: Number(riskPercent),
      positionOunces: calc.positionOunces,
      status: 'OPEN',
      riskRewardPlanned: calc.riskRewardRatio,
      hypothesis: hypothesis.trim(),
      marketCondition,
    };
    onAddTrade(trade);
    setHypothesis('');
    setFormError('');
  };

  return (
    <div className="space-y-6">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Simulator Paper Trading · Hanya Edukasi</p>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">
              Simulasi Risiko & Pencatatan Posisi Virtual
            </h1>
            <p className="mt-1 text-sm text-[#94A3B8]">
              Seluruh hasil bersifat hipotetis untuk melatih perhitungan risiko (position sizing) dan rasio R:R tanpa uang asli.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetBalance}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-medium text-[#CBD5E1] hover:border-[#D4AF37]/60 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Saldo Virtual
          </button>
        </div>
      </header>

      <div className="rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/8 p-3.5 flex items-start gap-2.5 text-xs text-[#F2D675]">
        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
        <p>
          Pernyataan edukasi: Simulator ini tidak terhubung dengan broker, tidak menerima setoran uang, dan tidak mengeksekusi transaksi nyata. Hasil virtual tidak mencerminkan kinerja trading sesungguhnya.
        </p>
      </div>

      {/* Stats Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-4">
          <div className="text-xs text-[#8B98AC]">Saldo Virtual</div>
          <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#F2D675]">
            {formatUsd(state.virtualBalance)}
          </div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-4">
          <div className="text-xs text-[#8B98AC]">Total P&L Hipotetis</div>
          <div className={`mt-1.5 font-mono text-xl font-bold tabular-nums ${stats.totalPnlUsd >= 0 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            {stats.totalPnlUsd >= 0 ? '+' : ''}
            {formatUsd(stats.totalPnlUsd)}
          </div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-4">
          <div className="text-xs text-[#8B98AC]">Rata-Rata R-Multiple</div>
          <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#F3F4F6]">
            {stats.totalClosed > 0 ? `${stats.avgRMultiple}R` : '—'}
          </div>
        </div>
        <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-4">
          <div className="text-xs text-[#8B98AC]">Max Drawdown</div>
          <div className="mt-1.5 font-mono text-xl font-bold tabular-nums text-[#FDA4AF]">
            {stats.maxDrawdownPercent}%
          </div>
        </div>
      </section>

      {/* Preset Scenario Exercises */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#8B98AC] mr-1">Muat skenario latihan:</span>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => applyPreset(p)}
            className="min-h-[36px] px-3 py-1.5 rounded-lg border border-[#243043] bg-[#141B27] text-xs font-medium text-[#CBD5E1] hover:border-[#D4AF37]/60"
          >
            {p.name}
          </button>
        ))}
      </div>

      {/* Form + Live Risk Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-5">
          <h2 className="text-base font-semibold text-[#F3F4F6]">Catat Rencana Posisi Simulasi</h2>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDirection('BUY')}
              className={`min-h-[44px] rounded-lg border text-sm font-semibold transition-colors ${
                direction === 'BUY'
                  ? 'border-[#22A06B] bg-[#22A06B]/20 text-[#6EE7B7]'
                  : 'border-[#243043] bg-[#141B27] text-[#94A3B8]'
              }`}
            >
              BUY (Naik)
            </button>
            <button
              type="button"
              onClick={() => setDirection('SELL')}
              className={`min-h-[44px] rounded-lg border text-sm font-semibold transition-colors ${
                direction === 'SELL'
                  ? 'border-[#D14B59] bg-[#D14B59]/20 text-[#FDA4AF]'
                  : 'border-[#243043] bg-[#141B27] text-[#94A3B8]'
              }`}
            >
              SELL (Turun)
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#CBD5E1]">Nama Skenario</span>
              <input
                type="text"
                value={scenarioName}
                onChange={(e) => setScenarioName(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Timeframe</span>
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value as Timeframe)}
                  className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="M15">M15</option>
                  <option value="H1">H1</option>
                  <option value="H4">H4</option>
                  <option value="D1">D1</option>
                </select>
              </label>
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[#CBD5E1]">Risiko (%)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="10"
                  value={riskPercent}
                  onChange={(e) => setRiskPercent(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#CBD5E1]">Harga Entry (XAUUSD)</span>
              <input
                type="number"
                step="0.01"
                value={entryPrice}
                onChange={(e) => setEntryPrice(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#FDA4AF]">Stop Loss (Invalidasi)</span>
              <input
                type="number"
                step="0.01"
                value={stopLoss}
                onChange={(e) => setStopLoss(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#D14B59] focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#6EE7B7]">Take Profit (Target)</span>
              <input
                type="number"
                step="0.01"
                value={takeProfit}
                onChange={(e) => setTakeProfit(e.target.value)}
                className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#22A06B] focus:outline-none"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Kondisi Pasar</span>
            <select
              value={marketCondition}
              onChange={(e) => setMarketCondition(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="Uptrend">Uptrend</option>
              <option value="Downtrend">Downtrend</option>
              <option value="Sideways / Range">Sideways / Range</option>
              <option value="Pembalikan pasca sweep">Pembalikan pasca sweep</option>
              <option value="Menjelang berita ekonomi">Menjelang berita ekonomi</option>
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Hipotesis Analitis (Wajib)</span>
            <textarea
              rows={3}
              value={hypothesis}
              onChange={(e) => setHypothesis(e.target.value)}
              placeholder="Contoh: Struktur H4 bullish, harga menyapu SSL lalu menutup CHoCH di H1..."
              className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>

          {formError && <p className="text-xs text-[#FDA4AF]">{formError}</p>}

          <button
            type="submit"
            className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors"
          >
            <PlusCircle className="w-4 h-4" />
            Buka Posisi Simulasi
          </button>
        </form>

        {/* Live Calculation Summary */}
        <aside className="lg:col-span-5 rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
          <div className="flex items-center gap-2 text-base font-semibold text-[#F3F4F6]">
            <Calculator className="w-4 h-4 text-[#D4AF37]" />
            Kalkulator Risiko & Ukuran Posisi
          </div>
          {!calc.valid ? (
            <p className="rounded-lg border border-[#D14B59]/40 bg-[#D14B59]/10 p-3.5 text-xs text-[#FDA4AF]">
              {calc.error}
            </p>
          ) : (
            <dl className="divide-y divide-[#1A2230] text-sm">
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Nominal Risiko Maks (1R)</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#FDA4AF]">{formatUsd(calc.riskAmountUsd)}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Jarak Stop Loss</dt>
                <dd className="font-mono tabular-nums text-[#F3F4F6]">${calc.stopDistanceUsd.toFixed(2)}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Jarak Take Profit</dt>
                <dd className="font-mono tabular-nums text-[#F3F4F6]">${calc.rewardDistanceUsd.toFixed(2)}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Rasio Risk-to-Reward</dt>
                <dd className="font-mono tabular-nums font-bold text-[#F2D675]">1 : {calc.riskRewardRatio}</dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Ukuran Posisi Edukasi</dt>
                <dd className="font-mono tabular-nums text-[#F3F4F6]">
                  {calc.positionOunces} oz ({calc.standardLotEquivalent} lot)
                </dd>
              </div>
              <div className="py-3 flex justify-between gap-4">
                <dt className="text-[#8B98AC]">Potensi Profit Hipotetis</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#6EE7B7]">+{formatUsd(calc.potentialProfitUsd)}</dd>
              </div>
            </dl>
          )}
          <p className="text-xs text-[#8B98AC] leading-relaxed">
            Standar edukasi XAUUSD: 1 lot standar = 100 troy ounce (pergerakan $1 = $100 per 1,00 lot). Pastikan risiko selalu terkendali.
          </p>
        </aside>
      </div>

      {/* Open Positions */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Posisi Simulasi Terbuka ({openTrades.length})</h2>
        {openTrades.length === 0 ? (
          <p className="text-sm text-[#8B98AC]">Belum ada posisi simulasi terbuka. Buat satu rencana di formulir di atas.</p>
        ) : (
          <div className="space-y-3">
            {openTrades.map((t) => {
              const exitVal = customExitPrices[t.id] ?? String(t.takeProfit);
              const preview = calculateHypotheticalPnl(t.direction, t.entryPrice, Number(exitVal), t.positionOunces, t.stopLoss);
              return (
                <div key={t.id} className="rounded-xl border border-[#243043] bg-[#141B27] p-4 space-y-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-[#F3F4F6]">
                        {t.scenarioName} · <span className={t.direction === 'BUY' ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}>{t.direction}</span> · {t.timeframe}
                      </div>
                      <div className="mt-1 text-xs font-mono tabular-nums text-[#94A3B8]">
                        Entry {formatPrice(t.entryPrice)} · SL {formatPrice(t.stopLoss)} · TP {formatPrice(t.takeProfit)} · {t.positionOunces} oz · R:R 1:{t.riskRewardPlanned}
                      </div>
                      <p className="mt-1.5 text-xs text-[#CBD5E1]">{t.hypothesis}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1E2736]">
                    <button
                      type="button"
                      onClick={() => onCloseTrade(t.id, t.stopLoss)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#D14B59]/50 bg-[#D14B59]/12 text-xs font-semibold text-[#FDA4AF] hover:bg-[#D14B59]/20"
                    >
                      Tutup di SL
                    </button>
                    <button
                      type="button"
                      onClick={() => onCloseTrade(t.id, t.takeProfit)}
                      className="min-h-[38px] px-3 py-1.5 rounded-lg border border-[#22A06B]/50 bg-[#22A06B]/12 text-xs font-semibold text-[#6EE7B7] hover:bg-[#22A06B]/20"
                    >
                      Tutup di TP
                    </button>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.01"
                        aria-label={`Harga keluar kustom untuk ${t.scenarioName}`}
                        value={exitVal}
                        onChange={(e) => setCustomExitPrices((prev) => ({ ...prev, [t.id]: e.target.value }))}
                        className="w-28 min-h-[38px] rounded-lg border border-[#243043] bg-[#0B0F17] px-2.5 font-mono tabular-nums text-xs text-[#F3F4F6]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const num = Number(exitVal);
                          if (Number.isFinite(num) && num > 0) onCloseTrade(t.id, num);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-lg bg-[#D4AF37] text-xs font-semibold text-[#090C11] hover:bg-[#E5C158]"
                      >
                        Tutup ({preview.pnlUsd >= 0 ? '+' : ''}{formatUsd(preview.pnlUsd)})
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Closed Trade History */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Riwayat Simulasi Tertutup ({closedTrades.length})</h2>
        {closedTrades.length === 0 ? (
          <p className="text-sm text-[#8B98AC]">Belum ada riwayat posisi simulasi yang ditutup.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#1E2736] text-[#8B98AC]">
                  <th className="py-2.5 pr-4 font-medium">Skenario</th>
                  <th className="py-2.5 pr-4 font-medium">Arah</th>
                  <th className="py-2.5 pr-4 font-medium text-right">Entry</th>
                  <th className="py-2.5 pr-4 font-medium text-right">Exit</th>
                  <th className="py-2.5 pr-4 font-medium text-right">R-Multiple</th>
                  <th className="py-2.5 pr-4 font-medium text-right">P&L Virtual</th>
                  <th className="py-2.5 font-medium text-right">Jurnal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A2230]">
                {closedTrades.map((t) => (
                  <tr key={t.id} className="hover:bg-[#141B27]/50">
                    <td className="py-3 pr-4 text-[#F3F4F6] font-medium">{t.scenarioName}</td>
                    <td className={`py-3 pr-4 font-mono ${t.direction === 'BUY' ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                      {t.direction}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#CBD5E1]">{formatPrice(t.entryPrice)}</td>
                    <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#CBD5E1]">
                      {t.exitPrice ? formatPrice(t.exitPrice) : '—'}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono tabular-nums text-[#F2D675]">
                      {t.rMultiple !== undefined ? `${t.rMultiple}R` : '—'}
                    </td>
                    <td className={`py-3 pr-4 text-right font-mono tabular-nums font-semibold ${(t.resultPnlUsd ?? 0) >= 0 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
                      {(t.resultPnlUsd ?? 0) >= 0 ? '+' : ''}
                      {formatUsd(t.resultPnlUsd ?? 0)}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenJournalForTrade(t)}
                        className="text-[#D4AF37] hover:underline font-medium whitespace-nowrap"
                      >
                        Catat Jurnal
                      </button>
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
