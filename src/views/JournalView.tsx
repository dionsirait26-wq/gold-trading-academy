import { useEffect, useState } from 'react';
import { BookMarked, Plus, Search, Trash2 } from 'lucide-react';
import type { AcademyState, JournalEntry, SimulatedTrade, Timeframe } from '../types';

interface JournalViewProps {
  state: AcademyState;
  prefillTrade: SimulatedTrade | null;
  onClearPrefill: () => void;
  onSaveEntry: (entry: JournalEntry) => void;
  onDeleteEntry: (id: string) => void;
}

export function JournalView({
  state,
  prefillTrade,
  onClearPrefill,
  onSaveEntry,
  onDeleteEntry,
}: JournalViewProps) {
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [marketCondition, setMarketCondition] = useState('Uptrend');
  const [timeframe, setTimeframe] = useState<Timeframe>('H1');
  const [hypothesis, setHypothesis] = useState('');
  const [marketStructure, setMarketStructure] = useState('');
  const [decisionReason, setDecisionReason] = useState('');
  const [riskAssessment, setRiskAssessment] = useState('');
  const [expectedScenario, setExpectedScenario] = useState('');
  const [outcome, setOutcome] = useState('');
  const [mistakes, setMistakes] = useState('');
  const [lessonsLearned, setLessonsLearned] = useState('');
  const [reflectionUnderstood, setReflectionUnderstood] = useState('');
  const [reflectionWrongAssumption, setReflectionWrongAssumption] = useState('');
  const [reflectionNextInvestigation, setReflectionNextInvestigation] = useState('');
  const [disciplineRating, setDisciplineRating] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!prefillTrade) return;
    setDate(new Date().toISOString().slice(0, 10));
    setMarketCondition(prefillTrade.marketCondition);
    setTimeframe(prefillTrade.timeframe);
    setHypothesis(prefillTrade.hypothesis);
    setRiskAssessment(`Risiko ${prefillTrade.riskPercent}% (${prefillTrade.positionOunces} oz), R:R rencana 1:${prefillTrade.riskRewardPlanned}`);
    setOutcome(
      prefillTrade.status === 'CLOSED'
        ? `Ditutup di ${prefillTrade.exitPrice ?? '-'} (${prefillTrade.rMultiple ?? 0}R, P&L virtual $${prefillTrade.resultPnlUsd ?? 0})`
        : 'Posisi masih terbuka'
    );
    onClearPrefill();
  }, [prefillTrade, onClearPrefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hypothesis.trim() || !decisionReason.trim()) {
      setError('Kolom Hipotesis Analitis dan Alasan Keputusan wajib diisi.');
      return;
    }

    const entry: JournalEntry = {
      id: `jrn-${Date.now()}`,
      date,
      marketCondition,
      timeframe,
      hypothesis: hypothesis.trim(),
      marketStructure: marketStructure.trim(),
      decisionReason: decisionReason.trim(),
      riskAssessment: riskAssessment.trim(),
      expectedScenario: expectedScenario.trim(),
      outcome: outcome.trim(),
      mistakes: mistakes.trim(),
      lessonsLearned: lessonsLearned.trim(),
      reflectionUnderstood: reflectionUnderstood.trim(),
      reflectionWrongAssumption: reflectionWrongAssumption.trim(),
      reflectionNextInvestigation: reflectionNextInvestigation.trim(),
      disciplineRating,
    };

    onSaveEntry(entry);
    setHypothesis('');
    setMarketStructure('');
    setDecisionReason('');
    setRiskAssessment('');
    setExpectedScenario('');
    setOutcome('');
    setMistakes('');
    setLessonsLearned('');
    setReflectionUnderstood('');
    setReflectionWrongAssumption('');
    setReflectionNextInvestigation('');
    setError('');
    setSavedMsg('Catatan jurnal berhasil disimpan secara lokal.');
    window.setTimeout(() => setSavedMsg(''), 4000);
  };

  const filteredEntries = state.journalEntries.filter((entry) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return [
      entry.hypothesis,
      entry.marketCondition,
      entry.timeframe,
      entry.lessonsLearned,
      entry.reflectionUnderstood,
      entry.date,
    ]
      .join(' ')
      .toLowerCase()
      .includes(q);
  });

  return (
    <div className="space-y-8">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Jurnal Trading Analitis</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">Dokumentasi Proses & Refleksi Diri</h1>
        <p className="text-sm text-[#94A3B8] max-w-2xl">
          Catat setiap simulasi beserta asumsi dan refleksinya. Tersimpan otomatis di perangkat Anda dan dapat diakses penuh saat offline.
        </p>
      </header>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-[#F3F4F6] inline-flex items-center gap-2">
            <BookMarked className="w-4 h-4 text-[#D4AF37]" />
            Tambah Entri Jurnal Baru
          </h2>
          {savedMsg && <span className="text-xs text-[#6EE7B7] font-medium">{savedMsg}</span>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Tanggal</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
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
              <option value="Volatilitas Berita">Volatilitas Berita</option>
            </select>
          </label>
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Hipotesis Analitis (Wajib)</span>
            <textarea
              rows={2}
              value={hypothesis}
              onChange={(e) => setHypothesis(e.target.value)}
              placeholder="Apa dugaan utama Anda dan mengapa?"
              className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Struktur Pasar yang Diamati</span>
            <textarea
              rows={2}
              value={marketStructure}
              onChange={(e) => setMarketStructure(e.target.value)}
              placeholder="Contoh: HH/HL terjaga di H4, sweep SSL di H1..."
              className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Alasan Keputusan Hipotetis (Wajib)</span>
            <textarea
              rows={2}
              value={decisionReason}
              onChange={(e) => setDecisionReason(e.target.value)}
              placeholder="Bukti objektif apa yang mendukung keputusan?"
              className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Penilaian Risiko</span>
            <textarea
              rows={2}
              value={riskAssessment}
              onChange={(e) => setRiskAssessment(e.target.value)}
              placeholder="Batas risiko %, jarak SL, rasio R:R..."
              className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 py-2.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Skenario yang Diharapkan</span>
            <input
              type="text"
              value={expectedScenario}
              onChange={(e) => setExpectedScenario(e.target.value)}
              placeholder="Contoh: Retest zona 2.330 lalu lanjut menuju 2.355"
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Hasil Aktual Simulasi</span>
            <input
              type="text"
              value={outcome}
              onChange={(e) => setOutcome(e.target.value)}
              placeholder="Contoh: Mencapai TP (+2,5R) / Kena SL (-1R)"
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Kesalahan yang Terjadi</span>
            <input
              type="text"
              value={mistakes}
              onChange={(e) => setMistakes(e.target.value)}
              placeholder="Contoh: Terlalu cepat masuk sebelum candle close"
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Pelajaran yang Dipetik</span>
            <input
              type="text"
              value={lessonsLearned}
              onChange={(e) => setLessonsLearned(e.target.value)}
              placeholder="Aturan praktis yang akan dijaga lain kali"
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
        </div>

        {/* Dedicated Reflection Section */}
        <div className="pt-4 border-t border-[#1A2230] space-y-4">
          <h3 className="text-sm font-semibold text-[#F2D675]">Bagian Refleksi Mendalam</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#CBD5E1]">Apa yang sudah saya pahami?</span>
              <textarea
                rows={3}
                value={reflectionUnderstood}
                onChange={(e) => setReflectionUnderstood(e.target.value)}
                className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3 py-2 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#CBD5E1]">Asumsi apa yang ternyata keliru?</span>
              <textarea
                rows={3}
                value={reflectionWrongAssumption}
                onChange={(e) => setReflectionWrongAssumption(e.target.value)}
                className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3 py-2 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#CBD5E1]">Apa yang harus saya selidiki berikutnya?</span>
              <textarea
                rows={3}
                value={reflectionNextInvestigation}
                onChange={(e) => setReflectionNextInvestigation(e.target.value)}
                className="w-full rounded-lg border border-[#243043] bg-[#0B0F17] px-3 py-2 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
              />
            </label>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#CBD5E1]">Nilai Disiplin Proses:</span>
            <div className="flex items-center gap-1">
              {([1, 2, 3, 4, 5] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setDisciplineRating(r)}
                  className={`min-h-[36px] min-w-[36px] rounded-md border font-mono text-xs font-semibold transition-colors ${
                    disciplineRating === r
                      ? 'border-[#D4AF37] bg-[#D4AF37] text-[#090C11]'
                      : 'border-[#243043] bg-[#141B27] text-[#94A3B8]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Simpan Entri Jurnal
          </button>
        </div>

        {error && <p className="text-xs text-[#FDA4AF]">{error}</p>}
      </form>

      {/* Journal History */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-semibold text-[#F3F4F6]">Arsip Catatan ({filteredEntries.length})</h2>
          <label className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari hipotesis, kondisi, pelajaran..."
              className="w-full min-h-[42px] rounded-lg border border-[#243043] bg-[#0F141E] pl-9 pr-3 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
        </div>

        {filteredEntries.length === 0 ? (
          <div className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-8 text-center text-sm text-[#8B98AC]">
            {state.journalEntries.length === 0
              ? 'Belum ada entri jurnal. Simpan catatan pertama Anda di formulir di atas untuk mulai melacak perkembangan analitis.'
              : 'Tidak ada catatan yang cocok dengan pencarian Anda.'}
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <article key={entry.id} className="rounded-xl border border-[#1E2736] bg-[#0F141E] p-5 space-y-3">
                <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#1A2230]">
                  <div className="space-y-0.5">
                    <div className="text-xs text-[#8B98AC] font-mono tabular-nums flex items-center gap-2 flex-wrap">
                      <span className="text-[#F2D675]">{entry.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.marketCondition}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.timeframe}</span>
                      <span aria-hidden="true">·</span>
                      <span>Disiplin {entry.disciplineRating}/5</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-semibold text-[#F3F4F6]">{entry.hypothesis}</h3>
                  </div>
                  <button
                    type="button"
                    aria-label={`Hapus catatan jurnal ${entry.date}`}
                    onClick={() => onDeleteEntry(entry.id)}
                    className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg text-[#64748B] hover:bg-[#D14B59]/15 hover:text-[#FDA4AF]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[#CBD5E1]">
                  {entry.marketStructure && (
                    <div><span className="text-[#8B98AC]">Struktur: </span>{entry.marketStructure}</div>
                  )}
                  <div><span className="text-[#8B98AC]">Alasan: </span>{entry.decisionReason}</div>
                  {entry.riskAssessment && (
                    <div><span className="text-[#8B98AC]">Risiko: </span>{entry.riskAssessment}</div>
                  )}
                  {entry.outcome && (
                    <div><span className="text-[#8B98AC]">Hasil: </span>{entry.outcome}</div>
                  )}
                  {entry.mistakes && (
                    <div><span className="text-[#FDA4AF]">Kesalahan: </span>{entry.mistakes}</div>
                  )}
                  {entry.lessonsLearned && (
                    <div><span className="text-[#6EE7B7]">Pelajaran: </span>{entry.lessonsLearned}</div>
                  )}
                </div>

                {(entry.reflectionUnderstood || entry.reflectionWrongAssumption || entry.reflectionNextInvestigation) && (
                  <div className="pt-3 border-t border-[#1A2230] grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    {entry.reflectionUnderstood && (
                      <div>
                        <div className="text-[#8B98AC]">Yang dipahami</div>
                        <p className="mt-0.5 text-[#E2E8F0]">{entry.reflectionUnderstood}</p>
                      </div>
                    )}
                    {entry.reflectionWrongAssumption && (
                      <div>
                        <div className="text-[#8B98AC]">Asumsi keliru</div>
                        <p className="mt-0.5 text-[#E2E8F0]">{entry.reflectionWrongAssumption}</p>
                      </div>
                    )}
                    {entry.reflectionNextInvestigation && (
                      <div>
                        <div className="text-[#8B98AC]">Selidiki berikutnya</div>
                        <p className="mt-0.5 text-[#E2E8F0]">{entry.reflectionNextInvestigation}</p>
                      </div>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
