import { ALL_LESSONS } from '../data/curriculum';
import type { MentorMode } from '../types';

interface KeywordRule {
  keywords: string[];
  topic: string;
  teacher: string;
  mentor: string;
  examiner: string;
}

const RULES: KeywordRule[] = [
  {
    keywords: ['xauusd', 'emas', 'gold', 'troy ounce', 'dolar', 'usd', 'korelasi'],
    topic: 'Dasar XAUUSD',
    teacher:
      'XAUUSD mengukur berapa Dolar AS yang dibutuhkan untuk membeli 1 troy ounce emas murni (~31,1 gram). Bayangkan seperti menukar uang ke gram emas di toko emas global.\n\nSaat USD menguat tajam, emas cenderung terasa lebih mahal bagi pembeli di luar AS sehingga sering tertekan. Namun ingat: saat krisis geopolitik besar, keduanya kadang naik bersamaan sebagai aset aman (safe haven).\n\nCek pemahaman: Jika XAUUSD naik dari 2.340 ke 2.365, berapa dolar penguatan 1 troy ounce emas tersebut?',
    mentor:
      'Sebelum kita menyimpulkan arah emas, mari periksa konteksnya sendiri:\n1. Apakah pergerakan XAUUSD saat ini didorong melemahnya Dolar AS (DXY), atau ada faktor geopolitik?\n2. Mengapa asumsi "DXY naik maka emas pasti jatuh" bisa berbahaya?\n\nPetunjuk: pikirkan apa yang terjadi saat investor mencari aset aman (safe haven) secara bersamaan.',
    examiner:
      'Uji Pemahaman Dasar Pasar:\nSebuah kuotasi simulasi menunjukkan XAUUSD Bid = 2.354,10 dan Ask = 2.354,55.\nPertanyaan: (a) Berapa nilai spread-nya? (b) Jika Anda membuka simulasi BUY, harga mana yang menjadi entry dan berapa minimum kenaikan Bid agar impas? Kirim jawaban Anda untuk saya evaluasi.',
  },
  {
    keywords: ['spread', 'bid', 'ask', 'biaya', 'komisi'],
    topic: 'Bid, Ask & Spread',
    teacher:
      'Bid adalah harga jual instan (selalu lebih rendah), sedangkan Ask adalah harga beli instan (selalu lebih tinggi). Selisih Ask − Bid disebut Spread.\n\nAnaloginya seperti money changer: harga jual Dolar ke Anda sedikit lebih mahal daripada harga beli kembali dari Anda. Saat rilis berita besar (NFP/FOMC) atau jam rollover malam, spread XAUUSD bisa melebar drastis sehingga mempengaruhi titik impas dan stop loss.\n\nPertanyaan cepat: Posisi SELL dibuka di harga Bid atau Ask?',
    mentor:
      'Bayangkan Anda merencanakan setup simulasi dengan Stop Loss sangat sempit ($1,50) tepat 2 menit sebelum rilis berita CPI.\nHint bertahap: apa yang biasanya terjadi pada selisih Bid dan Ask saat likuiditas tiba-tiba menipis di detik rilis berita? Apakah jarak SL tersebut masih realistis?',
    examiner:
      'Evaluasi Risiko Spread:\nJelaskan secara ringkas mengapa spread melebar sangat merugikan strategi dengan target profit sangat kecil (misalnya $1,00 per troy ounce) dibanding swing dengan target $20,00!',
  },
  {
    keywords: ['candle', 'candlestick', 'ohlc', 'sumbu', 'wick', 'timeframe', 'h1', 'h4', 'm15', 'd1'],
    topic: 'Candlestick & Timeframe',
    teacher:
      'Satu batang candlestick merangkum 4 angka (OHLC): Open (buka), High (tertinggi), Low (terendah), Close (tutup). Body menunjukkan kekuatan dorongan antara buka dan tutup; sumbu (wick) panjang menunjukkan penolakan harga.\n\nTimeframe adalah durasi 1 candle: M15 (15 menit), H1 (1 jam), H4 (4 jam), D1 (1 hari). Satu candle H4 tersusun dari 4 candle H1. Selalu tunggu candle ditutup (close) sebelum menyimpulkan.\n\nCek pemahaman: Jika sumbu bawah jauh lebih panjang dari body, pihak mana yang menolak harga rendah?',
    mentor:
      'Anda melihat satu candle dengan sumbu bawah panjang di M15. Sebelum langsung menyebutnya "pasti naik", tanyakan dua hal:\n1. Di lokasi mana sumbu itu muncul? (di tengah rentang acak atau di Support/SSL?)\n2. Bagaimana arah struktur besar di H4?\n\nCoba tuliskan hipotesis lokasi + arah Anda.',
    examiner:
      'Uji Baca Candlestick:\nData H4: Open 2.340, High 2.362, Low 2.338, Close 2.342.\nPertanyaan: (a) Bullish atau bearish? (b) Berapa panjang sumbu atas? (c) Cerita pertarungan pembeli vs penjual apa yang paling objektif dari data ini?',
  },
  {
    keywords: ['support', 'resistance', 'tren', 'trend', 'hh', 'hl', 'lh', 'll', 'struktur', 'breakout', 'retest', 'fakeout'],
    topic: 'Struktur Pasar & S&R',
    teacher:
      'Support adalah zona minat beli kuat di bawah; Resistance adalah zona minat jual kuat di atas. Perlakukan keduanya sebagai ZONA tipis (bukan 1 garis desimal kaku).\n\nTren diukur objektif lewat struktur swing:\n• Uptrend = Higher High (HH) & Higher Low (HL).\n• Downtrend = Lower High (LH) & Lower Low (LL).\nSaat Resistance ditembus dengan body close dan diuji ulang dari atas, terjadi Role Reversal.\n\nCek pemahaman: Apa bedanya tusukan sumbu singkat di atas resistance dengan breakout valid?',
    mentor:
      'Perhatikan: banyak pemula tertipu fakeout karena mengejar candle hijau besar tepat saat menembus garis.\nPetunjuk: Jika Anda diminta memilih antara (A) masuk instan di tengah candle yang belum tutup, atau (B) menunggu penutupan body + reaksi retest, mana yang memiliki invalidasi (SL) lebih jelas dan mengapa?',
    examiner:
      'Soal Analisis Struktur:\nUrutan harga XAUUSD H1: 2.320 → 2.360 → 2.338 → 2.382 → 2.354 → 2.330 (body close).\nPertanyaan: Pada titik mana perubahan karakter (CHoCH) terjadi dan mengapa? Jelaskan tanpa menebak-nebak.',
  },
  {
    keywords: ['smc', 'likuiditas', 'liquidity', 'bsl', 'ssl', 'order block', 'ob', 'fvg', 'fair value', 'bos', 'choch', 'fibonacci', 'diskon', 'premium'],
    topic: 'SMC, Likuiditas, OB & FVG',
    teacher:
      'Likuiditas adalah tumpukan pesanan (terutama stop loss) di atas puncak sejajar (BSL) dan di bawah lembah sejajar (SSL). Sering kali harga menyapu area ini dulu sebelum bergerak.\n\nOrder Block (OB) adalah candle berlawanan arah terakhir sebelum dorongan impulsif kuat yang menembus struktur. Fair Value Gap (FVG) adalah celah 3-candle saat sumbu candle ke-1 dan ke-3 tidak bersentuhan.\n\nIngat: semua konsep ini membantu menilai probabilitas, bukan jaminan 100% pasti.\n\nCek pemahaman: Di mana letak Sell-Side Liquidity?',
    mentor:
      'Hati-hati dengan asumsi klasik: "Ada candle merah sebelum hijau, pasti Order Block kuat!"\nUji ulang dengan 3 pertanyaan:\n1. Apakah dorongan sesudahnya benar-benar menembus struktur (BOS/CHoCH)?\n2. Apakah meninggalkan FVG (displacement nyata)?\n3. Di mana level invalidasinya jika harga menutup menembus OB tersebut?',
    examiner:
      'Soal Presisi SMC:\nTiga candle naik berurutan: C1 High = 2.342, C2 impulsif kuat, C3 Low = 2.349.\nPertanyaan: Apakah terdapat Bullish FVG? Jika ya, berapa rentang harga dan lebar celahnya dalam dolar? Lalu di level mana FVG tersebut dianggap sudah terisi penuh?',
  },
  {
    keywords: ['fed', 'fomc', 'cpi', 'nfp', 'inflasi', 'suku bunga', 'dxy', 'yield', 'treasury', 'berita', 'news', 'fundamental', 'hawkish', 'dovish'],
    topic: 'Analisis Fundamental XAUUSD',
    teacher:
      'Emas tidak membayar bunga. Karena itu, ketika The Fed bersikap hawkish (menahan/menaikkan suku bunga), imbal hasil obligasi AS (US10Y) dan DXY cenderung menguat sehingga menekan emas jangka pendek.\n\nUntuk data CPI (inflasi) dan NFP (tenaga kerja), pasar selalu membandingkan angka AKTUAL vs FORECAST (konsensus). Angka CPI yang jauh lebih panas dari perkiraan sering menekan emas sementara karena kekhawatiran suku bunga tinggi lebih lama!\n\nCek pemahaman: Mengapa emas kadang turun saat inflasi AS naik tajam?',
    mentor:
      'Anda melihat angka NFP bulan ini positif +120.000 pekerja. Jangan terburu-buru menyebutnya "berita bagus untuk USD"!\nPetunjuk kritis: bandingkan angka tersebut dengan perkiraan konsensus (misalnya Forecast = +200.000). Menurut logika ekspektasi pasar, apakah +120.000 itu kejutan kuat atau lemah?',
    examiner:
      'Soal Makro Ekonomi:\nForecast CPI AS = 2,9%. Aktual rilis = 3,4%. DXY dan US10Y langsung melonjak.\nPertanyaan: Jelaskan rantai sebab-akibat mengapa XAUUSD berpotensi tertekan secara fundamental jangka pendek dan risiko apa yang muncul pada spread di menit pertama rilis.',
  },
  {
    keywords: ['risiko', 'risk', 'reward', 'rr', 'r:r', 'lot', 'sizing', 'drawdown', 'expectancy', 'probabilitas', 'stop loss', 'sl'],
    topic: 'Manajemen Risiko & Matematika',
    teacher:
      'Rumus utama position sizing XAUUSD (1 lot standar = 100 troy ounce):\n1. Risiko ($) = Saldo × (% Risiko ÷ 100)\n2. Jarak SL ($) = |Entry − Stop Loss|\n3. Ukuran Posisi (oz) = Risiko ($) ÷ Jarak SL ($)\n\nContoh: Saldo $10.000, risiko 1% ($100), jarak SL $10 → Ukuran posisi = 10 oz (0,10 lot ekuivalen).\nJika SL melebar ke $20, ukuran posisi otomatis turun ke 5 oz agar risiko tetap $100!\n\nCek pemahaman: Mengapa kerugian 50% butuh keuntungan 100% untuk pulih?',
    mentor:
      'Coba audit rencana risiko Anda sendiri:\n1. Anda memilih ukuran posisi dulu, atau menentukan titik invalidasi (SL) dulu?\n2. Apakah target Take Profit ditentukan berdasarkan struktur nyata, atau hanya digeser jauh supaya angka R:R terlihat keren di layar?\n\nTuliskan angka Entry, SL, dan TP Anda untuk saya periksa logikanya.',
    examiner:
      'Uji Hitungan Risiko Wajib:\nSaldo virtual = $10.000. Batas risiko = 1,5%. Rencana SELL Entry 2.380, Stop Loss 2.395, Take Profit 2.342,5.\nHitung: (a) Risiko dalam USD, (b) Ukuran posisi dalam troy ounce, (c) Rasio R:R, dan (d) Potensi profit jika TP tercapai.',
  },
  {
    keywords: ['psikologi', 'fomo', 'revenge', 'emosi', 'jurnal', 'disiplin', 'overtrading', 'rugi', 'loss', 'sabar', 'backtest', 'strategi', 'overfitting'],
    topic: 'Psikologi, Strategi & Jurnal',
    teacher:
      'Kualitas belajar tidak diukur dari profit satu hari, melainkan dari disiplin proses. Dua jebakan terbesar adalah FOMO (mengejar harga tanpa rencana) dan Revenge Trading (membuka posisi emosional untuk cepat membalas kerugian).\n\nSolusi praktis: tulis hipotesis SEBELUM bertindak, batasi skenario harian, dan terapkan aturan jeda (cool-down) setelah 2 kerugian beruntun.\n\nCek pemahaman: Apa perbedaan "kerugian baik" dan "kerugian buruk"?',
    mentor:
      'Jujur pada diri sendiri dulu: jika hari ini Anda mengalami 2 stop loss beruntun, dorongan pertama apa yang muncul di pikiran Anda?\nPetunjuk: bedakan apakah hasil minus itu disebabkan aturan yang dilanggar, atau sekadar probabilitas normal meski proses sudah benar. Apa langkah berikutnya yang tertulis di protokol jeda Anda?',
    examiner:
      'Studi Kasus Disiplin:\nPelajar A meraih +12% simulasi dengan risiko 10% tanpa stop loss. Pelajar B berakhir -1% dengan patuh risiko 1%, jurnal lengkap, dan berhenti saat lelah.\nPertanyaan: Siapa yang layak mendapat nilai akademik lebih tinggi dan dua alasan statistik mengapa demikian?',
  },
];

