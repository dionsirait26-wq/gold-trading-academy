import { useState, type ReactNode } from 'react';
import {
  BarChart3,
  BookOpen,
  CandlestickChart,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Home,
  Menu,
  MessageSquare,
  Settings,
  TrendingUp,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import type { NavRoute } from '../types';
import { useOnlineStatus } from '../hooks/usePWA';
import { PWAInstallButton } from './PWAInstallButton';

interface AppShellProps {
  activeRoute: NavRoute;
  onNavigate: (route: NavRoute) => void;
  overallProgress: number;
  streakDays: number;
  showDisclaimerBanner: boolean;
  onDismissDisclaimer: () => void;
  children: ReactNode;
}

export const NAV_ITEMS: { id: NavRoute; label: string; shortLabel: string; icon: typeof Home }[] = [
  { id: 'dashboard', label: 'Dashboard', shortLabel: 'Beranda', icon: Home },
  { id: 'learning-path', label: 'Alur Belajar', shortLabel: 'Alur', icon: Compass },
  { id: 'courses', label: 'Kurikulum', shortLabel: 'Materi', icon: BookOpen },
  { id: 'chart-lab', label: 'Lab Grafik', shortLabel: 'Grafik', icon: CandlestickChart },
  { id: 'simulation', label: 'Simulasi', shortLabel: 'Simulasi', icon: TrendingUp },
  { id: 'journal', label: 'Jurnal Trading', shortLabel: 'Jurnal', icon: FileText },
  { id: 'quiz', label: 'Uji Pengetahuan', shortLabel: 'Kuis', icon: ClipboardCheck },
  { id: 'analytics', label: 'Analitik Performa', shortLabel: 'Analitik', icon: BarChart3 },
  { id: 'mentor', label: 'Mentor', shortLabel: 'Mentor', icon: MessageSquare },
  { id: 'settings', label: 'Pengaturan', shortLabel: 'Atur', icon: Settings },
];

const MOBILE_PRIMARY_IDS: NavRoute[] = ['dashboard', 'courses', 'chart-lab', 'simulation'];

export function AppShell({
  activeRoute,
  onNavigate,
  overallProgress,
  streakDays,
  showDisclaimerBanner,
  onDismissDisclaimer,
  children,
}: AppShellProps) {
  const isOnline = useOnlineStatus();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeItem = NAV_ITEMS.find((i) => i.id === activeRoute) ?? NAV_ITEMS[0];

  const handleSelect = (route: NavRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen bg-[#090C11] text-[#F3F4F6] flex">
      {/* Desktop Sidebar (256px) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 bg-[#0D121B] border-r border-[#1B2433] z-30">
        <div className="px-5 py-5 border-b border-[#1B2433]">
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            className="flex items-center gap-2.5 text-left focus-visible:outline-2 focus-visible:outline-[#D4AF37] rounded-lg"
          >
            <img
              src={`${import.meta.env.BASE_URL}icon.svg`}
              alt="Logo Gold Trading Academy"
              className="w-8 h-8 rounded-lg shrink-0"
              referrerPolicy="no-referrer"
            />
            <span className="font-display text-[13px] font-bold tracking-[0.015em] text-[#F3F4F6] leading-tight whitespace-nowrap">
              Gold Trading Academy
            </span>
          </button>
        </div>

        <nav aria-label="Navigasi utama" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`w-full min-h-[42px] flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#D4AF37] ${
                  active
                    ? 'bg-[#D4AF37]/12 text-[#F2D675]'
                    : 'text-[#94A3B8] hover:bg-[#141B27] hover:text-[#F3F4F6]'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#D4AF37]' : 'text-[#64748B]'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1B2433] space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#8B98AC]">Progres Belajar</span>
              <span className="font-mono tabular-nums font-semibold text-[#F2D675]">{overallProgress}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#1B2433] overflow-hidden">
              <div
                className="h-full bg-[#D4AF37] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${Math.max(0.02, overallProgress / 100)})` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#8B98AC]">
              <span>Streak {streakDays} hari</span>
              <span className="inline-flex items-center gap-1">
                {isOnline ? (
                  <>
                    <Wifi className="w-3.5 h-3.5 text-[#22A06B]" />
                    <span className="text-[#6EE7B7]">Online</span>
                  </>
                ) : (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span className="text-[#F2D675]">Offline</span>
                  </>
                )}
              </span>
            </div>
          </div>

          <PWAInstallButton variant="full" />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen w-full overflow-x-hidden">
        {/* Compact Top Bar (<=52px on mobile so sticky chrome stays <= 15%) */}
        <header className="sticky top-0 z-20 h-[52px] lg:h-[60px] bg-[#090C11]/95 backdrop-blur-md border-b border-[#1B2433] px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => handleSelect('dashboard')}
              className="lg:hidden shrink-0"
              aria-label="Kembali ke Dashboard"
            >
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="Logo" className="w-7 h-7 rounded-md" referrerPolicy="no-referrer" />
            </button>
            <span className="font-display text-sm lg:text-base font-semibold text-[#F3F4F6] truncate">
              {activeItem.label}
            </span>
            <span className="hidden sm:inline text-[#334155]" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-xs text-[#8B98AC] whitespace-nowrap shrink-0">
              Edukasi XAUUSD
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] whitespace-nowrap"
              aria-live="polite"
            >
              {isOnline ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22A06B]" />
                  Online
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Mode Offline
                </>
              )}
            </span>
            <button
              type="button"
              onClick={() => handleSelect('mentor')}
              className="min-h-[36px] lg:min-h-[40px] px-3.5 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs font-semibold text-[#F2D675] hover:border-[#D4AF37]/60 transition-colors whitespace-nowrap shrink-0"
            >
              Tanya Mentor
            </button>
          </div>
        </header>

        {/* Honest Educational & Offline Notice */}
        {!isOnline && (
          <div className="bg-[#D4AF37]/12 border-b border-[#D4AF37]/30 px-4 lg:px-8 py-2 text-xs text-[#F2D675]">
            Anda sedang offline. Seluruh materi, kuis, simulator, jurnal, dan mentor kurikulum lokal tetap berjalan normal dan tersimpan di perangkat ini.
          </div>
        )}

        {showDisclaimerBanner && (
          <div className="bg-[#0F141E] border-b border-[#1B2433] px-4 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <p className="text-xs text-[#94A3B8]">
              Platform edukasi & simulasi XAUUSD. Bukan broker, layanan sinyal, atau saran investasi uang asli. Semua grafik & transaksi bersifat simulasi/historis.
            </p>
            <button
              type="button"
              onClick={onDismissDisclaimer}
              aria-label="Sembunyikan pemberitahuan edukasi"
              className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-md text-[#64748B] hover:text-[#E5E7EB] shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Thumb Navigation (<=60px height, 5 evenly distributed items) */}
      <nav
        aria-label="Navigasi bawah seluler"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-[60px] bg-[#0D121B]/95 backdrop-blur-md border-t border-[#1B2433] grid grid-cols-5 items-center pb-safe"
      >
        {MOBILE_PRIMARY_IDS.map((id) => {
          const item = NAV_ITEMS.find((n) => n.id === id)!;
          const Icon = item.icon;
          const active = activeRoute === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleSelect(id)}
              aria-current={active ? 'page' : undefined}
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
                active ? 'text-[#D4AF37]' : 'text-[#8B98AC]'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-expanded={mobileMenuOpen}
          aria-label="Buka semua menu navigasi"
          className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors ${
            !MOBILE_PRIMARY_IDS.includes(activeRoute) ? 'text-[#D4AF37]' : 'text-[#8B98AC]'
          }`}
        >
          <Menu className="w-5 h-5" />
          <span>Menu</span>
        </button>
      </nav>

      {/* Mobile Bottom Sheet Menu for All 10 Destinations */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Semua menu Gold Trading Academy"
          className="lg:hidden fixed inset-0 z-50 bg-black/75 flex items-end"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-full max-h-[82vh] overflow-y-auto rounded-t-2xl border-t border-[#243043] bg-[#0F141E] p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 rounded-full bg-[#334155] mx-auto mb-4" />
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-[#F3F4F6]">Semua Menu</h2>
              <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setMobileMenuOpen(false)}
                className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-[#94A3B8] hover:bg-[#1A2332]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeRoute === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`min-h-[48px] flex items-center gap-3 px-3.5 py-3 rounded-xl border text-sm font-medium text-left transition-colors ${
                      active
                        ? 'border-[#D4AF37]/50 bg-[#D4AF37]/12 text-[#F2D675]'
                        : 'border-[#1E2736] bg-[#141B27] text-[#CBD5E1]'
                    }`}
                  >
                    <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[#D4AF37]' : 'text-[#8B98AC]'}`} />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-5 pt-4 border-t border-[#1E2736]">
              <PWAInstallButton variant="full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
