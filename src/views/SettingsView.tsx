import { useRef, useState } from 'react';
import { Download, RotateCcw, Trash2, Upload } from 'lucide-react';
import type { AcademyState, MentorMode, UserSettings } from '../types';
import { validateImportedState } from '../lib/db';
import { PWAInstallButton } from '../components/PWAInstallButton';
import { useOnlineStatus } from '../hooks/usePWA';

interface SettingsViewProps {
  state: AcademyState;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onImportState: (next: AcademyState) => void;
  onResetAllData: () => void;
}

export function SettingsView({
  state,
  onUpdateSettings,
  onImportState,
  onResetAllData,
}: SettingsViewProps) {
  const isOnline = useOnlineStatus();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [nameInput, setNameInput] = useState(state.settings.studentName);
  const [balanceInput, setBalanceInput] = useState(String(state.settings.startingBalance));
  const [riskInput, setRiskInput] = useState(String(state.settings.defaultRiskPercent));
  const [mentorMode, setMentorMode] = useState<MentorMode>(state.settings.defaultMentorMode);
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'err'; text: string } | null>(null);
  const [confirmClearOpen, setConfirmClearOpen] = useState(false);

  const showToast = (tone: 'ok' | 'err', text: string) => {
    setFeedback({ tone, text });
    window.setTimeout(() => setFeedback(null), 5000);
  };

  const handleSavePrefs = (e: React.FormEvent) => {
    e.preventDefault();
    const bal = Number(balanceInput);
    const rsk = Number(riskInput);
    if (!Number.isFinite(bal) || bal < 100) {
      showToast('err', 'Saldo awal virtual minimal $100.');
      return;
    }
    if (!Number.isFinite(rsk) || rsk <= 0 || rsk > 10) {
      showToast('err', 'Risiko default harus antara 0,1% hingga 10%.');
      return;
    }
    onUpdateSettings({
      studentName: nameInput.trim() || 'Pelajar XAUUSD',
      startingBalance: bal,
      defaultRiskPercent: rsk,
      defaultMentorMode: mentorMode,
    });
    showToast('ok', 'Pengaturan berhasil disimpan secara permanen di perangkat.');
  };

  const handleExport = () => {
    const json = JSON.stringify(state, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gold-trading-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('ok', 'Data belajar berhasil diekspor ke file JSON.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const res = validateImportedState(text);
      if (!res.ok) {
        showToast('err', res.error);
      } else {
        onImportState(res.state);
        setNameInput(res.state.settings.studentName);
        setBalanceInput(String(res.state.settings.startingBalance));
        setRiskInput(String(res.state.settings.defaultRiskPercent));
        setMentorMode(res.state.settings.defaultMentorMode);
        showToast('ok', 'Data cadangan berhasil dipulihkan ke penyimpanan lokal.');
      }
    } catch {
      showToast('err', 'Gagal membaca file impor.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <header className="space-y-2 pb-4 border-b border-[#1A2230]">
        <p className="text-xs font-medium text-[#D4AF37]">Pengaturan & Penyimpanan Offline</p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">Preferensi, PWA & Data Lokal</h1>
        <p className="text-sm text-[#94A3B8]">
          Semua progres belajar, kuis, simulasi, dan jurnal disimpan otomatis menggunakan IndexedDB di perangkat Anda.
        </p>
      </header>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.tone === 'ok'
              ? 'border-[#22A06B]/50 bg-[#22A06B]/12 text-[#A7F3D0]'
              : 'border-[#D14B59]/50 bg-[#D14B59]/12 text-[#FECDD3]'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Preferences */}
      <form onSubmit={handleSavePrefs} className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-5">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Preferensi Pelajar</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Nama Panggilan Pelajar</span>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Mode Mentor Default</span>
            <select
              value={mentorMode}
              onChange={(e) => setMentorMode(e.target.value as MentorMode)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="teacher">Mode Guru</option>
              <option value="mentor">Mode Mentor</option>
              <option value="examiner">Mode Penguji</option>
            </select>
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Saldo Awal Simulasi Virtual (USD)</span>
            <input
              type="number"
              min="100"
              step="100"
              value={balanceInput}
              onChange={(e) => setBalanceInput(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#CBD5E1]">Batas Risiko Default Simulasi (%)</span>
            <input
              type="number"
              min="0.1"
              max="10"
              step="0.1"
              value={riskInput}
              onChange={(e) => setRiskInput(e.target.value)}
              className="w-full min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3 font-mono tabular-nums text-sm text-[#F3F4F6] focus:border-[#D4AF37] focus:outline-none"
            />
          </label>
        </div>

        <label className="flex items-center gap-3 text-sm text-[#CBD5E1] cursor-pointer min-h-[40px]">
          <input
            type="checkbox"
            checked={state.settings.showDisclaimerBanner}
            onChange={(e) => onUpdateSettings({ showDisclaimerBanner: e.target.checked })}
            className="w-4 h-4 accent-[#D4AF37]"
          />
          Tampilkan pemberitahuan edukasi non-broker di bagian atas aplikasi
        </label>

        <button
          type="submit"
          className="min-h-[44px] rounded-lg bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors"
        >
          Simpan Pengaturan
        </button>
      </form>

      {/* PWA & Offline Status */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Aplikasi Offline-First (PWA)</h2>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
          <div className="space-y-1">
            <div className="text-[#CBD5E1]">
              Koneksi saat ini:{' '}
              <strong className={isOnline ? 'text-[#6EE7B7]' : 'text-[#F2D675]'}>
                {isOnline ? 'Online' : 'Offline (Mode Lokal)'}
              </strong>
            </div>
            <p className="text-xs text-[#8B98AC]">
              Service worker menyimpan materi, kuis, grafik latihan, dan jurnal agar tetap dapat digunakan tanpa internet di Android.
            </p>
          </div>
          <PWAInstallButton />
        </div>
      </section>

      {/* Export / Import */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#F3F4F6]">Cadangan Data Belajar</h2>
        <p className="text-xs text-[#8B98AC] leading-relaxed">
          Simpan salinan progres Anda (pelajaran selesai, nilai kuis, riwayat simulasi, dan jurnal) sebagai file JSON, atau pulihkan di perangkat lain.
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleExport}
            className="min-h-[42px] inline-flex items-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] px-4 py-2 text-xs font-semibold text-[#E5E7EB] hover:border-[#D4AF37]/60"
          >
            <Download className="w-4 h-4 text-[#D4AF37]" />
            Ekspor Data (JSON)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[42px] inline-flex items-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] px-4 py-2 text-xs font-semibold text-[#E5E7EB] hover:border-[#D4AF37]/60"
          >
            <Upload className="w-4 h-4 text-[#22A06B]" />
            Impor Data (JSON)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={(e) => void handleImportFile(e)}
            className="sr-only"
            aria-label="Pilih file cadangan JSON"
          />
        </div>
      </section>

      {/* Danger Zone */}
      <section className="rounded-2xl border border-[#D14B59]/35 bg-[#0F141E] p-6 space-y-3">
        <h2 className="text-base font-semibold text-[#FDA4AF]">Hapus Data Lokal</h2>
        <p className="text-xs text-[#94A3B8]">
          Tindakan ini menghapus seluruh progres materi, hasil kuis, catatan jurnal, dan riwayat simulasi di perangkat ini secara permanen.
        </p>
        <button
          type="button"
          onClick={() => setConfirmClearOpen(true)}
          className="min-h-[42px] inline-flex items-center gap-2 rounded-lg border border-[#D14B59]/50 bg-[#D14B59]/12 px-4 py-2 text-xs font-semibold text-[#FDA4AF] hover:bg-[#D14B59]/25"
        >
          <Trash2 className="w-4 h-4" />
          Hapus Semua Data Lokal
        </button>
      </section>

      {confirmClearOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi penghapusan data lokal"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-[#D14B59]/40 bg-[#0F141E] p-6 space-y-4">
            <h3 className="text-lg font-semibold text-[#F3F4F6]">Hapus seluruh data belajar?</h3>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Semua pelajaran selesai, riwayat kuis, jurnal trading, dan simulasi Anda akan diatur ulang ke nol. Anda disarankan mengekspor cadangan JSON terlebih dahulu.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmClearOpen(false)}
                className="min-h-[42px] px-4 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-semibold text-[#E5E7EB]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAllData();
                  setConfirmClearOpen(false);
                  showToast('ok', 'Seluruh data lokal berhasil diatur ulang.');
                }}
                className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D14B59] text-xs font-semibold text-white hover:bg-[#B93E4B]"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ya, Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
