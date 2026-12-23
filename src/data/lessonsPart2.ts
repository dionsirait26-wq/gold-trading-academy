import type { Lesson } from '../types';

export const LESSONS_PART_2: Lesson[] = [
  // LEVEL 4 — FUNDAMENTAL ANALYSIS
  {
    id: 'l4-1',
    levelId: 4,
    order: 1,
    title: 'Federal Reserve, Suku Bunga & FOMC',
    durationMin: 15,
    topicTag: 'The Fed & Suku Bunga',
    objective: 'Memahami peran bank sentral AS (Federal Reserve), rapat FOMC, dan dampak perubahan suku bunga terhadap XAUUSD.',
    conceptExplanation:
      'Federal Reserve (The Fed) adalah bank sentral Amerika Serikat yang mengatur jumlah uang beredar dan suku bunga acuan. Pertemuan kebijakan utamanya disebut FOMC (Federal Open Market Committee), yang diadakan delapan kali setahun. Karena emas fisik tidak memberikan bunga atau dividen (non-yielding asset), perubahan suku bunga AS sangat memengaruhi daya tarik emas.',
    whyItMatters:
      'Teknikal yang rapi sekalipun dapat terlempar jauh dalam hitungan detik saat keputusan suku bunga atau konferensi pers The Fed diumumkan.',
    howItWorks: [
      'Ketika The Fed menaikkan suku bunga (hawkish): bunga deposito/obligasi AS menjadi lebih menarik, sehingga sebagian modal berpindah keluar dari emas → cenderung menekan XAUUSD.',
      'Ketika The Fed memangkas suku bunga atau memberi sinyal pelonggaran (dovish): biaya peluang memegang emas menurun → cenderung mendukung kenaikan XAUUSD.',
      'Pasar sering tidak hanya bereaksi pada keputusan hari ini, tetapi pada ekspektasi arah suku bunga ke depan (forward guidance).',
      'Jika hasil aktual sudah sesuai ekspektasi pasar sebelumnya (priced in), harga kadang justru berbalik arah.',
    ],
    analogy:
      'Bayangkan Anda punya dua pilihan menyimpan uang: lemari besi emas yang aman tapi tidak menghasilkan bunga tahunan, atau bank AS yang aman dan memberi bunga. Jika bunga bank naik dari 1% ke 5%, banyak orang tergoda memindahkan sebagian dana ke bank.',
    visualExampleTitle: 'Rantai Dampak Kebijakan The Fed ke Emas',
    visualDiagramType: 'macro-dxy',
    visualDiagramCaption: 'Hubungan konseptual antara kebijakan suku bunga AS dan daya tarik emas.',
    visualSteps: [
      { label: 'Sikap Hawkish', value: 'Suku Bunga Naik', tone: 'bear' },
      { label: 'Sikap Dovish', value: 'Suku Bunga Turun', tone: 'bull' },
      { label: 'Priced In', value: 'Sesuai Ekspektasi', tone: 'neutral' },
      { label: 'Jadwal FOMC', value: 'Volatilitas Tinggi', tone: 'gold' },
    ],
    commonMistakes: [
      'Beranggapan suku bunga turun pasti langsung membuat emas naik di menit pertama.',
      'Tidak memeriksa kalender ekonomi sebelum berlatih simulasi.',
      'Hanya membaca angka suku bunga tanpa memperhatikan nada pernyataan (dot plot & konferensi pers).',
    ],
    guidedExercise: {
      prompt: 'The Fed mempertahankan suku bunga tetapi dalam pidato FOMC menyatakan inflasi sudah terkendali dan pemangkasan suku bunga mungkin dipercepat. Sentimen apa yang terbentuk untuk emas?',
      steps: [
        'Suku bunga tetap sesuai ekspektasi, sehingga fokus pasar beralih ke pernyataan ke depan.',
        'Sinyal pemangkasan lebih cepat bersifat dovish.',
        'Bias fundamental jangka menengah menjadi cenderung mendukung (bullish) bagi XAUUSD.',
      ],
      expectedInsight: 'Pasar keuangan selalu bergerak berdasarkan perubahan ekspektasi masa depan.',
    },
    independentExercise: {
      prompt: 'Catat perbedaan antara istilah Hawkish dan Dovish beserta contoh dampaknya terhadap emas.',
      checklist: [
        'Definisi Hawkish (fokus menahan inflasi, suku bunga tinggi).',
        'Definisi Dovish (fokus mendukung ekonomi, suku bunga rendah).',
      ],
    },
    knowledgeCheck: {
      question: 'Mengapa ekspektasi kenaikan suku bunga The Fed (hawkish) sering menekan harga emas?',
      options: [
        'Emas tidak membayar bunga, sehingga imbal hasil aset berbunga USD menjadi relatif lebih menarik.',
        'Suku bunga tinggi memperbanyak pasokan emas di dalam tambang secara instan.',
        'Perdagangan emas ditutup sementara saat suku bunga naik.',
        'Dolar AS dilarang digunakan untuk membeli emas.',
      ],
      correctIndex: 0,
      explanation: 'Meningkatnya suku bunga meningkatkan opportunity cost (biaya peluang) untuk menyimpan emas yang tidak menghasilkan imbal hasil bunga.',
    },
  },
  {
    id: 'l4-2',
    levelId: 4,
    order: 2,
    title: 'Inflasi, CPI, dan Non-Farm Payroll (NFP)',
    durationMin: 15,
    topicTag: 'Berita Ekonomi',
    objective: 'Membaca arti rilis data CPI (inflasi) dan NFP (tenaga kerja AS) serta alasan volatilitas tajam di sekitarnya.',
    conceptExplanation:
      'Dua data bulanan yang paling sering menggerakkan XAUUSD adalah CPI (Consumer Price Index) dan NFP (Non-Farm Payroll). CPI mengukur perubahan rata-rata harga barang dan jasa konsumen (inflasi). NFP mengukur penambahan lapangan kerja di luar sektor pertanian di AS. Keduanya menentukan langkah The Fed berikutnya.',
    whyItMatters:
      'Emas sering disebut lindung nilai inflasi dalam jangka panjang, namun dalam jangka pendek angka CPI yang terlalu panas justru bisa membuat emas TURUN karena pasar takut The Fed akan menahan suku bunga tetap tinggi!',
    howItWorks: [
      'CPI lebih tinggi dari perkiraan (inflasi panas) → ekspektasi suku bunga tinggi lebih lama → USD menguat → XAUUSD berisiko tertekan jangka pendek.',
      'NFP jauh lebih kuat dari perkiraan → ekonomi & pasar kerja solid → The Fed tidak terburu-buru memangkas bunga → tekanan bearish pada emas.',
      'NFP jauh lebih lemah dari perkiraan → tanda perlambatan ekonomi → ekspektasi pelonggaran → potensi dorongan bullish emas.',
      'Saat menit rilis, spread sering melebar dan harga bisa melakukan whipsaw (melompat dua arah).',
    ],
    analogy:
      'The Fed seperti dokter yang memantau suhu tubuh (inflasi CPI) dan denyut nadi (tenaga kerja NFP). Jika suhu masih tinggi dan nadi sangat kuat, dokter belum akan mengurangi obat pahit (suku bunga tinggi).',
    visualExampleTitle: 'Membaca Kejutan Data (Actual vs Forecast)',
    visualDiagramType: 'macro-dxy',
    visualDiagramCaption: 'Yang menggerakkan pasar adalah selisih antara angka aktual dan proyeksi (forecast).',
    visualSteps: [
      { label: 'Actual > Forecast', value: 'CPI/NFP Panas', tone: 'bear' },
      { label: 'Actual < Forecast', value: 'Data Melemah', tone: 'bull' },
      { label: 'Revisi Sebelumnya', value: 'Cek Angka Bulan Lalu', tone: 'neutral' },
      { label: 'Risiko Rilis', value: 'Whipsaw & Spread', tone: 'gold' },
    ],
    commonMistakes: [
      'Melihat angka positif saja tanpa membandingkannya dengan Forecast konsensus.',
      'Bingung mengapa inflasi tinggi membuat emas turun dalam hitungan menit.',
      'Mencoba menebak arah tepat 1 menit sebelum rilis NFP.',
    ],
    guidedExercise: {
      prompt: 'Forecast NFP adalah +180 ribu pekerja, tetapi angka Aktual yang rilis hanya +95 ribu pekerja. Apa reaksi awal yang secara teori paling masuk akal?',
      steps: [
        'Bandingkan Aktual (95 ribu) vs Forecast (180 ribu) → jauh lebih lemah.',
        'Pasar menilai tekanan upah dan kekuatan ekonomi mendingin.',
        'Dolar AS cenderung melemah dan XAUUSD berpotensi mendapat dorongan naik.',
      ],
      expectedInsight: 'Selalu bandingkan Aktual vs Forecast dan periksa revisi bulan sebelumnya.',
    },
    independentExercise: {
      prompt: 'Buat daftar 3 alasan mengapa pemula sebaiknya mengamati (bukan mengeksekusi) saat detik rilis berita besar.',
      checklist: [
        'Spread melebar.',
        'Whipsaw dua arah yang menyapu stop loss.',
        'Slippage pada eksekusi harga pasar nyata.',
      ],
    },
    knowledgeCheck: {
      question: 'Mengapa rilis CPI AS yang jauh lebih tinggi dari perkiraan sering menyebabkan XAUUSD turun dalam jangka pendek?',
      options: [
        'Karena pasar mengantisipasi The Fed akan mempertahankan suku bunga tinggi lebih lama, sehingga menguatkan USD.',
        'Karena harga emas dilarang naik saat inflasi terjadi.',
        'Karena CPI hanya mengukur harga kopi.',
        'Karena tidak ada hubungannya dengan ekspektasi kebijakan moneter.',
      ],
      correctIndex: 0,
      explanation: 'Inflasi tinggi memicu ekspektasi kebijakan moneter ketat (hawkish) dari The Fed yang mengangkat USD dan imbal hasil obligasi, menekan emas jangka pendek.',
    },
  },
  {
    id: 'l4-3',
    levelId: 4,
    order: 3,
    title: 'Indeks Dolar (DXY) & Imbal Hasil Treasury (Yields)',
    durationMin: 14,
    topicTag: 'DXY & Yields',
    objective: 'Menggunakan DXY dan imbal hasil obligasi pemerintah AS 10 tahun (US10Y) sebagai kompas konteks makro bagi emas.',
    conceptExplanation:
      'DXY (US Dollar Index) mengukur kekuatan Dolar AS terhadap sekumpulan enam mata uang utama dunia. Treasury Yields (terutama US10Y) mengukur tingkat imbal hasil yang didapat investor saat meminjamkan uang ke pemerintah AS. Keduanya adalah "cermin" penting untuk melihat apakah tekanan pada XAUUSD bersifat sehat atau sekadar anomali.',
    whyItMatters:
      'Melihat grafik XAUUSD sendirian seperti menyetir hanya melihat kap mobil. Memantau DXY dan US10Y membantu Anda melihat cuaca jalanan makro secara menyeluruh.',
    howItWorks: [
      'Umumnya ketika DXY menguat, harga emas dalam USD mendapat tekanan turun.',
      'Imbal hasil riil (Real Yield = Nominal Yield dikurangi ekspektasi inflasi) punya korelasi terbalik historis yang kuat dengan emas.',
      'Ketika US10Y dan DXY sama-sama menembus naik, kenaikan XAUUSD biasanya menghadapi hambatan berat.',
      'Divergensi menarik terjadi saat DXY naik kuat namun XAUUSD menolak turun—ini bisa menandakan permintaan safe haven besar di balik layar.',
    ],
    analogy:
      'DXY dan US10Y adalah arus angin. Anda tetap bisa berlayar melawan angin, tetapi perahu jauh lebih stabil ketika memahami arah dan kekuatan angin makro tersebut.',
    visualExampleTitle: 'Korelasi Konseptual Makro',
    visualDiagramType: 'macro-dxy',
    visualDiagramCaption: 'Kombinasi arah DXY dan US10Y memberikan konteks tambahan sebelum menyusun hipotesis.',
    visualSteps: [
      { label: 'DXY Naik + Yield Naik', value: 'Hambatan Emas', tone: 'bear' },
      { label: 'DXY Turun + Yield Turun', value: 'Dukungan Emas', tone: 'bull' },
      { label: 'DXY Naik, Emas Naik', value: 'Sinyal Safe Haven', tone: 'gold' },
      { label: 'Real Yield', value: 'Nominal − Inflasi', tone: 'neutral' },
    ],
    commonMistakes: [
      'Menyalin arah terbalik DXY secara membabi buta tanpa memeriksa struktur teknikal emas sendiri.',
      'Melupakan peran ketegangan geopolitik dan pembelian emas bank sentral global.',
    ],
    guidedExercise: {
      prompt: 'Anda melihat DXY sedang reli kuat, namun XAUUSD tetap kokoh membentuk Higher Low di atas support besar. Apa yang mungkin sedang terjadi?',
      steps: [
        'Korelasi terbalik standar sedang tidak bekerja.',
        'Periksa kemungkinan adanya faktor lain: ketegangan geopolitik, permintaan bank sentral, atau ketidakpastian fiskal.',
        'Catatan analitis: jangan memaksakan posisi SELL hanya karena DXY naik jika struktur XAUUSD sendiri tetap bullish.',
      ],
      expectedInsight: 'Struktur harga XAUUSD tetap penentu akhir; korelasi makro adalah konteks pendukung.',
    },
    independentExercise: {
      prompt: 'Tuliskan formula sederhana Real Yield dan jelaskan mengapa emas lebih diuntungkan saat Real Yield negatif.',
      checklist: [
        'Real Yield = Suku bunga/Yield obligasi - Inflasi.',
        'Saat Real Yield negatif, menyimpan uang tunai/obligasi kehilangan daya beli sehingga emas menarik.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa itu Real Yield (imbal hasil riil)?',
      options: [
        'Imbal hasil nominal obligasi dikurangi ekspektasi tingkat inflasi.',
        'Keuntungan bersih harian dari paper trading.',
        'Jumlah emas fisik di brankas bank sentral.',
        'Selisih antara harga Bid dan Ask.',
      ],
      correctIndex: 0,
      explanation: 'Real yield mengukur imbal hasil sesungguhnya setelah memperhitungkan erosi inflasi. Real yield rendah/negatif secara historis sering mendukung emas.',
    },
  },
  {
    id: 'l4-4',
    levelId: 4,
    order: 4,
    title: 'Menilai Dampak Berita & Geopolitik pada Emas',
    durationMin: 12,
    topicTag: 'Dampak Berita',
    objective: 'Membangun kerangka berpikir tenang untuk membedakan berita penggerak sementara dari perubahan tren fundamental.',
    conceptExplanation:
      'Emas adalah aset sensitif terhadap berita: mulai dari data inflasi, keputusan bank sentral, pembelian cadangan oleh bank sentral negara berkembang, hingga eskalasi geopolitik. Namun, tidak semua berita mengubah tren utama. Kuncinya adalah membedakan reaksi emosional sesaat (lonjakan berita) dari pergeseran tema makro berkelanjutan.',
    whyItMatters:
      'Bereaksi panik terhadap setiap judul berita sensasional membuat analisis tidak konsisten. Kerangka penilaian membantu Anda tetap objektif.',
    howItWorks: [
      'Lonjakan berita geopolitik sering memicu kenaikan cepat emas sebagai safe haven, namun jika situasi mereda, harga bisa mengoreksi cepat pula.',
      'Tema fundamental jangka panjang (seperti siklus suku bunga atau tren inflasi berbulan-bulan) biasanya lebih bertahan lama.',
      'Sebelum menyusun hipotesis, selalu tanyakan: "Apakah berita ini mengubah ekspektasi suku bunga The Fed atau risiko sistemik global?"',
      'Gabungkan konteks fundamental (arah besar) dengan struktur teknikal (timing dan invalidasi).',
    ],
    analogy:
      'Berita harian seperti gelombang ombak di permukaan, sedangkan siklus kebijakan moneter bank sentral adalah arus pasang-surut samudra.',
    visualExampleTitle: 'Filter Evaluasi Berita Ekonomi',
    visualDiagramType: 'macro-dxy',
    visualDiagramCaption: 'Menyaring kebisingan berita menjadi informasi makro yang relevan.',
    visualSteps: [
      { label: 'Tingkat Tinggi', value: 'FOMC, CPI, NFP', tone: 'gold' },
      { label: 'Geopolitik', value: 'Arus Safe Haven', tone: 'bull' },
      { label: 'Noise Harian', value: 'Efek Sementara', tone: 'neutral' },
      { label: 'Integrasi', value: 'Fundamental + Struktur', tone: 'neutral' },
    ],
    commonMistakes: [
      'Terburu-buru mengambil posisi setelah membaca judul berita media sosial tanpa memeriksa sumber data asli.',
      'Menganggap analisis fundamental dan teknikal saling bertentangan padahal saling melengkapi.',
    ],
    guidedExercise: {
      prompt: 'Sebuah headline media sosial menyebut konflik memanas dan emas sudah melonjak $35 dalam 15 menit. Bagaimana sikap analitis yang sehat?',
      steps: [
        'Verifikasi kebenaran berita melalui sumber kredibel.',
        'Sadarilah bahwa pergerakan emosional awal sudah terjadi (risiko mengejar puncak sangat tinggi).',
        'Amati apakah pasar mempertahankan struktur di area baru atau hanya membentuk sumbu penolakan.',
      ],
      expectedInsight: 'Jangan mengejar lonjakan berita emosional; disiplin risiko selalu lebih penting dari kecepatan klik.',
    },
    independentExercise: {
      prompt: 'Buat daftar periksa pra-analisis berisi 3 pertanyaan makro sebelum memulai simulasi harian.',
      checklist: [
        'Adakah rilis CPI / NFP / FOMC hari ini?',
        'Bagaimana arah DXY & US10Y?',
        'Apakah ada risiko geopolitik mendadak?',
      ],
    },
    knowledgeCheck: {
      question: 'Apa pendekatan paling disiplin saat menghadapi headline berita tak terduga yang sudah membuat XAUUSD melonjak sangat tajam?',
      options: [
        'Verifikasi sumber, hindari mengejar harga impulsif, dan evaluasi ulang struktur serta risiko.',
        'Langsung mengikuti arah lonjakan dengan risiko sebesar mungkin.',
        'Menghapus semua stop loss agar tidak tersentuh.',
        'Membuka posisi berlawanan arah secara acak.',
      ],
      correctIndex: 0,
      explanation: 'Menghindari pengejaran emosional dan mengecek validasi berita serta risiko mencegah kerugian akibat lonjakan sementara.',
    },
  },

  // LEVEL 5 — RISK MANAGEMENT
  {
    id: 'l5-1',
    levelId: 5,
    order: 1,
    title: 'Risiko Finansial & Rasio Risk-to-Reward (R:R)',
    durationMin: 14,
    topicTag: 'Risk-to-Reward',
    objective: 'Memahami mengapa pengelolaan risiko jauh lebih menentukan kelangsungan belajar daripada mencari akurasi 100%.',
    conceptExplanation:
      'Tidak ada strategi yang menang 100% setiap saat. Oleh karena itu, inti dari kemampuan analitis profesional adalah manajemen risiko. Risk-to-Reward Ratio (R:R) membandingkan berapa banyak yang bersedia Anda risikokan (jarak Entry ke Stop Loss) terhadap potensi imbal hasil realistis (jarak Entry ke Take Profit).',
    whyItMatters:
      'Dengan R:R 1:2, secara matematis Anda bahkan bisa benar hanya 40% dari total percobaan dan tetap memiliki hasil simulasi positif!',
    howItWorks: [
      'Risiko (1R) = |Entry − Stop Loss|.',
      'Reward = |Take Profit − Entry|.',
      'R:R = Reward ÷ Risiko. Contoh: Risiko $10, Target $25 → R:R = 1:2,5.',
      'Target Take Profit tidak boleh dikarang hanya demi mempercantik R:R; target harus realistis berdasarkan struktur/likuiditas grafik.',
    ],
    analogy:
      'Bayangkan permainan lempar koin: jika tebakan salah Anda rugi Rp10.000 tetapi jika benar Anda mendapat Rp25.000 (R:R 1:2,5), Anda tidak perlu selalu benar untuk unggul secara statistik.',
    visualExampleTitle: 'Perbandingan Rasio Risiko & Target',
    visualDiagramType: 'risk-reward',
    visualDiagramCaption: 'Ilustrasi hubungan matematis antara R:R dan win rate impas (break-even).',
    visualSteps: [
      { label: 'R:R 1:1', value: 'Impas Win Rate 50%', tone: 'neutral' },
      { label: 'R:R 1:2', value: 'Impas Win Rate 33,3%', tone: 'bull' },
      { label: 'R:R 1:3', value: 'Impas Win Rate 25%', tone: 'gold' },
      { label: 'R:R 2:1 (Buruk)', value: 'Butuh Win Rate 66,7%', tone: 'bear' },
    ],
    commonMistakes: [
      'Menjauhkan Take Profit ke area tak masuk akal hanya supaya terlihat 1:5 di kalkulator.',
      'Menggeser Stop Loss lebih jauh saat harga mendekatinya karena tidak mau menerima kesalahan.',
      'Mengukur profit dalam dolar mentah tanpa menormalkannya ke satuan R.',
    ],
    guidedExercise: {
      prompt: 'Rencana simulasi BUY XAUUSD: Entry 2.350, Stop Loss 2.342, Take Profit 2.370. Berapakah rasio R:R-nya?',
      steps: [
        'Jarak Risiko = 2.350 - 2.342 = $8.',
        'Jarak Target = 2.370 - 2.350 = $20.',
        'R:R = 20 ÷ 8 = 2,5 → rasio 1:2,5.',
      ],
      expectedInsight: 'Selalu hitung R:R SEBELUM memutuskan masuk ke skenario simulasi.',
    },
    independentExercise: {
      prompt: 'Gunakan halaman Simulasi untuk menguji tiga kombinasi Entry, SL, dan TP yang berbeda dan perhatikan perubahan rasio R:R.',
      checklist: [
        'Uji 1 skenario R:R 1:1,5.',
        'Uji 1 skenario R:R 1:2,5.',
        'Pastikan SL berada di titik invalidasi struktur.',
      ],
    },
    knowledgeCheck: {
      question: 'Dengan rasio Risk-to-Reward 1:2 (setiap profit = 2× risiko), berapakah win rate minimum untuk mencapai titik impas (sebelum biaya spread)?',
      options: ['Sekitar 33,3%', 'Minimal 75%', 'Minimal 90%', 'Minimal 50%'],
      correctIndex: 0,
      explanation: 'Rumus win rate impas = 1 ÷ (1 + R). Untuk R = 2, maka 1 ÷ 3 = 33,3%.',
    },
  },
  {
    id: 'l5-2',
    levelId: 5,
    order: 2,
    title: 'Konsep Ukuran Posisi (Position Sizing)',
    durationMin: 15,
    topicTag: 'Position Sizing',
    objective: 'Menghitung ukuran posisi edukasi (troy ounce / ekuivalen lot) agar kerugian maksimal tetap terkendali di persentase tetap.',
    conceptExplanation:
      'Position sizing adalah jembatan antara risiko persen (misalnya 1% dari saldo virtual) dan jarak stop loss di grafik. Pada XAUUSD, 1 lot standar setara 100 troy ounce (setiap pergerakan harga $1 bernilai $100). Dengan menghitung ukuran posisi secara dinamis, kerugian Anda akan selalu terkendali sama (misal $100) baik saat stop loss berjarak $5 maupun $20.',
    whyItMatters:
      'Kesalahan paling fatal pemula adalah memakai ukuran lot yang sama setiap saat tanpa memedulikan seberapa lebar stop loss-nya. Ini menyebabkan satu kekalahan besar bisa menghapus sepuluh kemenangan kecil.',
    howItWorks: [
      'Langkah 1: Tentukan Risiko ($) = Saldo Virtual × (% Risiko ÷ 100). Contoh: $10.000 × 1% = $100.',
      'Langkah 2: Ukur Jarak SL ($) = |Entry − Stop Loss|. Contoh: |2.350 − 2.340| = $10.',
      'Langkah 3: Ukuran Posisi (troy ounce) = Risiko ($) ÷ Jarak SL ($). Contoh: $100 ÷ $10 = 10 oz (ekuivalen 0,10 lot standar).',
      'Saat SL lebih lebar (misal $20), ukuran posisi otomatis mengecil menjadi 5 oz agar risiko tetap $100!',
    ],
    analogy:
      'Sama seperti menyesuaikan kecepatan mobil di jalan licin. Saat jarak pandang sempit (risiko grafik lebar), Anda mengurangi gas (ukuran posisi), bukan memaksa melaju konstan.',
    visualExampleTitle: 'Rumus Emas Position Sizing XAUUSD',
    visualDiagramType: 'risk-reward',
    visualDiagramCaption: 'Menjaga risiko tetap konstan dalam persen terlepas dari lebar stop loss.',
    visualSteps: [
      { label: 'Saldo × Risiko %', value: '$10.000 × 1% = $100', tone: 'neutral' },
      { label: 'Jarak SL $10', value: 'Ukuran = 10 oz', tone: 'bull' },
      { label: 'Jarak SL $20', value: 'Ukuran = 5 oz', tone: 'gold' },
      { label: 'Hasil Maks. Rugi', value: 'Tetap $100 (1R)', tone: 'bear' },
    ],
    commonMistakes: [
      'Mengubah risiko ke 10% atau 20% saat merasa "sangat yakin" pada satu skenario.',
      'Memilih ukuran posisi dulu, baru mencari di mana harus menaruh stop loss.',
      'Melupakan bahwa emas bergerak jauh lebih cepat per poin daripada kebanyakan pasangan mata uang utama.',
    ],
    guidedExercise: {
      prompt: 'Saldo virtual $5.000, batas risiko 1%, Entry 2.360, Stop Loss 2.350. Berapa maksimal troy ounce posisi edukasi Anda?',
      steps: [
        'Risiko ($) = $5.000 × 1% = $50.',
        'Jarak SL = 2.360 - 2.350 = $10.',
        'Ukuran posisi = $50 ÷ $10 = 5 troy ounce (0,05 lot standar ekuivalen).',
      ],
      expectedInsight: 'Stop loss selalu ditentukan oleh logika struktur terlebih dahulu, baru ukuran posisi dihitung menyesuaikan.',
    },
    independentExercise: {
      prompt: 'Hitung ukuran posisi jika saldo $10.000, risiko 0,5%, dan jarak Stop Loss $25.',
      checklist: [
        'Risiko ($) = $50.',
        'Ukuran posisi = $50 ÷ $25 = 2 troy ounce (0,02 lot ekuivalen).',
      ],
    },
    knowledgeCheck: {
      question: 'Saldo virtual $10.000 dengan batas risiko 1%. Jika jarak Stop Loss adalah $20 (dari 2.350 ke 2.330), berapakah ukuran posisi yang tepat?',
      options: ['5 troy ounce (ekuivalen 0,05 lot)', '10 troy ounce (ekuivalen 0,10 lot)', '50 troy ounce (ekuivalen 0,50 lot)', '100 troy ounce (ekuivalen 1,00 lot)'],
      correctIndex: 0,
      explanation: 'Risiko = 1% × $10.000 = $100. Ukuran = $100 ÷ $20 = 5 troy ounce.',
    },
  },
  {
    id: 'l5-3',
    levelId: 5,
    order: 3,
    title: 'Drawdown, Probabilitas & Ekspektasi Matematis',
    durationMin: 15,
    topicTag: 'Probabilitas & Drawdown',
    objective: 'Memahami sifat asimetris drawdown dan cara menghitung expectancy sebuah pendekatan analitis.',
    conceptExplanation:
      'Drawdown adalah persentase penurunan modal dari titik puncak tertinggi ke titik terendah berikutnya. Hal yang mengejutkan banyak pemula adalah matematika pemulihan drawdown bersifat ASIMETRIS: kehilangan 50% membutuhkan keuntungan 100% hanya untuk kembali impas! Sementara itu, Expectancy mengukur rata-rata hasil matematis per satu percobaan dalam jangka panjang.',
    whyItMatters:
      'Memahami drawdown membantu Anda tidak meremehkan kekalahan beruntun (losing streak). Bahkan strategi bagus pun secara statistik dapat mengalami 5–7 kali kalah beruntun dalam 100 percobaan.',
    howItWorks: [
      'Rugi 10% → butuh +11,1% untuk pulih.',
      'Rugi 25% → butuh +33,3% untuk pulih.',
      'Rugi 50% → butuh +100% untuk pulih.',
      'Expectancy = (Win Rate × Rata-rata Win) − (Loss Rate × Rata-rata Loss). Jika positif, pendekatan memiliki keunggulan matematis.',
    ],
    analogy:
      'Jika Anda berdiri di lantai 10 lalu turun 50% ke lantai 5, Anda tidak cukup naik 50% dari lantai 5 (itu hanya sampai lantai 7,5); Anda harus mendaki 100% tinggi lantai 5 untuk kembali ke lantai 10.',
    visualExampleTitle: 'Asimetri Drawdown & Expectancy',
    visualDiagramType: 'expectancy',
    visualDiagramCaption: 'Semakin dalam drawdown, semakin curam usaha pemulihannya.',
    visualSteps: [
      { label: 'Drawdown 10%', value: 'Pulih +11,1%', tone: 'bull' },
      { label: 'Drawdown 20%', value: 'Pulih +25,0%', tone: 'gold' },
      { label: 'Drawdown 50%', value: 'Pulih +100%', tone: 'bear' },
      { label: 'Expectancy Positif', value: 'Keunggulan Jangka Panjang', tone: 'neutral' },
    ],
    commonMistakes: [
      'Menilai kehebatan strategi hanya dari 3 atau 5 transaksi terakhir.',
      'Berpikir menang 80% pasti menguntungkan padahal 1 kekalahan menghapus 5 kemenangan.',
      'Menggandakan ukuran risiko saat sedang dalam drawdown (martingale).',
    ],
    guidedExercise: {
      prompt: 'Strategi simulasi memiliki win rate 40%, rata-rata profit $200, dan rata-rata rugi $100. Hitung expectancy per trade!',
      steps: [
        'Win rate = 0,40; Loss rate = 0,60.',
        'Expectancy = (0,40 × 200) − (0,60 × 100) = 80 − 60 = +$20 per trade.',
        'Kesimpulan: walaupun kalah lebih sering daripada menang, strategi ini bernilai positif secara matematis.',
      ],
      expectedInsight: 'Fokus pada nilai harapan (expectancy), bukan sekadar ego ingin selalu benar (win rate tinggi).',
    },
    independentExercise: {
      prompt: 'Cek halaman Analitik Performa setelah melakukan minimal 2 simulasi tertutup untuk melihat perhitungan otomatis Expectancy dan Max Drawdown.',
      checklist: [
        'Pahami arti nilai R rata-rata.',
        'Bandingkan rata-rata win dengan rata-rata loss.',
      ],
    },
    knowledgeCheck: {
      question: 'Jika sebuah akun simulasi mengalami penurunan (drawdown) sebesar 50% dari puncaknya, berapa persen kenaikan yang diperlukan untuk kembali ke saldo awal?',
      options: ['100%', '50%', '25%', '75%'],
      correctIndex: 0,
      explanation: 'Dari $10.000 turun 50% menjadi $5.000. Untuk kembali ke $10.000 dari $5.000 dibutuhkan kenaikan $5.000, yaitu 100%.',
    },
  },
  {
    id: 'l5-4',
    levelId: 5,
    order: 4,
    title: 'Jurnal Trading & Pencegahan Overtrading',
    durationMin: 12,
    topicTag: 'Jurnal & Disiplin',
    objective: 'Membangun kebiasaan dokumentasi hipotesis analitis dan mengenali tanda-tanda overtrading.',
    conceptExplanation:
      'Jurnal trading adalah cermin objektif seorang analis. Tanpa catatan tertulis, otak manusia cenderung mengingat kemenangan dan merasionalisasi kesalahan. Overtrading terjadi ketika seseorang membuka terlalu banyak skenario tanpa alasan struktural yang jelas—sering didorong rasa bosan, FOMO, atau dorongan balas dendam.',
    whyItMatters:
      'Peningkatan keterampilan analitis tidak terjadi dari berapa kali Anda menekan tombol beli/jual, melainkan dari kualitas tinjauan ulang terhadap hipotesis dan kesalahan asumsi Anda.',
    howItWorks: [
      'Catat kondisi pasar, timeframe, hipotesis, struktur, alasan keputusan, dan evaluasi risiko sebelum/saat simulasi.',
      'Setelah selesai, isi refleksi jujur: Apa yang saya pahami? Asumsi apa yang keliru? Apa yang perlu diselidiki selanjutnya?',
      'Pasang batas maksimum skenario simulasi harian (misalnya maksimal 2 analisis fokus per hari).',
      'Evaluasi konsistensi jurnal di halaman Analitik Performa.',
    ],
    analogy:
      'Pilot profesional selalu menulis logbook penerbangan dan mengecek checklist sebelum lepas landas, bahkan setelah ribuan jam terbang. Jurnal adalah logbook Anda.',
    visualExampleTitle: 'Siklus Perbaikan Berkelanjutan',
    visualDiagramType: 'psychology-loop',
    visualDiagramCaption: 'Jurnal mengubah pengalaman acak menjadi data pembelajaran terukur.',
    visualSteps: [
      { label: '1. Hipotesis', value: 'Tulis Sebelum Aksi', tone: 'neutral' },
      { label: '2. Simulasi', value: 'Eksekusi Terukur', tone: 'gold' },
      { label: '3. Refleksi', value: 'Cek Asumsi Salah', tone: 'bear' },
      { label: '4. Perbaikan', value: 'Aturan Lebih Tajam', tone: 'bull' },
    ],
    commonMistakes: [
      'Hanya mencatat profit dan rugi tanpa mencatat alasan analitisnya.',
      'Mengisi jurnal sekali sebulan berdasarkan ingatan yang sudah bias.',
      'Membuka 10 simulasi sekaligus hanya karena bosan menunggu konfirmasi.',
    ],
    guidedExercise: {
      prompt: 'Mengapa menuliskan "Alasan Hipotesis" sebelum mengetahui hasil simulasi sangat penting?',
      steps: [
        'Mencegah hindsight bias (merasa "tahu dari awal" setelah melihat hasil).',
        'Memungkinkan Anda menguji apakah proses benar namun hasil kebetulan rugi, atau proses salah namun kebetulan untung.',
      ],
      expectedInsight: 'Kualitas belajar ditentukan oleh kejujuran membedah proses, bukan menutupi kesalahan.',
    },
    independentExercise: {
      prompt: 'Buka halaman Jurnal Trading dan simpan 1 catatan refleksi lengkap dari skenario simulasi pertama Anda.',
      checklist: [
        'Isi ketiga pertanyaan refleksi.',
        'Beri rating disiplin yang jujur (1–5).',
      ],
    },
    knowledgeCheck: {
      question: 'Apa tanda paling jelas bahwa seseorang sedang mengalami overtrading?',
      options: [
        'Membuka banyak posisi beruntun di luar rencana hanya karena bosan, FOMO, atau ingin cepat mengembalikan kerugian.',
        'Melewatkan hari tertentu karena tidak ada struktur pasar yang memenuhi kriteria.',
        'Mencatat evaluasi kesalahan secara rutin di jurnal.',
        'Membatasi risiko per simulasi di angka 1%.',
      ],
      correctIndex: 0,
      explanation: 'Overtrading ditandai oleh transaksi berlebihan tanpa dasar rencana yang jelas, biasanya dipicu dorongan emosional.',
    },
  },

  // LEVEL 6 — STRATEGY DEVELOPMENT
  {
    id: 'l6-1',
    levelId: 6,
    order: 1,
    title: 'Menyusun Hipotesis Trading Berbasis Aturan',
    durationMin: 14,
    topicTag: 'Pengembangan Strategi',
    objective: 'Mengubah ide kabur menjadi hipotesis analitis yang spesifik dan dapat diuji (if-then rules).',
    conceptExplanation:
      'Hipotesis trading bukanlah "saya rasa emas akan naik". Hipotesis yang dapat diuji berbunyi: "Jika pada H4 struktur sedang uptrend dan di H1 terjadi sweep Sell-Side Liquidity diikuti Bullish CHoCH, maka saya mengamati potensi menuju area BSL terdekat dengan invalidasi di bawah swing low sweep." Semakin objektif aturannya, semakin mudah diuji.',
    whyItMatters:
      'Aturan yang kabur membuat Anda tidak pernah tahu apakah strategi itu gagal atau hanya suasana hati Anda yang berubah-ubah setiap hari.',
    howItWorks: [
      'Tentukan Konteks Pasar (kapan strategi boleh dipakai & kapan harus libur).',
      'Tentukan Kondisi Pemicu (konfirmasi objektif yang wajib terlihat).',
      'Tentukan Invalidasi (kapan hipotesis resmi salah).',
      'Tentukan Target & Manajemen Risiko yang konsisten.',
    ],
    analogy:
      'Seperti resep ilmiah di laboratorium: jika bahan, takaran, dan suhu tidak ditulis jelas, percobaan tidak pernah bisa diulang atau diverifikasi orang lain.',
    visualExampleTitle: 'Kerangka Hipotesis If–Then',
    visualDiagramType: 'expectancy',
    visualDiagramCaption: 'Empat komponen wajib agar sebuah ide layak disebut hipotesis strategi.',
    visualSteps: [
      { label: '1. Konteks', value: 'Kondisi Tren/Sesi', tone: 'neutral' },
      { label: '2. Pemicu', value: 'Sinyal Objektif', tone: 'gold' },
      { label: '3. Invalidasi', value: 'Batas Salah (SL)', tone: 'bear' },
      { label: '4. Target', value: 'Likuiditas/S&R', tone: 'bull' },
    ],
    commonMistakes: [
      'Membuat aturan yang tidak terukur seperti "tunggu sampai candle terlihat bagus".',
      'Menambahkan terlalu banyak syarat sehingga aturan saling bertentangan.',
    ],
    guidedExercise: {
      prompt: 'Ubah kalimat kabur "Saya mau beli emas saat murah" menjadi 1 hipotesis terukur!',
      steps: [
        'Definisikan "murah": harga berada di bawah 50% (Discount) ayunan naik H4 dan masuk zona Demand segar.',
        'Definisikan konfirmasi: muncul penutupan Bullish CHoCH di M15.',
        'Definisikan invalidasi: stop loss di bawah zona Demand.',
      ],
      expectedInsight: 'Semakin terukur sebuah hipotesis, semakin mudah mengevaluasinya dengan data.',
    },
    independentExercise: {
      prompt: 'Tuliskan 1 hipotesis strategi sederhana Anda dengan 4 komponen (Konteks, Pemicu, Invalidasi, Target).',
      checklist: [
        'Dapat dipahami tanpa tafsir ganda.',
        'Mencantumkan batas risiko 1% atau kurang.',
      ],
    },
    knowledgeCheck: {
      question: 'Mengapa hipotesis trading harus ditulis dengan kriteria yang spesifik dan objektif?',
      options: [
        'Agar dapat diuji secara konsisten dan dievaluasi secara jujur tanpa pengaruh bias emosi.',
        'Agar terlihat rumit di mata orang lain.',
        'Agar bisa menjamin 100% kemenangan.',
        'Agar tidak perlu memakai stop loss.',
      ],
      correctIndex: 0,
      explanation: 'Aturan yang objektif memungkinkan backtesting yang konsisten serta memisahkan kesalahan strategi dari kesalahan disiplin.',
    },
  },
  {
    id: 'l6-2',
    levelId: 6,
    order: 2,
    title: 'Menggabungkan Konsep Teknikal (Confluence)',
    durationMin: 13,
    topicTag: 'Confluence',
    objective: 'Menggabungkan struktur, zona reaksi, dan likuiditas tanpa terjebak kelumpuhan analisis (analysis paralysis).',
    conceptExplanation:
      'Confluence berarti bertemunya beberapa bukti independen di satu area harga yang sama. Misalnya, zona Demand segar yang sekaligus bertepatan dengan Fibonacci 61,8% dan muncul tepat setelah sapuan likuiditas. Namun hati-hati: menumpuk 10 indikator yang sama sebenarnya hanya mengulang satu informasi yang sama (redundansi).',
    whyItMatters:
      'Confluence sejati datang dari dimensi berbeda: Arah (Struktur/Makro) + Lokasi (S&R/OB/FVG) + Momentum/Pemicu (Liquidity Sweep/CHoCH) + Waktu (Sesi).',
    howItWorks: [
      'Gunakan maksimal 3–4 bukti dari kategori yang berbeda.',
      'Jika semua bukti selaras, buat rencana risiko terukur.',
      'Jika bukti utama saling bertentangan (misal H4 kuat turun, tapi Anda ingin membeli hanya karena 1 candle hijau M15), keputusan terbaik adalah menunggu.',
    ],
    analogy:
      'Seorang detektif lebih memercayai 3 petunjuk dari sumber berbeda (sidik jari, rekaman waktu, saksi mata) dibandingkan mendengar 10 orang mengulangi gosip yang sama.',
    visualExampleTitle: 'Empat Lapisan Confluence Sehat',
    visualDiagramType: 'trend-structure',
    visualDiagramCaption: 'Pilih bukti dari sudut pandang berbeda, bukan mengulang indikator sejenis.',
    visualSteps: [
      { label: 'Lapisan 1: Arah', value: 'Struktur HTF / Makro', tone: 'neutral' },
      { label: 'Lapisan 2: Lokasi', value: 'S&R / OB / Fib', tone: 'gold' },
      { label: 'Lapisan 3: Pemicu', value: 'Sweep + CHoCH', tone: 'bull' },
      { label: 'Lapisan 4: Risiko', value: 'R:R Realistis', tone: 'bear' },
    ],
    commonMistakes: [
      'Menganggap 5 osilator yang semuanya mengukur momentum sebagai 5 konfirmasi independen.',
      'Menumpuk terlalu banyak garis hingga takut mengambil keputusan simulasi.',
    ],
    guidedExercise: {
      prompt: 'Apakah RSI dan Stochastic yang sama-sama overbought di satu grafik bisa dianggap 2 bukti independen yang kuat?',
      steps: [
        'Keduanya dihitung dari data harga penutupan terbaru untuk mengukur momentum kejenuhan.',
        'Mereka saling tumpang tindih (redundant), bukan bukti dari dimensi berbeda.',
        'Lebih sehat menggabungkan 1 alat struktur + 1 lokasi zona + 1 konteks risiko.',
      ],
      expectedInsight: 'Kualitas confluence berasal dari keragaman sudut pandang analitis.',
    },
    independentExercise: {
      prompt: 'Susun checklist confluence pribadi maksimal 4 poin untuk sesi latihan Anda.',
      checklist: [
        'Cantumkan 1 poin arah.',
        'Cantumkan 1 poin lokasi.',
        'Cantumkan 1 poin pemicu & 1 poin risiko.',
      ],
    },
    knowledgeCheck: {
      question: 'Manakah contoh confluence yang paling sehat dan tidak redundan?',
      options: [
        'Struktur H4 uptrend + zona Demand berimpit Fibonacci 61,8% + konfirmasi sweep SSL dan CHoCH.',
        'Lima indikator moving average yang ditaruh bersamaan tanpa melihat struktur harga.',
        'Membeli karena warna candle terakhir kebetulan hijau.',
        'Mengandalkan tebakan dari media sosial.',
      ],
      correctIndex: 0,
      explanation: 'Menggabungkan arah struktur, lokasi nilai (Demand/Fib), dan pemicu (sweep/CHoCH) memberikan bukti dari kategori yang berbeda.',
    },
  },
  {
    id: 'l6-3',
    levelId: 6,
    order: 3,
    title: 'Backtesting Historis yang Jujur & Bebas Bias',
    durationMin: 15,
    topicTag: 'Backtesting',
    objective: 'Belajar menguji aturan pada data historis tanpa terjebak cherry-picking, hindsight bias, dan overfitting.',
    conceptExplanation:
      'Backtesting adalah proses menguji hipotesis menggunakan grafik masa lalu secara berurutan (candle demi candle) seolah Anda belum tahu kelanjutannya. Tujuannya bukan membuktikan Anda pintar, melainkan mencari kelemahan strategi Anda sendiri sebelum berhadapan dengan ketidakpastian.',
    whyItMatters:
      'Banyak strategi tampak spektakuler saat dilihat ke belakang karena mata kita secara alami memilih contoh yang berhasil dan mengabaikan contoh yang gagal.',
    howItWorks: [
      'Gunakan sampel cukup besar (setidaknya 30–50 contoh aturan konsisten) dalam berbagai kondisi pasar.',
      'Catat SEMUA setup yang memenuhi syarat, termasuk yang berakhir mengenai Stop Loss.',
      'Hindari overfitting: jangan menambahkan 12 pengecualian aneh hanya agar grafik masa lalu tampak mulus.',
      'Ingat: hasil historis/simulasi tidak menjamin kinerja serupa di masa depan.',
    ],
    analogy:
      'Menguji mobil baru di jalanan lurus saja saat cuaca cerah tidak cukup. Anda harus mengujinya di jalan menanjak, hujan, dan tikungan tajam agar tahu batas kemampuannya.',
    visualExampleTitle: 'Checklist Backtesting Bebas Bias',
    visualDiagramType: 'expectancy',
    visualDiagramCaption: 'Menjaga objektivitas saat menguji hipotesis pada data masa lalu.',
    visualSteps: [
      { label: 'Tanpa Mengintip', value: 'Candle per Candle', tone: 'neutral' },
      { label: 'Catat Semua', value: 'Termasuk Loss', tone: 'bear' },
      { label: 'Sampel Variatif', value: 'Trend & Range', tone: 'gold' },
      { label: 'Ukur Statistik', value: 'Expectancy & DD', tone: 'bull' },
    ],
    commonMistakes: [
      'Cherry-picking: hanya menyimpan tangkapan layar contoh yang menang.',
      'Menggeser garis di masa lalu agar seolah tersentuh sempurna.',
      'Langsung menyimpulkan strategi buruk hanya karena 3 percobaan pertama gagal.',
    ],
    guidedExercise: {
      prompt: 'Mengapa seseorang yang menemukan strategi dengan win rate 95% dari 10 sampel pilihan justru harus curiga?',
      steps: [
        'Ukuran sampel 10 terlalu kecil secara statistik.',
        'Angka setinggi itu sangat mungkin berasal dari bias pemilihan (cherry-picking) atau overfitting.',
        'Uji ulang pada minimal 30–50 sampel berurutan tanpa memilih-milih.',
      ],
      expectedInsight: 'Hasil backtest yang realistis dan tahan uji jauh lebih berharga daripada angka fantastis semu.',
    },
    independentExercise: {
      prompt: 'Tulis 3 aturan kejujuran pribadi Anda saat melakukan pengujian grafik historis.',
      checklist: [
        'Jangan melompati kekalahan.',
        'Perhitungkan perkiraan spread.',
        'Uji minimal di 2 kondisi pasar berbeda.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa yang dimaksud dengan overfitting dalam pengujian strategi?',
      options: [
        'Menyesuaikan aturan secara berlebihan agar cocok sempurna dengan data masa lalu, sehingga gagal saat kondisi pasar berubah.',
        'Memakai ukuran risiko terlalu kecil.',
        'Menulis jurnal terlalu rapi.',
        'Membaca grafik pada timeframe H4.',
      ],
      correctIndex: 0,
      explanation: 'Overfitting terjadi ketika strategi dihafalkan pada kebisingan masa lalu dengan terlalu banyak filter khusus, sehingga tidak tangguh pada data baru.',
    },
  },
  {
    id: 'l6-4',
    levelId: 6,
    order: 4,
    title: 'Mengevaluasi Kondisi Pasar & Strategi Tidak Andal',
    durationMin: 14,
    topicTag: 'Evaluasi Strategi',
    objective: 'Mengenali kapan strategi tren harus diistirahatkan di pasar sideways dan mewaspadai klaim strategi yang tidak realistis.',
    conceptExplanation:
      'Tidak ada satu metode yang cocok untuk semua cuaca pasar. Strategi breakout/tren bersinar saat XAUUSD sedang ekspansi tajam, tetapi mengalami banyak sinyal palsu saat pasar berkonsolidasi sempit. Mengenali kondisi pasar saat ini membantu Anda menghindari penggunaan alat yang salah.',
    whyItMatters:
      'Banyak pemula membuang strategi bagus hanya karena memakainya saat pasar sedang sideways, atau sebaliknya tertipu klaim "strategi anti-loss 99%".',
    howItWorks: [
      'Kondisi Trending: struktur HH/HL atau LH/LL rapi, ekspansi impulsif jelas → fokus kelanjutan tren & pullback.',
      'Kondisi Ranging/Choppy: sumbu bolak-balik di dua arah, garis tengah tidak jelas → kurangi frekuensi atau tunggu breakout valid.',
      'Waspadai strategi yang tidak andal: tidak punya stop loss, mengandalkan martingale (menggandakan ukuran saat kalah), atau menjanjikan profit pasti.',
    ],
    analogy:
      'Membawa payung besar di cuaca cerah sangat merepotkan, dan memakai kacamata hitam saat badai malam berbahaya. Setiap alat punya kondisi kerjanya sendiri.',
    visualExampleTitle: 'Tanda Bahaya Strategi Rapuh',
    visualDiagramType: 'risk-reward',
    visualDiagramCaption: 'Pahami perbedaan strategi berbasis probabilitas vs metode berisiko hancur total.',
    visualSteps: [
      { label: 'Tanpa Stop Loss', value: 'Risiko Tak Terbatas', tone: 'bear' },
      { label: 'Martingale', value: 'Ledakan Drawdown', tone: 'bear' },
      { label: 'Klaim Pasti Untung', value: 'Tidak Realistis', tone: 'gold' },
      { label: 'Strategi Sehat', value: 'Risiko Terukur', tone: 'bull' },
    ],
    commonMistakes: [
      'Berganti strategi setiap minggu setiap kali mengalami dua kekalahan beruntun.',
      'Terpikat klaim akurasi ajaib yang menyembunyikan risiko drawdown besar.',
    ],
    guidedExercise: {
      prompt: 'Sebuah strategi mengklaim win rate 92% tetapi tidak pernah memasang Stop Loss dan melipatgandakan posisi saat rugi. Apa diagnosis Anda?',
      steps: [
        'Kemenangan kecil sering didapat hanya karena menahan posisi rugi hingga kembali.',
        'Begitu XAUUSD bergerak satu arah tajam $80–$120 tanpa koreksi, seluruh saldo berisiko habis sekaligus.',
        'Kesimpulan: metode ini sangat rapuh dan tidak memiliki manajemen risiko yang sehat.',
      ],
      expectedInsight: 'Selalu tanyakan: "Apa skenario terburuk yang dapat menghancurkan strategi ini?"',
    },
    independentExercise: {
      prompt: 'Tinjau kembali seluruh skenario yang pernah Anda catat di Simulasi: berapa persen yang terjadi di pasar trending vs ranging?',
      checklist: [
        'Identifikasi kondisi mana yang paling Anda pahami.',
        'Identifikasi kondisi mana yang sebaiknya Anda hindari sementara.',
      ],
    },
    knowledgeCheck: {
      question: 'Manakah ciri strategi yang paling tidak andal dan sangat berisiko?',
      options: [
        'Tidak menggunakan batas risiko (Stop Loss) dan terus melipatgandakan ukuran posisi saat kalah.',
        'Membatasi risiko 1% per simulasi dengan jurnal teratur.',
        'Menerima bahwa kerugian kecil adalah bagian normal dari probabilitas.',
        'Menghindari transaksi saat pasar tidak memenuhi kriteria.',
      ],
      correctIndex: 0,
      explanation: 'Menghilangkan stop loss dan menerapkan martingale menyembunyikan risiko kerugian katastrofik yang dapat menghabiskan seluruh saldo.',
    },
  },

  // LEVEL 7 — TRADING PSYCHOLOGY AND FINAL ASSESSMENT
  {
    id: 'l7-1',
    levelId: 7,
    order: 1,
    title: 'Disiplin Emosional & Pengambilan Keputusan Tenang',
    durationMin: 14,
    topicTag: 'Psikologi Trading',
    objective: 'Mengenali bias psikologis utama (FOMO, takut rugi, serakah, overconfidence) dan cara mengelolanya.',
    conceptExplanation:
      'Mengapa banyak orang paham teori teknikal tetapi tetap melakukan kesalahan yang sama berulang kali? Jawabannya ada di psikologi manusia. Otak kita berevolusi untuk menghindari bahaya fisik secara cepat, bukan untuk berpikir dalam probabilitas statistik. Ketakutan membuat orang menutup posisi benar terlalu cepat, sementara keserakahan dan FOMO membuat orang mengejar harga tanpa rencana.',
    whyItMatters:
      'Pengambilan keputusan terbaik terjadi ketika aturan tertulis dijalankan secara tenang sebelum dan selama analisis berlangsung, bukan saat emosi memuncak.',
    howItWorks: [
      'FOMO (Fear of Missing Out): mengejar harga yang sudah melesat jauh karena takut ketinggalan peluang.',
      'Overconfidence: setelah beberapa kali benar, merasa kebal risiko lalu menaikkan persentase risiko secara serampangan.',
      'Loss Aversion: rasa sakit akibat rugi $100 terasa lebih berat daripada rasa senang untung $100, memicu penolakan mengakui kesalahan.',
      'Checklist pra-keputusan membantu memperlambat impuls reaktif menjadi proses rasional.',
    ],
    analogy:
      'Seorang ahli bedah yang berpengalaman tidak beroperasi berdasarkan kepanikan; ia bernapas tenang dan mengikuti prosedur standar bahkan ketika situasi ruang operasi menegangkan.',
    visualExampleTitle: 'Siklus Emosi vs Keputusan Rasional',
    visualDiagramType: 'psychology-loop',
    visualDiagramCaption: 'Menyadari pemicu emosi lebih awal memungkinkan Anda kembali ke proses tertulis.',
    visualSteps: [
      { label: 'FOMO', value: 'Kejar Harga Telat', tone: 'bear' },
      { label: 'Overconfidence', value: 'Abaikan Batas Risiko', tone: 'gold' },
      { label: 'Sabar & Checklist', value: 'Tunggu Konfirmasi', tone: 'bull' },
      { label: 'Kesadaran Diri', value: 'Jeda Saat Lelah', tone: 'neutral' },
    ],
    commonMistakes: [
      'Berpikir disiplin akan otomatis muncul tanpa latihan tertulis.',
      'Menganalisis grafik saat sedang lelah, mengantuk, atau emosional.',
    ],
    guidedExercise: {
      prompt: 'Anda baru saja mendapatkan 4 kemenangan simulasi berturut-turut dan merasa ingin menaikkan risiko dari 1% menjadi 5% di skenario berikutnya. Apa yang harus dilakukan?',
      steps: [
        'Kenali ini sebagai gejala Overconfidence (kepercayaan diri berlebihan).',
        'Secara statistik, probabilitas hasil berikutnya tetap independen—Anda tetap bisa kalah.',
        'Pertahankan disiplin risiko 1% agar keunggulan konsisten tidak rusak oleh satu kekalahan besar.',
      ],
      expectedInsight: 'Euforia setelah menang sama berbahayanya dengan frustrasi setelah kalah.',
    },
    independentExercise: {
      prompt: 'Identifikasi 1 emosi yang paling sering muncul saat Anda melihat simulasi bergerak berlawanan arah, dan tulis rencana mengatasinya.',
      checklist: [
        'Sebutkan pemicu fisiknya (mis. terburu-buru ingin klik).',
        'Tulis langkah jeda (mis. tutup layar 10 menit).',
      ],
    },
    knowledgeCheck: {
      question: 'Tindakan mana yang paling mencerminkan jebakan FOMO (Fear of Missing Out)?',
      options: [
        'Langsung membuka posisi setelah candle melesat jauh tanpa menunggu rencana retest atau menghitung risiko.',
        'Membiarkan peluang lewat jika rasio R:R tidak lagi sehat.',
        'Menulis alasan analisis sebelum memutuskan.',
        'Mengambil jeda saat sedang lelah.',
      ],
      correctIndex: 0,
      explanation: 'FOMO mendorong pengejaran harga impulsif di luar rencana karena takut ketinggalan pergerakan.',
    },
  },
  {
    id: 'l7-2',
    levelId: 7,
    order: 2,
    title: 'Menghadapi Kerugian Simulasi & Mencegah Revenge Trading',
    durationMin: 13,
    topicTag: 'Revenge Trading',
    objective: 'Menerima kerugian kecil sebagai bagian alami probabilitas dan memutus rantai revenge trading.',
    conceptExplanation:
      'Revenge trading (trading balas dendam) adalah upaya impulsif membuka posisi baru segera setelah mengalami kerugian dengan tujuan "langsung mengembalikan uang tadi". Ini adalah penyebab terbesar hancurnya kurva saldo karena keputusan tidak lagi dibuat dari analisis objektif, melainkan dari luka ego.',
    whyItMatters:
      'Satu kerugian simulasi sebesar 1R hanya menggores rencana. Reaksi balas dendam bisa mengubah kerugian 1R menjadi 6R dalam satu malam.',
    howItWorks: [
      'Bedakan Kerugian Baik (aturan sudah ditaati, SL tercapai secara wajar) vs Kerugian Buruk (melanggar aturan sendiri).',
      'Terapkan Aturan Jeda (Cool-down): setelah 2 kekalahan beruntun atau 1 pelanggaran disiplin, hentikan simulasi untuk sesi tersebut.',
      'Kembali ke jurnal dan tanyakan fakta objektif: apakah struktur benar-benar berubah atau hanya kebetulan probabilitas?',
    ],
    analogy:
      'Jika seorang pemain basket gagal melempar bola dengan teknik yang sudah benar, ia tidak langsung melempar bola dari tengah lapangan sambil marah. Ia menenangkan diri dan mengulang teknik yang benar.',
    visualExampleTitle: 'Protokol Pemutus Revenge Trading',
    visualDiagramType: 'psychology-loop',
    visualDiagramCaption: 'Aturan jeda wajib melindungi mental dan akurasi analitis Anda.',
    visualSteps: [
      { label: 'Loss 1R (Sesuai Rencana)', value: 'Biaya Probabilitas', tone: 'neutral' },
      { label: 'Pemicu Ego', value: 'Ingin Cepat Balas', tone: 'bear' },
      { label: 'Protokol Jeda', value: 'Berhenti 24 Jam', tone: 'gold' },
      { label: 'Tinjau Jurnal', value: 'Kembali Objektif', tone: 'bull' },
    ],
    commonMistakes: [
      'Membuka simulasi baru 2 menit setelah kena stop loss tanpa memeriksa konteks.',
      'Menyalahkan grafik atau "pasar sedang jahat" alih-alih mengevaluasi aturan sendiri.',
    ],
    guidedExercise: {
      prompt: 'Anda mengalami dua kerugian beruntun masing-masing -1R, padahal semua aturan sudah diikuti dengan disiplin. Bagaimana evaluasi Anda?',
      steps: [
        'Total penurunan masih terkendali (-2R, sangat normal dalam distribusi probabilitas).',
        'Aktifkan protokol jeda untuk menjaga ketenangan.',
        'Evaluasi sebagai eksekusi berkualitas baik meskipun hasilnya negatif secara jangka pendek.',
      ],
      expectedInsight: 'Nilai proses Anda selalu terpisah dari hasil acak satu-dua percobaan.',
    },
    independentExercise: {
      prompt: 'Tetapkan aturan Cool-Down pribadi Anda (misal: maksimal 2 loss beruntun per hari) dan catat di Jurnal.',
      checklist: [
        'Jelas dan tegas angkanya.',
        'Tulis aktivitas pengganti saat jeda.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa langkah paling sehat tepat setelah mengalami kerugian beruntun dan muncul dorongan untuk segera "membalas pasar"?',
      options: [
        'Menghentikan sesi sementara (cool-down), menjauh dari grafik, dan meninjau jurnal dengan pikiran tenang.',
        'Menggandakan ukuran risiko agar kerugian cepat tertutup.',
        'Menghapus stop loss pada simulasi berikutnya.',
        'Terus membuka posisi sampai kembali impas hari itu juga.',
      ],
      correctIndex: 0,
      explanation: 'Aturan jeda menghentikan eskalasi emosional dan menjaga agar keputusan berikutnya kembali berbasis analisis objektif.',
    },
  },
  {
    id: 'l7-3',
    levelId: 7,
    order: 3,
    title: 'Kesabaran, Konsistensi Proses & Evaluasi Holistik',
    durationMin: 12,
    topicTag: 'Konsistensi',
    objective: 'Menilai kemajuan belajar dari konsistensi proses, kedalaman pemahaman, dan kesadaran risiko—bukan hanya profit simulasi.',
    conceptExplanation:
      'Seorang pelajar matang tidak mengukur dirinya dari satu hari penuh profit simulasi. Ia mengukur apakah ia mampu menunggu skenario terbaik dengan sabar, mematuhi batas risiko secara konsisten, dan mendokumentasikan pelajarannya tanpa kompromi. Menjadi pengamat yang tenang sering kali lebih produktif daripada terus-menerus bertindak.',
    whyItMatters:
      'Di dunia nyata, keberhasilan jangka panjang adalah produk sampingan dari ribuan keputusan kecil yang konsisten, terukur, dan sabar.',
    howItWorks: [
      'Gunakan metrik proses: Kepatuhan Risiko %, Konsistensi Jurnal %, Akurasi Kuis Konsep %, bukan hanya Saldo Virtual.',
      'Lakukan evaluasi mingguan: pilih 1 kebiasaan baik untuk dipertahankan dan 1 kelemahan terbesar untuk diperbaiki minggu depan.',
      'Ingat bahwa tidak bertransaksi (staying flat) saat kondisi tidak jelas adalah keputusan aktif yang cerdas.',
    ],
    analogy:
      'Petani yang baik tidak menggali benih setiap hari untuk melihat apakah sudah tumbuh. Ia menyiapkan tanah, menyiram sesuai jadwal, dan membiarkan proses bekerja.',
    visualExampleTitle: 'Empat Pilar Kematangan Analis',
    visualDiagramType: 'expectancy',
    visualDiagramCaption: 'Profit simulasi adalah efek samping; keempat pilar inilah fondasi sesungguhnya.',
    visualSteps: [
      { label: 'Pemahaman Konsep', value: 'Akurasi Lintas Level', tone: 'gold' },
      { label: 'Kesadaran Risiko', value: 'Disiplin ≤ 1–2%', tone: 'bull' },
      { label: 'Konsistensi Jurnal', value: 'Refleksi Jujur', tone: 'neutral' },
      { label: 'Kesabaran', value: 'Tahu Kapan Diam', tone: 'bull' },
    ],
    commonMistakes: [
      'Mengejar grafik saldo virtual secara agresif untuk terlihat hebat.',
      'Merasa gagal saat sehari penuh tidak ada peluang yang cocok.',
    ],
    guidedExercise: {
      prompt: 'Pelajar A mendapat profit simulasi +8% dengan melanggar SL dan merisikokan 10% saldo. Pelajar B mendapat -1% dengan mematuhi risiko 1% dan menulis jurnal lengkap. Siapa yang prosesnya lebih baik?',
      steps: [
        'Pelajar A menang karena keberuntungan jangka pendek sambil mengambil risiko kehancuran.',
        'Pelajar B membangun kebiasaan yang mampu bertahan melewati ratusan percobaan.',
        'Kesimpulan: Pelajar B menunjukkan kualitas analitis dan disiplin yang jauh lebih matang.',
      ],
      expectedInsight: 'Hasil bagus dari proses buruk adalah jebakan paling berbahaya dalam belajar trading.',
    },
    independentExercise: {
      prompt: 'Tinjau halaman Analitik Performa Anda: topik mana yang paling lemah dan perlu diulang sebelum Ujian Akhir?',
      checklist: [
        'Identifikasi minimal 1 topik kuat.',
        'Identifikasi minimal 1 topik yang perlu diperkuat.',
      ],
    },
    knowledgeCheck: {
      question: 'Mengapa keuntungan simulasi tinggi yang didapat dengan melanggar batas risiko tetap dinilai buruk dalam evaluasi akademik?',
      options: [
        'Karena kebiasaan mengambil risiko berlebihan akan menghancurkan modal saat keberuntungan berbalik di jangka panjang.',
        'Karena profit simulasi seharusnya selalu negatif.',
        'Karena batas risiko hanya berlaku untuk akun besar.',
        'Karena jurnal tidak diperlukan jika untung.',
      ],
      correctIndex: 0,
      explanation: 'Proses yang buruk dapat terlihat menguntungkan sementara karena keberuntungan, namun secara statistik berujung pada drawdown ekstrem.',
    },
  },
  {
    id: 'l7-4',
    levelId: 7,
    order: 4,
    title: 'Persiapan Ujian Akhir Komprehensif XAUUSD',
    durationMin: 15,
    topicTag: 'Evaluasi Akhir',
    objective: 'Merangkum benang merah Level 1–7 dan mengintegrasikan dasar pasar, teknikal, SMC, fundamental, risiko, strategi, dan psikologi.',
    conceptExplanation:
      'Anda telah mencapai tahap sintesis akhir. Kemampuan analitis XAUUSD yang utuh bukanlah menghafal ratusan pola, melainkan menghubungkan: (1) Konteks makro & sesi pasar, (2) Struktur & likuiditas harga, (3) Hipotesis objektif berbasis aturan, (4) Perhitungan risiko matematis yang disiplin, dan (5) Pengendalian emosi serta refleksi jurnal.',
    whyItMatters:
      'Ujian akhir menguji apakah Anda benar-benar memahami alasan di balik setiap keputusan, bukan sekadar menghafal istilah.',
    howItWorks: [
      'Cek Topik Lemah di halaman Analitik Performa dan ulangi kuis adaptif bila diperlukan.',
      'Pastikan Anda menguasai hitungan spread, position sizing, R:R, dan drawdown.',
      'Lakukan Ujian Komprehensif Akhir (Level 7) dengan nilai kelulusan minimal 80%.',
      'Terus gunakan Lab Grafik, Simulator, dan Jurnal secara rutin untuk menjaga ketajaman analitis.',
    ],
    analogy:
      'Seperti ujian praktik kelulusan: Anda tidak lagi dinilai pada satu bab terpisah, melainkan bagaimana Anda mengemudikan seluruh sistem secara aman, tenang, dan terencana.',
    visualExampleTitle: 'Peta Integrasi Penuh Level 1–7',
    visualDiagramType: 'xauusd-pair',
    visualDiagramCaption: 'Lima langkah terpadu sebelum mengambil setiap keputusan simulasi.',
    visualSteps: [
      { label: '1. Makro & Sesi', value: 'Berita & DXY', tone: 'neutral' },
      { label: '2. Struktur & Liq', value: 'HH/HL, OB, FVG', tone: 'gold' },
      { label: '3. Risiko & R:R', value: '≤ 1–2% Terhitung', tone: 'bull' },
      { label: '4. Emosi & Jurnal', value: 'Refleksi Jujur', tone: 'bull' },
    ],
    commonMistakes: [
      'Terburu-buru mengerjakan ujian tanpa membaca konteks soal secara teliti.',
      'Menganggap selesai membaca 7 level berarti proses belajar sudah berakhir selamanya.',
    ],
    guidedExercise: {
      prompt: 'Susun alur 5 langkah yang akan Anda jalankan setiap kali membuka grafik XAUUSD di masa mendatang.',
      steps: [
        'Cek jadwal berita ekonomi besar & sesi aktif.',
        'Tandai struktur H4/D1 dan zona likuiditas/S&R utama.',
        'Tunggu pemicu objektif di timeframe pelaksanaan.',
        'Hitung invalidasi (SL), ukuran posisi, dan R:R realistis.',
        'Dokumentasikan hipotesis serta refleksi di Jurnal.',
      ],
      expectedInsight: 'Pengulangan terstruktur mengubah pengetahuan menjadi intuisi analitis yang dapat dipertanggungjawabkan.',
    },
    independentExercise: {
      prompt: 'Selesaikan minimal 1 Ujian Komprehensif di menu Uji Pengetahuan dan catat topik mana yang ingin Anda perdalam lebih lanjut bersama Mentor.',
      checklist: [
        'Target kelulusan Level 7: minimal 80%.',
        'Catat skor dan topik yang masih salah untuk dipelajari ulang.',
      ],
    },
    knowledgeCheck: {
      question: 'Urutan pengambilan keputusan analitis yang paling sehat sebelum membuka posisi simulasi adalah...',
      options: [
        'Cek konteks makro/sesi → baca struktur & zona → tunggu konfirmasi → hitung SL/ukuran posisi/R:R → catat hipotesis di jurnal.',
        'Buka posisi dulu → berharap harga naik → baru cari alasan berita dan letak stop loss.',
        'Ikuti teriakan media sosial → pakai risiko 20% → jangan tulis jurnal.',
        'Pilih ukuran posisi terbesar yang tersedia → cari indikator agar terlihat cocok.',
      ],
      correctIndex: 0,
      explanation: 'Alur sistematis dari konteks besar menuju validasi risiko dan dokumentasi melindungi kualitas analisis dan disiplin belajar.',
    },
  },
];
