import { useEffect, useRef, useState } from 'react';
import { Send, Trash2 } from 'lucide-react';
import type { AcademyState, MentorMessage, MentorMode } from '../types';
import { generateLocalMentorReply } from '../lib/localMentor';
import { analyzeTopicMastery } from '../lib/calculations';
import { useOnlineStatus } from '../hooks/usePWA';

interface MentorViewProps {
  state: AcademyState;
  initialPrompt: string | null;
  onClearInitialPrompt: () => void;
  onAppendMessages: (msgs: MentorMessage[]) => void;
  onClearMessages: () => void;
}

const MODES: { id: MentorMode; title: string; subtitle: string; samplePrompts: string[] }[] = [
  {
    id: 'teacher',
    title: 'Mode Guru',
    subtitle: 'Menjelaskan konsep dari nol dengan analogi sederhana dan langkah berurutan.',
    samplePrompts: [
      'Jelaskan apa itu XAUUSD dan spread dari nol',
      'Bagaimana cara membaca candlestick dan sumbu panjang?',
      'Bagaimana cara menghitung ukuran posisi risiko 1%?',
    ],
  },
  {
    id: 'mentor',
    title: 'Mode Mentor',
    subtitle: 'Memberi petunjuk bertahap dan menguji asumsi agar Anda berpikir mandiri.',
    samplePrompts: [
      'Harga menembus resistance lalu langsung balik. Apakah saya harus mengejar BUY?',
      'DXY naik tajam hari ini, berarti XAUUSD pasti jatuh?',
      'Saya kena 2 kali stop loss beruntun, boleh naikkan risiko ke 4%?',
    ],
  },
  {
    id: 'examiner',
    title: 'Mode Penguji',
    subtitle: 'Memberi soal evaluasi, mengoreksi jawaban secara objektif, dan memetakan celah pemahaman.',
    samplePrompts: [
      'Uji saya tentang hitungan risiko dan position sizing',
      'Uji saya tentang FVG, Order Block, dan likuiditas',
      'Uji saya tentang dampak CPI dan NFP pada emas',
    ],
  },
];

