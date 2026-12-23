import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kesalahan yang tidak terduga saat memuat aplikasi.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Gold Trading Academy render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090C11] text-[#F3F4F6] flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl border border-[#243043] bg-[#0F141E] p-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-[#D4AF37]">
              Diagnostik Aplikasi
            </p>
            <h1 className="text-xl font-bold text-[#F3F4F6]">
              Gagal Memuat Gold Trading Academy
            </h1>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Aplikasi mengalami kesalahan saat dijalankan di browser. Coba muat ulang halaman atau bersihkan cache situs jika masalah berlanjut.
            </p>
            <pre className="rounded-lg border border-[#1E2736] bg-[#090C11] p-3 text-xs font-mono text-[#FDA4AF] whitespace-pre-wrap break-words">
              {this.state.message}
            </pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[44px] rounded-lg bg-[#D4AF37] text-[#090C11] text-sm font-semibold hover:bg-[#E5C158] transition-colors"
            >
              Muat Ulang Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function showFatalDiagnostic(container: HTMLElement | null, error: unknown) {
  if (!container) return;
  const message =
    error instanceof Error ? error.message : String(error || 'Kesalahan inisialisasi tidak diketahui.');

  container.textContent = '';
  const wrapper = document.createElement('div');
  wrapper.className = 'min-h-screen bg-[#090C11] text-[#F3F4F6] flex items-center justify-center p-6';

  const card = document.createElement('div');
  card.className = 'w-full max-w-md rounded-2xl border border-[#243043] bg-[#0F141E] p-6 space-y-4';

  const heading = document.createElement('h1');
  heading.className = 'text-xl font-bold text-[#F3F4F6]';
  heading.textContent = 'Gagal Memulai Gold Trading Academy';

  const desc = document.createElement('p');
  desc.className = 'text-sm text-[#94A3B8] leading-relaxed';
  desc.textContent = 'Inisialisasi aplikasi gagal. Muat ulang halaman atau periksa koneksi Anda.';

  const details = document.createElement('pre');
  details.className = 'rounded-lg border border-[#1E2736] bg-[#090C11] p-3 text-xs font-mono text-[#FDA4AF] whitespace-pre-wrap break-words';
  details.textContent = message;

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'w-full min-h-[44px] rounded-lg bg-[#D4AF37] text-[#090C11] text-sm font-semibold hover:bg-[#E5C158]';
  button.textContent = 'Muat Ulang Aplikasi';
  button.addEventListener('click', () => window.location.reload());

  card.append(heading, desc, details, button);
  wrapper.append(card);
  container.append(wrapper);
}

const rootEl = document.getElementById('root');

window.addEventListener('error', (event) => {
  if (rootEl && rootEl.childElementCount === 0) {
    showFatalDiagnostic(rootEl, event.error ?? event.message);
  }
});

window.addEventListener('unhandledrejection', (event) => {
  if (rootEl && rootEl.childElementCount === 0) {
    showFatalDiagnostic(rootEl, event.reason);
  }
});

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  try {
    registerSW({
      immediate: true,
      onRegisterError(err) {
        console.warn('Service worker registration warning:', err);
      },
    });
  } catch (err) {
    console.warn('Service worker initialization skipped:', err);
  }
}

try {
  if (!rootEl) {
    throw new Error('Elemen #root tidak ditemukan pada dokumen HTML.');
  }
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
} catch (err) {
  showFatalDiagnostic(rootEl, err);
}
