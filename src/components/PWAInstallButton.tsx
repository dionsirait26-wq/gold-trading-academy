import { useState } from 'react';
import { Download, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWA';

interface PWAInstallButtonProps {
  variant?: 'compact' | 'full';
}

export function PWAInstallButton({ variant = 'compact' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    return (
      <div className="text-xs text-[#22A06B] font-medium">
        Aplikasi sudah terpasang di perangkat ini.
      </div>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] text-[#090C11] font-semibold transition-colors hover:bg-[#E5C158] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 ${
          variant === 'full' ? 'w-full min-h-[44px] px-4 py-2.5 text-sm' : 'min-h-[40px] px-3.5 py-2 text-xs'
        }`}
      >
        <Download className="w-4 h-4" />
        Pasang Aplikasi
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowGuide(true)}
        className={`inline-flex items-center justify-center gap-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-[#E5E7EB] font-medium transition-colors hover:border-[#D4AF37]/60 hover:text-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap shrink-0 ${
          variant === 'full' ? 'w-full min-h-[44px] px-4 py-2.5 text-sm' : 'min-h-[40px] px-3.5 py-2 text-xs'
        }`}
      >
        <Smartphone className="w-4 h-4 text-[#D4AF37]" />
        {isIOS ? 'Panduan Pasang iOS' : 'Pasang di HP / Android'}
      </button>

      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Panduan pemasangan aplikasi"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
        >
          <div className="w-full max-w-md rounded-xl border border-[#243043] bg-[#0F141E] p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-[#F3F4F6]">Pasang Gold Trading Academy</h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  Akses semua materi, kuis, dan jurnal secara offline langsung dari layar utama.
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup panduan"
                onClick={() => setShowGuide(false)}
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#1A2332] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isIOS ? (
              <ol className="mt-4 space-y-2.5 text-sm text-[#CBD5E1] list-decimal list-inside">
                <li>Buka halaman ini menggunakan browser Safari.</li>
                <li>Ketuk ikon Bagikan (Share) di bilah bawah Safari.</li>
                <li>Pilih menu &ldquo;Tambahkan ke Layar Utama&rdquo; (Add to Home Screen).</li>
                <li>Ketuk &ldquo;Tambah&rdquo; untuk selesai.</li>
              </ol>
            ) : (
              <ol className="mt-4 space-y-2.5 text-sm text-[#CBD5E1] list-decimal list-inside">
                <li>Buka aplikasi ini melalui Google Chrome di Android.</li>
                <li>Ketuk tombol menu titik tiga di pojok kanan atas Chrome.</li>
                <li>Pilih &ldquo;Pasang aplikasi&rdquo; atau &ldquo;Tambahkan ke layar utama&rdquo;.</li>
                <li>Konfirmasi pemasangan; ikon GoldAcademy akan muncul di layar utama.</li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-6 w-full min-h-[44px] rounded-lg bg-[#D4AF37] px-4 py-2.5 text-sm font-semibold text-[#090C11] hover:bg-[#E5C158] transition-colors"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}
    </>
  );
}