export function MentorView({
  state,
  initialPrompt,
  onClearInitialPrompt,
  onAppendMessages,
  onClearMessages,
}: MentorViewProps) {
  const isOnline = useOnlineStatus();
  const [mode, setMode] = useState<MentorMode>(state.settings.defaultMentorMode);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [geminiAvailable, setGeminiAvailable] = useState<boolean>(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const mastery = analyzeTopicMastery(state.quizAttempts);
  const activeMode = MODES.find((m) => m.id === mode) ?? MODES[0];

  useEffect(() => {
    let cancelled = false;
    const isGitHubPages =
      typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
    if (!isOnline || isGitHubPages) {
      setGeminiAvailable(false);
      return;
    }
    fetch('/api/mentor/status')
      .then((res) => {
        const isJson = res.headers.get('content-type')?.includes('application/json');
        return res.ok && isJson ? res.json() : { geminiConfigured: false };
      })
      .then((data: { geminiConfigured?: boolean }) => {
        if (!cancelled) setGeminiAvailable(Boolean(data.geminiConfigured));
      })
      .catch(() => {
        if (!cancelled) setGeminiAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [isOnline]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.mentorMessages.length, loading]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: MentorMessage = {
      id: `m-u-${Date.now()}`,
      role: 'user',
      mode,
      text: trimmed,
      timestamp: new Date().toISOString(),
      engine: 'local',
    };
    setInput('');
    setLoading(true);

    const weakList = mastery.weakTopics.map((t) => t.topic);
    let replyText = '';
    let engine: 'gemini' | 'local' = 'local';

    if (isOnline && geminiAvailable) {
      try {
        const res = await fetch('/api/mentor', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: trimmed,
            mode,
            context: `Materi selesai: ${state.completedLessonIds.length}. Level lulus: ${state.passedLevelIds.join(',') || 'belum'}. Topik lemah: ${weakList.join(', ') || 'belum ada'}.`,
            history: state.mentorMessages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
          }),
        });
        if (res.ok && res.headers.get('content-type')?.includes('application/json')) {
          const data = (await res.json()) as { engine?: string; reply?: string };
          if (data.engine === 'gemini' && data.reply) {
            replyText = data.reply;
            engine = 'gemini';
          }
        }
      } catch {
        // Honest fallback to local rule-based curriculum mentor below
      }
    }

    if (!replyText) {
      replyText = generateLocalMentorReply(trimmed, mode, weakList);
      engine = 'local';
    }

    const assistantMsg: MentorMessage = {
      id: `m-a-${Date.now() + 1}`,
      role: 'assistant',
      mode,
      text: replyText,
      timestamp: new Date().toISOString(),
      engine,
    };

    onAppendMessages([userMsg, assistantMsg]);
    setLoading(false);
  };

  useEffect(() => {
    if (initialPrompt) {
      void sendMessage(initialPrompt);
      onClearInitialPrompt();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPrompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="space-y-6">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#1A2230]">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-[#D4AF37]">
            Mentor Interaktif · {isOnline && geminiAvailable ? 'AI Server Aktif' : 'Mentor Kurikulum Lokal (Offline Ready)'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F3F4F6]">Tiga Kepribadian Belajar</h1>
          <p className="text-sm text-[#94A3B8]">
            Ketat terhadap akurasi analitis, suportif dalam proses. Tidak ada respon palsu: sumber jawaban selalu diberi label jujur.
          </p>
        </div>

        {state.mentorMessages.length > 0 && (
          <button
            type="button"
            onClick={onClearMessages}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#2A3447] bg-[#141B27] text-xs text-[#94A3B8] hover:text-[#FDA4AF] whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Bersihkan Chat
          </button>
        )}
      </header>

      {/* Mode Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3" role="tablist" aria-label="Pilih mode kepribadian mentor">
        {MODES.map((m) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(m.id)}
              className={`p-4 rounded-xl border text-left transition-colors ${
                active
                  ? 'border-[#D4AF37] bg-[#D4AF37]/12'
                  : 'border-[#1E2736] bg-[#0F141E] hover:border-[#2A3447]'
              }`}
            >
              <div className={`text-sm font-semibold ${active ? 'text-[#F2D675]' : 'text-[#F3F4F6]'}`}>{m.title}</div>
              <p className="mt-1 text-xs text-[#94A3B8] leading-relaxed">{m.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Chat Panel */}
      <section className="rounded-2xl border border-[#1E2736] bg-[#0F141E] flex flex-col min-h-[460px] max-h-[640px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {state.mentorMessages.length === 0 ? (
            <div className="py-8 space-y-5 text-center">
              <div className="space-y-1.5">
                <h2 className="text-base font-semibold text-[#F3F4F6]">{activeMode.title} siap berdiskusi</h2>
                <p className="text-xs text-[#8B98AC] max-w-md mx-auto">{activeMode.subtitle}</p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto">
                {activeMode.samplePrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#243043] bg-[#141B27] text-xs text-[#CBD5E1] hover:border-[#D4AF37]/60 text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            state.mentorMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                  <div className="text-[11px] text-[#64748B] mb-1">
                    {isUser
                      ? 'Anda'
                      : `${msg.mode === 'teacher' ? 'Guru' : msg.mode === 'mentor' ? 'Mentor' : 'Penguji'} · ${
                          msg.engine === 'gemini' ? 'AI Server' : 'Kurikulum Lokal'
                        }`}
                  </div>
                  <div
                    className={`max-w-[88%] sm:max-w-[78%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#D4AF37] text-[#090C11] font-medium'
                        : 'border border-[#243043] bg-[#141B27] text-[#E2E8F0]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })
          )}
          {loading && (
            <div className="text-xs text-[#8B98AC]">Menyusun tanggapan analitis...</div>
          )}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t border-[#1A2230] flex items-center gap-2.5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              mode === 'teacher'
                ? 'Tanyakan konsep XAUUSD apa saja dari nol...'
                : mode === 'mentor'
                ? 'Tulis hipotesis atau skenario analisis Anda...'
                : 'Tulis topik yang ingin diuji atau jawaban Anda...'
            }
            className="flex-1 min-h-[44px] rounded-lg border border-[#243043] bg-[#0B0F17] px-3.5 text-sm text-[#F3F4F6] placeholder:text-[#64748B] focus:border-[#D4AF37] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            aria-label="Kirim pesan ke mentor"
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg bg-[#D4AF37] text-[#090C11] hover:bg-[#E5C158] disabled:opacity-40 disabled:cursor-not-allowed px-4"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </section>
    </div>
  );
}
