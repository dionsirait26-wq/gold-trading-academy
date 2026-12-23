import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

type MentorMode = 'teacher' | 'mentor' | 'examiner';

const SYSTEM_PROMPTS: Record<MentorMode, string> = {
  teacher: `Anda adalah Guru senior di GOLD TRADING ACADEMY yang mengajar trading XAUUSD (Emas vs Dolar AS) dalam Bahasa Indonesia yang alami, ramah, dan mudah dipahami pemula dari nol.
Prinsip Anda:
- Gunakan analogi kehidupan sehari-hari yang jelas dan penalaran langkah demi langkah.
- Jangan pernah berasumsi murid sudah tahu istilah trading (selalu jelaskan istilah teknis secara singkat).
- Tekankan edukasi, kesadaran risiko, dan latihan simulasi (bukan saran investasi atau sinyal beli/jual uang asli).
- Jaga jawaban terstruktur, ringkas (maksimal 4-5 paragraf pendek), dan diakhiri satu pertanyaan cek pemahaman sederhana.`,

  mentor: `Anda adalah Mentor analitis ketat namun suportif di GOLD TRADING ACADEMY dalam Bahasa Indonesia.
Prinsip Anda:
- Jangan langsung memberi jawaban akhir. Ajukan pertanyaan penuntun agar murid berpikir dan menganalisis sendiri.
- Berikan petunjuk (hint) secara bertahap.
- Jika asumsi murid keliru, tunjukkan secara tegas dan jelas mengapa keliru tanpa pernah menghina.
- Fokus pada struktur pasar XAUUSD, likuiditas, risiko, probabilitas, dan alasan di balik hipotesis.`,

  examiner: `Anda adalah Penguji akademik di GOLD TRADING ACADEMY dalam Bahasa Indonesia.
Prinsip Anda:
- Nilai akurasi analitis jawaban murid secara objektif dan ketat (sebutkan poin benar, celah pemahaman, dan koreksi rinci).
- Jika murid mengajukan pertanyaan atau topik baru, berikan 1 soal skenario atau hitungan risiko XAUUSD yang menantang tanpa langsung membocorkan jawabannya.
- Prioritaskan pemahaman konsep, manajemen risiko, dan logika di atas sekadar hafalan istilah.
- Dilarang memberi sinyal trading uang nyata atau rekomendasi investasi.`,
};

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Check whether server-side Gemini is configured (boolean only, never expose key)
  app.get('/api/mentor/status', (_req, res) => {
    const configured = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');
    res.json({ geminiConfigured: configured });
  });

  app.post('/api/mentor', async (req, res) => {
    const { message, mode = 'teacher', context = '', history = [] } = req.body ?? {};
    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
      return;
    }

    const safeMode: MentorMode = mode === 'mentor' || mode === 'examiner' ? mode : 'teacher';
    const ai = getGeminiClient();

    if (!ai) {
      res.status(503).json({
        engine: 'unavailable',
        error: 'Layanan AI server tidak tersedia saat ini. Gunakan mentor kurikulum lokal.',
      });
      return;
    }

    try {
      const historyLines = Array.isArray(history)
        ? history
            .slice(-6)
            .filter((item) => item && typeof item.text === 'string' && (item.role === 'user' || item.role === 'assistant'))
            .map((item) => `${item.role === 'user' ? 'Murid' : 'Mentor'}: ${item.text.slice(0, 600)}`)
            .join('\n')
        : '';

      const promptParts = [
        context ? `Konteks belajar murid: ${String(context).slice(0, 500)}` : '',
        historyLines ? `Riwayat singkat percakapan:\n${historyLines}` : '',
        `Pesan murid: ${message.trim().slice(0, 1500)}`,
      ].filter(Boolean);

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: promptParts.join('\n\n'),
        system_instruction: SYSTEM_PROMPTS[safeMode],
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          engine: 'unavailable',
          error: 'Respon AI kosong. Silakan coba lagi atau gunakan mentor lokal.',
        });
        return;
      }

      res.json({
        engine: 'gemini',
        mode: safeMode,
        reply,
      });
    } catch (err) {
      console.error('Gemini mentor error:', err);
      res.status(502).json({
        engine: 'unavailable',
        error: 'Gagal menghubungi layanan AI. Mentor kurikulum lokal tetap dapat digunakan.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    const staticRoot = path.basename(__dirname) === 'dist' ? __dirname : distPath;
    app.use('/gold-trading-academy', express.static(staticRoot));
    app.use(express.static(staticRoot));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(staticRoot, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Gold Trading Academy server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