export function generateLocalMentorReply(
  message: string,
  mode: MentorMode,
  weakTopics: string[] = []
): string {
  const lower = message.toLowerCase();

  const matched = RULES.find((r) => r.keywords.some((kw) => lower.includes(kw)));
  if (matched) {
    return matched[mode];
  }

  // Try matching specific lesson titles
  const lessonMatch = ALL_LESSONS.find(
    (l) => lower.includes(l.topicTag.toLowerCase()) || l.title.toLowerCase().split(' ').some((w) => w.length > 4 && lower.includes(w))
  );

  if (lessonMatch) {
    if (mode === 'teacher') {
      return `Mari kita bahas **${lessonMatch.title}** dari nol:\n\n${lessonMatch.conceptExplanation}\n\nAnalogi sederhana: ${lessonMatch.analogy}\n\nCek pemahaman: ${lessonMatch.knowledgeCheck.question}`;
    }
    if (mode === 'mentor') {
      return `Bagus Anda menyinggung topik **${lessonMatch.topicTag}**. Sebelum saya beri penjelasan penuh, coba jawab dulu dari sudut pandang Anda:\n\n1. ${lessonMatch.guidedExercise.prompt}\n2. Mengapa kesalahan ini paling sering terjadi: "${lessonMatch.commonMistakes[0]}"?\n\nTuliskan analisis singkat Anda!`;
    }
    return `Soal Penguji — Topik **${lessonMatch.topicTag}**:\n\n${lessonMatch.knowledgeCheck.question}\n\nPilihan:\n${lessonMatch.knowledgeCheck.options.map((o, i) => `${String.fromCharCode(65 + i)}. ${o}`).join('\n')}\n\nJawab dengan alasan mengapa pilihan tersebut tepat secara analitis.`;
  }

  const weakNote =
    weakTopics.length > 0
      ? `\n\nCatatan progres Anda: saat ini topik yang perlu diperkuat adalah **${weakTopics.slice(0, 2).join(', ')}**.`
      : '';

  if (mode === 'teacher') {
    return `Saya adalah Mentor Kurikulum Lokal (Mode Guru). Anda dapat menanyakan konsep XAUUSD apa pun dari nol—misalnya:\n• "Apa arti XAUUSD dan spread?"\n• "Bagaimana membaca candlestick dan struktur HH/HL?"\n• "Apa itu Order Block, FVG, dan likuiditas?"\n• "Bagaimana menghitung ukuran posisi risiko 1%?"\n• "Apa dampak CPI, NFP, dan FOMC ke emas?"${weakNote}`;
  }
  if (mode === 'mentor') {
    return `Dalam Mode Mentor, saya ingin melatih cara berpikir analitis Anda. Coba kirimkan **satu skenario atau hipotesis** lengkap dengan: (1) timeframe & struktur yang Anda lihat, (2) area likuiditas/zona, (3) letak invalidasi (SL), dan (4) alasan risikonya.\n\nSaya akan memberikan petunjuk bertahap dan menguji asumsi yang mungkin keliru.${weakNote}`;
  }
  return `Dalam Mode Penguji, tuliskan topik mana yang ingin diuji (contoh: "uji saya tentang risiko", "uji saya tentang SMC", "uji saya tentang NFP/CPI", atau "uji saya tentang struktur pasar"). Saya akan memberikan soal skenario atau hitungan untuk Anda jawab secara analitis.${weakNote}`;
}
