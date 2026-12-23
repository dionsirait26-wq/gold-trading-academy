import type { Lesson } from '../types';

export const LESSONS_PART_1: Lesson[] = [
  // LEVEL 1 — MARKET FUNDAMENTALS
  {
    id: 'l1-1',
    levelId: 1,
    order: 1,
    title: 'Pengenalan Trading, Pasar Keuangan & XAUUSD',
    durationMin: 12,
    topicTag: 'Dasar Pasar',
    objective: 'Memahami pengertian trading dari nol, peran pasar keuangan, arti kode XAUUSD, dan alasan hubungan emas dengan Dolar AS.',
    conceptExplanation:
      'Trading adalah aktivitas jual beli instrumen keuangan secara bertahap untuk memanfaatkan perubahan harga. Berbeda dari judi yang bergantung murni pada keberuntungan, trading yang sehat didasarkan pada analisis data, manajemen risiko terukur, dan disiplin. Pada platform ini, fokus utama kita adalah XAUUSD: kode internasional untuk menilai berapa Dolar AS (USD) yang dibutuhkan untuk membeli 1 troy ounce emas murni (XAU = kode ISO untuk emas, sekitar 31,1 gram).',
    whyItMatters:
      'Jika Anda tidak memahami apa yang sedang diukur oleh grafik, setiap pergerakan naik-turun terlihat seperti angka acak. Mengetahui bahwa XAUUSD mengukur kekuatan emas terhadap Dolar AS langsung menjelaskan mengapa berita ekonomi AS sangat mengguncang grafik emas.',
    howItWorks: [
      'Pasar keuangan mempertemukan pembeli dan penjual dari seluruh dunia (bank sentral, institusi, perusahaan tambang, dan peserta individu).',
      'Saat XAUUSD naik dari $2.300 ke $2.320, artinya harga 1 troy ounce emas menguat sebesar $20 terhadap Dolar AS.',
      'Hubungan emas dan USD sering berlawanan arah: ketika USD menguat tajam, emas cenderung terasa lebih mahal bagi pemegang mata uang lain sehingga permintaan bisa melemah.',
      'Namun korelasi ini tidak selalu 100% kaku; pada saat krisis geopolitik, emas dan USD kadang naik bersamaan karena keduanya diburu sebagai aset aman (safe haven).',
    ],
    analogy:
      'Bayangkan Anda menukar uang Rupiah ke gram emas di toko emas. Jika Rupiah melemah tajam sementara emas di pasar dunia tetap, harga emas dalam Rupiah terlihat naik. Di XAUUSD, "toko" tersebut berskala global dan mata uang pembandingnya adalah Dolar AS.',
    visualExampleTitle: 'Membaca Kutipan Harga XAUUSD',
    visualDiagramType: 'xauusd-pair',
    visualDiagramCaption: 'Perbandingan nilai 1 troy ounce emas (XAU) terhadap Dolar AS (USD).',
    visualSteps: [
      { label: 'XAU (Aset Dasar)', value: '1 Troy Ounce', tone: 'gold' },
      { label: 'Harga Naik $20', value: '2.300 → 2.320', tone: 'bull' },
      { label: 'Dampak USD Kuat', value: 'Tekanan Turun', tone: 'bear' },
      { label: 'Konteks Krisis', value: 'Safe Haven', tone: 'neutral' },
    ],
    commonMistakes: [
      'Mengira trading adalah cara cepat menjadi kaya tanpa belajar risiko.',
      'Menganggap hubungan emas dan USD pasti selalu 100% berlawanan setiap jam.',
      'Langsung membuka grafik tanpa tahu satuan harga (1 troy ounce vs 1 gram).',
    ],
    guidedExercise: {
      prompt: 'Jika harga XAUUSD bergerak dari $2.340,00 menjadi $2.355,00, apa arti pergerakan tersebut?',
      steps: [
        'Identifikasi aset dasar di kiri (XAU = 1 troy ounce emas) dan pembanding di kanan (USD).',
        'Hitung selisih harga: 2.355,00 - 2.340,00 = +15,00.',
        'Simpulkan: emas menguat $15 per troy ounce relatif terhadap Dolar AS.',
      ],
      expectedInsight: 'Harga naik bukan selalu karena emas fisik bertambah langka hari itu; bisa juga karena Dolar AS melemah.',
    },
    independentExercise: {
      prompt: 'Tuliskan di catatan Anda tiga perbedaan utama antara menabung emas jangka panjang, trading analitis, dan perjudian.',
      checklist: [
        'Sebutkan perbedaan jangka waktu & tujuan.',
        'Sebutkan peran manajemen risiko.',
        'Sebutkan mengapa edukasi wajib sebelum praktik simulasi.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa arti yang tepat jika harga XAUUSD turun dari 2.380,00 ke 2.350,00?',
      options: [
        'Harga 1 troy ounce emas turun $30 terhadap Dolar AS.',
        'Harga 1 gram emas turun Rp30.',
        'Emas pasti sedang dilarang diperdagangkan di pasar global.',
        'Dolar AS pasti selalu hancur nilainya.',
      ],
      correctIndex: 0,
      explanation: 'XAUUSD mengukur harga 1 troy ounce emas dalam USD. Penurunan dari 2.380 ke 2.350 berarti nilainya turun $30 terhadap USD.',
    },
  },
  {
    id: 'l1-2',
    levelId: 1,
    order: 2,
    title: 'Bid, Ask, Spread & Biaya Transaksi',
    durationMin: 10,
    topicTag: 'Dasar Pasar',
    objective: 'Memahami perbedaan harga Bid dan Ask, cara menghitung Spread, serta mengapa spread melebar saat likuiditas rendah.',
    conceptExplanation:
      'Setiap kali Anda melihat kuotasi harga di pasar, sebenarnya selalu ada dua harga sekaligus: Bid (harga tertinggi yang bersedia dibayar pembeli) dan Ask (harga terendah yang bersedia diterima penjual). Selisih antara Ask dan Bid disebut Spread. Spread adalah biaya gesekan alami pasar.',
    whyItMatters:
      'Pemula sering bingung mengapa posisi simulasi langsung terlihat minus kecil sesaat setelah dibuka. Penyebabnya adalah spread! Saat harga sedang sepi atau saat berita besar keluar, spread dapat melebar drastis dan memicu stop loss lebih cepat dari perkiraan.',
    howItWorks: [
      'Harga Bid selalu lebih rendah daripada harga Ask.',
      'Jika Anda membuka simulasi BELI (BUY), Anda masuk di harga Ask dan keluar di harga Bid.',
      'Jika Anda membuka simulasi JUAL (SELL), Anda masuk di harga Bid dan keluar di harga Ask.',
      'Contoh: Bid = 2.350,20 dan Ask = 2.350,50 maka Spread = $0,30 per troy ounce.',
    ],
    analogy:
      'Sama seperti tempat penukaran uang (money changer) di bandara. Saat mereka menjual Dolar kepada Anda harganya sedikit lebih mahal (Ask), dan saat membeli kembali dari Anda harganya sedikit lebih murah (Bid). Selisihnya adalah spread.',
    visualExampleTitle: 'Anatomi Bid, Ask, dan Spread',
    visualDiagramType: 'xauusd-pair',
    visualDiagramCaption: 'Spread adalah jarak antara harga beli instan (Ask) dan harga jual instan (Bid).',
    visualSteps: [
      { label: 'Harga Bid (Jual)', value: '2.350,20', tone: 'bear' },
      { label: 'Spread', value: '$0,30', tone: 'gold' },
      { label: 'Harga Ask (Beli)', value: '2.350,50', tone: 'bull' },
      { label: 'Saat Berita Besar', value: 'Spread Melebar', tone: 'neutral' },
    ],
    commonMistakes: [
      'Mengabaikan spread saat menetapkan target profit sangat sempit (scalping terlalu kecil).',
      'Hanya melihat satu garis harga di grafik tanpa menyadari harga Ask ada di atas Bid.',
      'Berlatih seolah-olah eksekusi selalu bebas biaya gesekan.',
    ],
    guidedExercise: {
      prompt: 'Sebuah kuotasi simulasi XAUUSD menunjukkan Bid 2.362,10 dan Ask 2.362,65. Hitung spread dan jelaskan berapa kenaikan minimum harga agar posisi BUY kembali impas.',
      steps: [
        'Kurangkan Ask dengan Bid: 2.362,65 - 2.362,10 = $0,55.',
        'Karena posisi BUY dibuka di Ask (2.362,65) dan ditutup di Bid, maka harga Bid harus naik minimal $0,55 menjadi 2.362,65.',
      ],
      expectedInsight: 'Semakin lebar spread, semakin jauh harga harus bergerak hanya untuk mencapai titik impas.',
    },
    independentExercise: {
      prompt: 'Bandingkan skenario spread normal ($0,25) vs spread berita ($2,50) pada transaksi ukuran 10 troy ounce.',
      checklist: [
        'Hitung selisih biaya gesekan dalam USD ($2,50 vs $25,00).',
        'Catat kapan biasanya spread melebar di XAUUSD.',
      ],
    },
    knowledgeCheck: {
      question: 'Jika Bid = 2.400,00 dan Ask = 2.400,40, berapakah spread-nya?',
      options: ['$0,40 per troy ounce', '$4,00 per troy ounce', '$2.400,40', '$0,04 per troy ounce'],
      correctIndex: 0,
      explanation: 'Spread dihitung dari Ask dikurangi Bid: 2.400,40 - 2.400,00 = $0,40.',
    },
  },
  {
    id: 'l1-3',
    levelId: 1,
    order: 3,
    title: 'Membaca Candlestick & Timeframe',
    durationMin: 15,
    topicTag: 'Candlestick',
    objective: 'Menguasai empat informasi OHLC pada candlestick serta memahami cara kerja timeframe M15, H1, H4, dan D1.',
    conceptExplanation:
      'Candlestick adalah bahasa visual grafik modern. Satu batang candlestick merangkum pertarungan pembeli dan penjual selama satu rentang waktu tertentu (timeframe) melalui empat angka: Open (pembukaan), High (tertinggi), Low (terendah), dan Close (penutupan). Badan (body) menunjukkan jarak antara Open dan Close, sedangkan sumbu (wick/shadow) menunjukkan sejauh mana harga sempat melesat sebelum ditolak.',
    whyItMatters:
      'Satu candlestick panjang dengan sumbu bawah panjang menceritakan penolakan kuat terhadap harga murah. Tanpa memahami anatomi candle dan timeframe, Anda tidak bisa membedakan riak kecil 15 menit dari arus besar harian.',
    howItWorks: [
      'Candle Bullish (hijau): harga Close lebih tinggi daripada harga Open.',
      'Candle Bearish (merah): harga Close lebih rendah daripada harga Open.',
      'Sumbu panjang di bawah (rejection bawah): penjual sempat mendorong turun, tetapi pembeli berhasil mendorong kembali ke atas.',
      'Timeframe adalah durasi 1 candle: M15 = 15 menit, H1 = 1 jam, H4 = 4 jam, D1 = 1 hari. Satu candle H4 tersusun dari empat candle H1.',
    ],
    analogy:
      'Anggap candlestick seperti ringkasan pertandingan sepak bola selama satu babak. Open adalah kickoff, High/Low adalah tekanan paling jauh ke gawang masing-masing, dan Close adalah skor akhir saat peluit berbunyi.',
    visualExampleTitle: 'Anatomi Candle Bullish vs Bearish',
    visualDiagramType: 'candlestick',
    visualDiagramCaption: 'Perbandingan OHLC pada satu batang candlestick hijau (naik) dan merah (turun).',
    visualSteps: [
      { label: 'High (Tertinggi)', value: 'Puncak Sumbu', tone: 'neutral' },
      { label: 'Body Bullish', value: 'Close > Open', tone: 'bull' },
      { label: 'Body Bearish', value: 'Close < Open', tone: 'bear' },
      { label: 'Low (Terendah)', value: 'Dasar Sumbu', tone: 'neutral' },
    ],
    commonMistakes: [
      'Menebak arah hanya dari satu bentuk candle tanpa melihat konteks lokasi dan tren.',
      'Terpaku pada timeframe sangat kecil (M1/M5) sehingga tersesat oleh derau harga (noise).',
      'Mengambil kesimpulan sebelum candlestick benar-benar selesai terbentuk (close).',
    ],
    guidedExercise: {
      prompt: 'Sebuah candle H1 memiliki Open 2.340, High 2.348, Low 2.332, Close 2.347. Apa cerita di balik candle ini?',
      steps: [
        'Close (2.347) > Open (2.340) sehingga ini adalah candle Bullish dengan body $7.',
        'Sumbu bawah = 2.340 - 2.332 = $8 (cukup panjang).',
        'Cerita: Penjual sempat menekan harga hingga 2.332, namun pembeli masuk kuat dan menutup dekat harga tertinggi.',
      ],
      expectedInsight: 'Sumbu yang jauh lebih panjang dari body menandakan penolakan harga yang perlu dicermati.',
    },
    independentExercise: {
      prompt: 'Buka Lab Grafik di aplikasi ini, ganti timeframe dari M15 ke H1 dan H4, lalu catat perbedaan jumlah noise dan kejelasan arah.',
      checklist: [
        'Identifikasi 1 candle dengan sumbu bawah panjang.',
        'Identifikasi 1 candle berbody penuh (momentum kuat).',
      ],
    },
    knowledgeCheck: {
      question: 'Jika Open = 2.350, High = 2.352, Low = 2.330, Close = 2.349, apakah makna sumbu bawah yang sangat panjang tersebut?',
      options: [
        'Penjual menekan harga sangat jauh, tetapi pembeli menolak harga rendah dan menariknya hampir kembali ke Open.',
        'Tidak ada transaksi yang terjadi selama periode tersebut.',
        'Harga dijamin 100% akan naik selamanya.',
        'Timeframe grafik sedang rusak.',
      ],
      correctIndex: 0,
      explanation: 'Sumbu bawah sepanjang $19 (dari 2.349/2.350 ke 2.330) yang ditarik kembali ke 2.349 menunjukkan penolakan (rejection) terhadap area harga rendah.',
    },
  },
  {
    id: 'l1-4',
    levelId: 1,
    order: 4,
    title: 'Sesi Pasar Global & Volatilitas XAUUSD',
    durationMin: 12,
    topicTag: 'Sesi & Volatilitas',
    objective: 'Mengenali karakteristik sesi Asia, London, dan New York serta cara memahami volatilitas sebagai peluang sekaligus risiko.',
    conceptExplanation:
      'Pasar emas global bergerak hampir 24 jam sehari dari Senin hingga Jumat melalui tiga pusat waktu utama: Sesi Asia (Tokyo/Sydney), Sesi London (Eropa), dan Sesi New York (AS). Volatilitas adalah ukuran seberapa cepat dan jauh harga bergerak dalam rentang waktu tertentu.',
    whyItMatters:
      'Strategi breakout sering gagal di sesi Asia yang tenang, sementara ukuran posisi yang terlalu besar dapat menjadi sangat berbahaya saat tumpang tindih (overlap) London–New York ketika emas bisa melonjak atau jatuh $20–$40 dalam waktu singkat.',
    howItWorks: [
      'Sesi Asia (sekitar 06.00–14.00 WIB): likuiditas lebih rendah, harga sering bergerak mendatar (konsolidasi / membentuk rentang awal).',
      'Sesi London (sekitar 14.00–22.00 WIB): volume meningkat tajam karena bank besar Eropa mulai aktif.',
      'Overlap London–New York (sekitar 19.00–23.00 WIB): periode paling aktif dan volatil untuk XAUUSD, sering bertepatan dengan rilis data ekonomi AS.',
      'Volatilitas tinggi bukan berarti "lebih mudah untung"; tanpa batas risiko jelas, volatilitas memperbesar kemungkinan kerugian cepat.',
    ],
    analogy:
      'Pasar emas mirip lalu lintas jalan raya utama. Sesi Asia seperti pagi buta yang lengang, Sesi London seperti jam berangkat kerja yang mulai padat, dan Overlap London–New York seperti persimpangan pusat kota saat jam pulang kantor.',
    visualExampleTitle: 'Siklus Aktivitas Tiga Sesi Utama (WIB)',
    visualDiagramType: 'sessions',
    visualDiagramCaption: 'Estimasi umum ritme volatilitas XAUUSD (dapat bergeser 1 jam saat Daylight Saving Time).',
    visualSteps: [
      { label: 'Sesi Asia', value: '06.00–14.00 WIB', tone: 'neutral' },
      { label: 'Sesi London', value: '14.00–22.00 WIB', tone: 'gold' },
      { label: 'Overlap LDN-NY', value: '19.00–23.00 WIB', tone: 'bull' },
      { label: 'Akhir New York', value: '23.00–04.00 WIB', tone: 'bear' },
    ],
    commonMistakes: [
      'Memaksa mencari pergerakan besar di sesi yang sepi.',
      'Menyamakan volatilitas tinggi dengan kepastian arah.',
      'Melupakan bahwa pergantian hari/rollover sering disertai spread melebar.',
    ],
    guidedExercise: {
      prompt: 'Mengapa banyak analis teknikal menandai harga tertinggi dan terendah Sesi Asia sebelum Sesi London dibuka?',
      steps: [
        'Sesi Asia sering membentuk area konsolidasi dengan volume relatif rendah.',
        'Saat likuiditas besar masuk di Sesi London, harga sering menembus batas atas atau bawah sesi Asia.',
        'Batas tersebut membantu kita membaca konteks apakah pasar mulai memilih arah atau sekadar menyapu likuiditas.',
      ],
      expectedInsight: 'Waktu dan likuiditas sesi membentuk konteks pergerakan harga, bukan hanya pola candle.',
    },
    independentExercise: {
      prompt: 'Tentukan 1 jendela waktu belajar harian Anda (misal 19.30–20.30 WIB) agar observasi grafik selalu konsisten.',
      checklist: [
        'Catat sesi mana yang bertepatan dengan jadwal luang Anda.',
        'Catat tingkat volatilitas khas sesi tersebut.',
      ],
    },
    knowledgeCheck: {
      question: 'Kapan XAUUSD secara historis umumnya mengalami aktivitas dan volatilitas tertinggi?',
      options: [
        'Saat tumpang tindih (overlap) Sesi London dan New York.',
        'Pada pertengahan Sesi Asia saat libur bank.',
        'Pada hari Minggu pagi.',
        'Lima menit sebelum pasar tutup setiap Jumat.',
      ],
      correctIndex: 0,
      explanation: 'Overlap London–New York mempertemukan dua pusat likuiditas terbesar dunia sekaligus jadwal rilis berita ekonomi AS.',
    },
  },

  // LEVEL 2 — TECHNICAL ANALYSIS
  {
    id: 'l2-1',
    levelId: 2,
    order: 1,
    title: 'Support dan Resistance sebagai Zona Reaksi',
    durationMin: 14,
    topicTag: 'Support & Resistance',
    objective: 'Memahami bahwa Support dan Resistance adalah zona perilaku pembeli/penjual, bukan satu garis tipis ajaib.',
    conceptExplanation:
      'Support adalah zona harga di bawah harga saat ini di mana minat beli pernah cukup kuat untuk menahan atau membalikkan penurunan. Resistance adalah zona harga di atas di mana minat jual pernah cukup kuat untuk menahan kenaikan. Di pasar nyata seperti XAUUSD, level ini sebaiknya digambar sebagai ZONA (rentang tipis), bukan angka tunggal hingga desimal.',
    whyItMatters:
      'Pemula sering menempatkan stop loss terlalu menempel tepat di garis tipis dan kecewa saat harga menyentuhnya sebentar lalu berbalik. Memahami konsep zona membuat analisis jauh lebih realistis.',
    howItWorks: [
      'Semakin jelas dan sering suatu zona menghasilkan reaksi kuat (perpindahan harga cepat), semakin penting zona tersebut.',
      'Role Reversal: ketika zona Resistance berhasil ditembus ke atas secara meyakinkan, ia sering berubah fungsi menjadi Support baru.',
      'Sebaliknya, Support yang ditembus ke bawah bisa berubah menjadi Resistance saat diuji ulang.',
      'Setiap pengujian ulang yang terlalu sering justru bisa melemahkan zona karena pesanan yang menunggu mulai habis.',
    ],
    analogy:
      'Bayangkan lantai dan langit-langit dari bantalan busa tebal, bukan kaca tipis. Saat bola jatuh menyentuh lantai busa, ia kadang sedikit menekan masuk sebelum memantul. Jika lantai itu akhirnya jebol, ia menjadi langit-langit bagi ruangan di bawahnya.',
    visualExampleTitle: 'Konsep Zona & Pergantian Peran (Role Reversal)',
    visualDiagramType: 'support-resistance',
    visualDiagramCaption: 'Resistance yang ditembus dengan momentum dapat berubah menjadi zona Support.',
    visualSteps: [
      { label: 'Zona Support', value: 'Minat Beli Kuat', tone: 'bull' },
      { label: 'Zona Resistance', value: 'Minat Jual Kuat', tone: 'bear' },
      { label: 'Breakout Jelas', value: 'Tembus Zona', tone: 'gold' },
      { label: 'Role Reversal', value: 'R Menjadi S', tone: 'neutral' },
    ],
    commonMistakes: [
      'Menggambar 15 garis di satu grafik sehingga bingung mana yang penting.',
      'Mengira setiap sentuhan support wajib langsung memantul tanpa risiko tembus.',
      'Mengabaikan bahwa zona di timeframe H4/D1 biasanya lebih bermakna daripada M5.',
    ],
    guidedExercise: {
      prompt: 'Mengapa harga sering menembus garis support tipis $1–$2 lalu kembali naik di XAUUSD?',
      steps: [
        'Emosi dan eksekusi institusi tidak berhenti di satu angka desimal persis.',
        'Harga sering membentuk area penolakan (sumbu/wick) di sekitar zona tersebut.',
        'Menggambar zona selebar area badan hingga ujung sumbu membantu membaca reaksi lebih objektif.',
      ],
      expectedInsight: 'Fokus pada perilaku harga saat memasuki zona, bukan menaruh harapan kaku pada satu angka.',
    },
    independentExercise: {
      prompt: 'Buka Lab Grafik, aktifkan fitur Gambar S&R, lalu tandai 1 zona support utama dan 1 zona resistance utama.',
      checklist: [
        'Pastikan kedua zona jelas terlihat pada swing harga.',
        'Bandingkan dengan overlay zona referensi di Lab Grafik.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa yang dimaksud dengan konsep Role Reversal (pergantian peran) pada Support dan Resistance?',
      options: [
        'Resistance yang berhasil ditembus ke atas berpotensi bertindak sebagai Support ketika harga kembali mengujinya.',
        'Harga emas selalu berbalik tepat setiap jam 12 siang.',
        'Indikator moving average mengubah warna dari hijau ke merah.',
        'Posisi BUY otomatis berubah menjadi SELL tanpa persetujuan.',
      ],
      correctIndex: 0,
      explanation: 'Role reversal terjadi ketika zona yang sebelumnya menahan kenaikan (Resistance) ditembus sehingga minat beli kini mempertahankannya sebagai Support.',
    },
  },
  {
    id: 'l2-2',
    levelId: 2,
    order: 2,
    title: 'Identifikasi Tren & Struktur Pasar (HH, HL, LH, LL)',
    durationMin: 16,
    topicTag: 'Struktur Pasar',
    objective: 'Membaca struktur pasar secara objektif menggunakan urutan Higher High, Higher Low, Lower High, dan Lower Low.',
    conceptExplanation:
      'Tren bukan sekadar perasaan bahwa grafik "terlihat miring ke atas". Definisi paling objektif dari tren berasal dari struktur titik ayunan harga (swing high dan swing low). Tren naik (uptrend) membentuk rangkaian puncak yang makin tinggi (Higher High / HH) dan lembah yang makin tinggi (Higher Low / HL). Tren turun (downtrend) membentuk Lower High (LH) dan Lower Low (LL).',
    whyItMatters:
      'Melawan struktur utama tanpa pemahaman risiko adalah salah satu penyebab tersering kesalahan analisis pemula. Mengenali apakah pasar sedang trending atau ranging menentukan strategi apa yang relevan.',
    howItWorks: [
      'Uptrend: Harga menembus puncak sebelumnya (HH) dan saat koreksi mampu bertahan di atas lembah sebelumnya (HL).',
      'Downtrend: Harga menembus lembah sebelumnya (LL) dan saat memantul tertahan di bawah puncak sebelumnya (LH).',
      'Ranging / Sideways: Harga bolak-balik di antara batas atas dan bawah yang relatif sejajar tanpa menciptakan HH/LL baru yang berarti.',
      'Transisi tren terjadi ketika urutan struktur mulai patah (misalnya pada uptrend, harga gagal membuat HH lalu menutup di bawah HL utama).',
    ],
    analogy:
      'Bayangkan seseorang mendaki tangga: setiap langkah naik lebih tinggi dari pijakan sebelumnya (HH), dan ketika ia berhenti sejenak untuk menarik napas (koreksi), kakinya tetap berada di anak tangga yang lebih tinggi dari sebelumnya (HL).',
    visualExampleTitle: 'Pola Struktur Tren Naik & Turun',
    visualDiagramType: 'trend-structure',
    visualDiagramCaption: 'Urutan swing menentukan apakah struktur pasar bullish, bearish, atau sideways.',
    visualSteps: [
      { label: 'Higher High (HH)', value: 'Puncak Lebih Tinggi', tone: 'bull' },
      { label: 'Higher Low (HL)', value: 'Lembah Lebih Tinggi', tone: 'bull' },
      { label: 'Lower High (LH)', value: 'Puncak Lebih Rendah', tone: 'bear' },
      { label: 'Lower Low (LL)', value: 'Lembah Lebih Rendah', tone: 'bear' },
    ],
    commonMistakes: [
      'Menyebut setiap koreksi kecil di H1 sebagai perubahan tren besar.',
      'Menganggap tren naik yang sudah panjang "sudah terlalu tinggi, pasti segera jatuh".',
      'Mencampuradukkan struktur M15 dengan struktur H4 tanpa hierarki.',
    ],
    guidedExercise: {
      prompt: 'Urutan titik harga XAUUSD adalah: Low 2.300 → High 2.340 → Low 2.318 → High 2.365 → Low 2.338. Struktur apakah ini?',
      steps: [
        'Bandingkan High: 2.340 menjadi 2.365 → naik (HH).',
        'Bandingkan Low: 2.300 menjadi 2.318 lalu 2.338 → terus naik (HL).',
        'Kesimpulan: Struktur Uptrend (bullish) masih utuh.',
      ],
      expectedInsight: 'Selama Higher Low utama (2.338) tidak ditembus turun secara meyakinkan, struktur naik belum batal.',
    },
    independentExercise: {
      prompt: 'Di Lab Grafik, pilih skenario Tren Naik & Struktur, lalu tandai mana candle pembentuk HL sebelum HH terakhir.',
      checklist: [
        'Temukan minimal 2 pasangan HH dan HL.',
        'Periksa label struktur bawaan untuk mencocokkan analisis Anda.',
      ],
    },
    knowledgeCheck: {
      question: 'Ciri utama dari pasar yang berada dalam struktur Downtrend adalah...',
      options: [
        'Urutan Lower High (LH) dan Lower Low (LL) secara konsisten.',
        'Urutan Higher High (HH) dan Higher Low (HL).',
        'Harga bergerak datar di satu angka sepanjang minggu.',
        'Munculnya satu candle hijau panjang saja.',
      ],
      correctIndex: 0,
      explanation: 'Downtrend didefinisikan secara objektif oleh puncak yang semakin rendah (LH) dan lembah yang semakin rendah (LL).',
    },
  },
  {
    id: 'l2-3',
    levelId: 2,
    order: 3,
    title: 'Breakout, Fakeout, dan Konfirmasi Retest',
    durationMin: 13,
    topicTag: 'Breakout & Retest',
    objective: 'Membedakan penembusan harga asli (breakout) dengan jebakan sumbu (fakeout) dan memahami fungsi retest.',
    conceptExplanation:
      'Breakout terjadi ketika harga menembus zona support atau resistance penting. Namun, pasar emas terkenal sering menghasilkan Fakeout (false breakout): harga sempat menembus garis dengan cepat, memicu optimisme/pesimisme terburu-buru, lalu kembali masuk ke area semula. Strategi Retest menunggu harga kembali menguji zona yang baru ditembus untuk melihat apakah zona tersebut benar-benar bertahan.',
    whyItMatters:
      'Mengejar candle panjang tepat saat breakout membuat jarak stop loss terlalu jauh dan rawan terjebak fakeout. Menunggu retest melatih kesabaran dan memperbaiki rasio risiko-ke-imbalan.',
    howItWorks: [
      'Amati penutupan badan candle (candle close), bukan hanya sumbu (wick) yang menusuk sesaat.',
      'Pada breakout valid, setelah penutupan di luar zona, harga sering kembali sebentar (pullback/retest) ke zona lama.',
      'Jika muncul penolakan saat retest (misalnya rejection wick atau struktur kecil searah breakout), konfirmasi menjadi lebih kuat.',
      'Risiko invalidasi menjadi jelas: jika harga justru menutup kembali jauh di dalam rentang lama, hipotesis breakout batal.',
    ],
    analogy:
      'Seperti memeriksa apakah jembatan es cukup kuat: pelari terburu-buru langsung melompat di atasnya (rawan jebakan). Analis yang sabar melihat apakah jembatan itu kuat menahan pijakan pertama (retest) sebelum melangkah.',
    visualExampleTitle: 'Alur Breakout Valid vs Fakeout',
    visualDiagramType: 'support-resistance',
    visualDiagramCaption: 'Konfirmasi penutupan body dan reaksi saat retest membantu menyaring penembusan palsu.',
    visualSteps: [
      { label: '1. Konsolidasi', value: 'Rentang S&R', tone: 'neutral' },
      { label: '2. Penembusan', value: 'Body Close', tone: 'gold' },
      { label: '3. Retest', value: 'Uji Ulang Zona', tone: 'bull' },
      { label: 'Fakeout', value: 'Tutup Balik Masuk', tone: 'bear' },
    ],
    commonMistakes: [
      'FOMO mengejar candle hijau besar saat harga sudah terlalu jauh dari zona.',
      'Menyebut tusukan sumbu $1 sebagai breakout yang sudah terkonfirmasi.',
      'Lupa bahwa tidak semua breakout wajib melakukan retest; kadang harga langsung lanjut dan melewatkannya adalah bagian dari disiplin.',
    ],
    guidedExercise: {
      prompt: 'Sebuah resistance di 2.350 ditembus hingga 2.356 di tengah jam H1, tetapi saat jam ditutup candle berakhir di 2.348. Apa yang Anda lihat?',
      steps: [
        'Badan candle gagal menutup di atas 2.350.',
        'Terbentuk sumbu atas panjang (penolakan penjual).',
        'Ini adalah indikasi kuat fakeout / sapuan likuiditas atas, bukan breakout valid.',
      ],
      expectedInsight: 'Penutupan candle jauh lebih informatif daripada lonjakan sementara di tengah periode.',
    },
    independentExercise: {
      prompt: 'Catat 1 keuntungan dan 1 konsekuensi menunggu retest dibanding masuk instan saat breakout.',
      checklist: [
        'Keuntungan terkait jarak risiko/R:R.',
        'Konsekuensi berupa peluang terlewat jika tidak ada pullback.',
      ],
    },
    knowledgeCheck: {
      question: 'Sinyal mana yang paling menunjukkan kemungkinan Fakeout (penembusan palsu) di atas Resistance?',
      options: [
        'Harga sempat menembus ke atas tetapi candle ditutup kembali di bawah Resistance dengan sumbu atas panjang.',
        'Beberapa candle berbadan penuh ditutup stabil di atas Resistance lalu retest bertahan.',
        'Terjadi Higher High diikuti Higher Low yang rapi di atas Resistance.',
        'Volume transaksi mendukung pergerakan menjauh dari Resistance.',
      ],
      correctIndex: 0,
      explanation: 'Tusukan sumbu di luar resistance yang gagal bertahan hingga candle close mengindikasikan penolakan dan potensi fakeout.',
    },
  },
  {
    id: 'l2-4',
    levelId: 2,
    order: 4,
    title: 'Supply & Demand dan Dasar Price Action',
    durationMin: 14,
    topicTag: 'Supply & Demand',
    objective: 'Memahami asal-usul ketidakseimbangan pembeli/penjual lewat zona Supply dan Demand serta dasar pembacaan price action.',
    conceptExplanation:
      'Zona Supply dan Demand berasal dari ketidakseimbangan ekstrem antara pesanan beli dan jual. Jika dari suatu area konsolidasi kecil harga tiba-tiba melesat naik sangat tajam, artinya permintaan (Demand) jauh melampaui penawaran sehingga sebagian pesanan beli institusi mungkin belum seluruhnya terpenuhi di sana. Hal sebaliknya berlaku untuk zona Supply saat harga jatuh tajam.',
    whyItMatters:
      'Support & Resistance menunjukkan level di mana harga sering berhenti; Supply & Demand mencoba melihat di mana dorongan impulsif itu bermula. Price action menggabungkan keduanya dengan membaca sikap candle saat tiba kembali di zona tersebut.',
    howItWorks: [
      'Demand Zone (Rally-Base-Rally atau Drop-Base-Rally): area asal pergerakan naik impulsif.',
      'Supply Zone (Drop-Base-Drop atau Rally-Base-Drop): area asal pergerakan turun impulsif.',
      'Kesegaran zona (freshness): zona yang belum pernah disentuh ulang biasanya lebih menarik diamati dibanding zona yang sudah berulang kali terpakai.',
      'Price action dasar: amati apakah candle melemah (mengecil) saat mendekati zona dan memunculkan engulfing atau rejection ketika berada di dalamnya.',
    ],
    analogy:
      'Bayangkan sebuah toko menawarkan barang langka dengan harga diskon besar dan langsung ludes dalam 5 menit. Banyak pembeli masih antre di luar. Jika minggu depan toko membuka harga diskon yang sama lagi, kerumunan pembeli kemungkinan langsung bereaksi.',
    visualExampleTitle: 'Anatomi Pembentukan Zona Demand',
    visualDiagramType: 'ob-fvg',
    visualDiagramCaption: 'Pergerakan tajam (imbalance) meninggalkan jejak area asal pesanan yang belum terisi.',
    visualSteps: [
      { label: 'Base (Istirahat)', value: 'Candle Kecil', tone: 'neutral' },
      { label: 'Impuls Kuat', value: 'Body Besar', tone: 'bull' },
      { label: 'Zona Fresh', value: 'Belum Diuji', tone: 'gold' },
      { label: 'Reaksi Kembali', value: 'Konfirmasi PA', tone: 'bull' },
    ],
    commonMistakes: [
      'Menandai setiap area datar kecil sebagai Supply/Demand tanpa adanya dorongan impulsif yang kuat.',
      'Memasang order buta tanpa mengamati reaksi price action ketika harga tiba di zona.',
      'Tidak memeriksa apakah arah zona selaras dengan struktur tren timeframe lebih besar.',
    ],
    guidedExercise: {
      prompt: 'Mana yang lebih meyakinkan sebagai zona Demand: area konsolidasi yang diikuti kenaikan lambat $3, atau konsolidasi pendek diikuti 3 candle hijau besar sejauh $22 yang menembus struktur?',
      steps: [
        'Bandingkan kekuatan ketidakseimbangan (displacement).',
        'Kenaikan $22 yang menembus struktur menunjukkan partisipasi pembeli besar yang nyata.',
        'Maka area asal kenaikan $22 tersebut jauh lebih relevan untuk ditandai.',
      ],
      expectedInsight: 'Kualitas kepergian harga (departure) dari zona menentukan validitas awal Supply/Demand.',
    },
    independentExercise: {
      prompt: 'Buat catatan 3 kriteria wajib bagi Anda sebelum menandai sebuah zona Demand/Supply.',
      checklist: [
        'Memiliki dorongan keluar yang kuat.',
        'Menembus struktur atau level signifikan.',
        'Belum diuji berulang kali.',
      ],
    },
    knowledgeCheck: {
      question: 'Apa indikasi terkuat dari sebuah zona Demand yang berkualitas?',
      options: [
        'Harga meninggalkan zona dengan dorongan naik yang tajam dan menembus struktur sebelumnya.',
        'Harga bergerak datar dan lambat tanpa arah selama berjam-jam.',
        'Zona tersebut sudah ditembus naik-turun sebanyak enam kali.',
        'Zona dipilih secara acak di tengah-tengah tren.',
      ],
      correctIndex: 0,
      explanation: 'Dorongan naik impulsif (displacement) yang menembus struktur menandakan ketidakseimbangan kuat antara permintaan dan penawaran.',
    },
  },

  // LEVEL 3 — ADVANCED PRICE ACTION
  {
    id: 'l3-1',
    levelId: 3,
    order: 1,
    title: 'Smart Money Concepts & Likuiditas (BSL / SSL)',
    durationMin: 16,
    topicTag: 'Liquidity',
    objective: 'Memahami mengapa harga sering menyapu puncak/lembah sejajar sebelum bergerak ke arah sebenarnya (Buy-side dan Sell-side Liquidity).',
    conceptExplanation:
      'Dalam analisis modern (sering disebut Smart Money Concepts / SMC), likuiditas merujuk pada kumpulan pesanan tertunda—terutama stop loss—yang bertumpuk di atas puncak harga yang sama (Equal Highs / Buy-Side Liquidity) dan di bawah lembah yang sama (Equal Lows / Sell-Side Liquidity). Peserta besar membutuhkan likuiditas besar untuk mengisi posisi mereka tanpa menggeser harga terlalu buruk.',
    whyItMatters:
      'Jika Anda sering merasa "stop loss saya selalu tersentuh dulu baru harga pergi sesuai arah analisis", besar kemungkinan stop loss Anda berada tepat di area likuiditas yang sangat mudah ditebak.',
    howItWorks: [
      'Buy-Side Liquidity (BSL): berada di atas swing high atau equal highs (tempat stop loss penjual dan breakout buyer menunggu).',
      'Sell-Side Liquidity (SSL): berada di bawah swing low atau equal lows (tempat stop loss pembeli dan breakout seller menunggu).',
      'Liquidity Sweep (sapuan likuiditas): harga menusuk singkat melewati BSL atau SSL lalu berbalik tajam dengan candle penutup kembali di dalam rentang.',
      'SMC bukan ilmu sakti 100% pasti; ia adalah kerangka membaca kemungkinan perburuan pesanan di balik struktur.',
    ],
    analogy:
      'Bayangkan kolam ikan di bawah batu besar. Semua pemancing melempar umpan di tepi batu yang sama. Sebelum ikan besar berenang menjauh ke laut lepas, ia sering menyapu permukaan tepat di dekat tepi batu tersebut terlebih dahulu.',
    visualExampleTitle: 'Mekanisme Sapuan Likuiditas',
    visualDiagramType: 'liquidity-sweep',
    visualDiagramCaption: 'Harga menyapu stop loss di bawah Equal Lows (SSL) sebelum berbalik naik.',
    visualSteps: [
      { label: 'BSL (Atas)', value: 'Equal Highs', tone: 'bear' },
      { label: 'SSL (Bawah)', value: 'Equal Lows', tone: 'bull' },
      { label: 'Sweep', value: 'Tusuk & Tarik', tone: 'gold' },
      { label: 'Reaksi', value: 'Konfirmasi Arah', tone: 'neutral' },
    ],
    commonMistakes: [
      'Menganggap setiap penembusan high/low adalah sweep padahal mungkin itu kelanjutan tren kuat.',
      'Masuk posisi melawan arah hanya karena melihat sweep tanpa menunggu perubahan struktur.',
      'Menjadikan istilah SMC sebagai jaminan kemenangan tanpa manajemen risiko.',
    ],
    guidedExercise: {
      prompt: 'XAUUSD dua kali memantul di level bawah 2.320,00 (Equal Lows). Tiba-tiba harga menusuk ke 2.315,50 lalu segera menutup kembali di 2.323,00. Fenomena apa yang sedang terjadi?',
      steps: [
        'Equal Lows di 2.320 menarik banyak stop loss pembeli (SSL).',
        'Tusukan cepat ke 2.315,50 memicu pesanan di bawah 2.320.',
        'Penutupan kembali di atas 2.320 (2.323) mengindikasikan kemungkinan Liquidity Sweep SSL.',
      ],
      expectedInsight: 'Amati reaksi setelah sweep: apakah muncul dorongan naik kuat atau hanya pantulan lemah.',
    },
    independentExercise: {
      prompt: 'Buka Lab Grafik skenario Likuiditas & Sapuan, lalu aktifkan overlay Likuiditas untuk mengamati letak BSL dan SSL.',
      checklist: [
        'Amati panjang sumbu saat sweep terjadi.',
        'Perhatikan di mana candle akhirnya ditutup.',
      ],
    },
    knowledgeCheck: {
      question: 'Di manakah area Sell-Side Liquidity (SSL) biasanya terkumpul pada grafik XAUUSD?',
      options: [
        'Di bawah swing low atau Equal Lows tempat stop loss posisi BUY menumpuk.',
        'Di tengah-tengah rentang konsolidasi.',
        'Jauh di atas harga tertinggi sepanjang masa.',
        'Pada angka kalender libur nasional.',
      ],
      correctIndex: 0,
      explanation: 'SSL berada di bawah level-level rendah yang jelas karena di sanalah banyak stop loss pembeli (perintah jual) dan breakout seller diletakkan.',
    },
  },
  {
    id: 'l3-2',
    levelId: 3,
    order: 2,
    title: 'Break of Structure (BOS) & Change of Character (CHoCH)',
    durationMin: 15,
    topicTag: 'BOS & CHoCH',
    objective: 'Membedakan sinyal kelanjutan tren (BOS) dan sinyal awal perubahan arah struktur (CHoCH).',
    conceptExplanation:
      'BOS dan CHoCH adalah dua istilah presisi untuk membaca momentum struktur. Break of Structure (BOS) terjadi saat harga menembus struktur searah tren yang sedang berjalan (konfirmasi kelanjutan). Change of Character (CHoCH) terjadi saat harga pertama kali mematahkan swing penentu tren sebelumnya ke arah berlawanan (peringatan awal potensi pembalikan).',
    whyItMatters:
      'Tanpa membedakan keduanya, Anda mudah bingung apakah sebuah penurunan merupakan koreksi wajar atau awal pembalikan besar.',
    howItWorks: [
      'Dalam Uptrend, menembus HH sebelumnya dengan body close adalah Bullish BOS (tren naik berlanjut).',
      'Jika dalam Uptrend harga justru menutup di bawah HL terakhir yang menciptakan HH tertinggi, itulah Bearish CHoCH.',
      'CHoCH bukan jaminan mutlak tren langsung terjun bebas; sering kali ia didahului sweep likuiditas pada timeframe lebih tinggi.',
      'Selalu utamakan penutupan body candle daripada tusukan sumbu untuk mengurangi sinyal palsu.',
    ],
    analogy:
      'BOS seperti pelari maraton yang terus memecahkan rekor kecepatannya sendiri di jalur yang sama. CHoCH adalah momen pertama ketika ia berbalik arah dan mulai berlari melintasi garis yang baru saja ia lewati.',
    visualExampleTitle: 'Perbedaan BOS vs CHoCH',
    visualDiagramType: 'trend-structure',
    visualDiagramCaption: 'BOS melanjutkan struktur aktif; CHoCH menjadi indikasi pertama pergeseran kendali.',
    visualSteps: [
      { label: 'Bullish BOS', value: 'Close > HH Lama', tone: 'bull' },
      { label: 'Bearish BOS', value: 'Close < LL Lama', tone: 'bear' },
      { label: 'CHoCH', value: 'Patahkan HL/LH', tone: 'gold' },
      { label: 'Validasi', value: 'Body Close + HTF', tone: 'neutral' },
    ],
    commonMistakes: [
      'Melabeli setiap pecahan kecil internal di M1 sebagai CHoCH besar.',
      'Langsung masuk melawan tren begitu muncul 1 candle merah tanpa konfirmasi level HL.',
      'Mengabaikan arah struktur pada timeframe lebih tinggi (Higher Timeframe).',
    ],
    guidedExercise: {
      prompt: 'Dalam downtrend H4 (LH dan LL berurutan), harga berhasil menutup di atas LH terakhir yang menghasilkan LL terendah. Label apa yang tepat?',
      steps: [
        'Tren aktif sebelumnya adalah bearish (turun).',
        'Harga mematahkan batas penjaga tren turun tersebut (LH terakhir).',
        'Ini adalah Bullish CHoCH (perubahan karakter awal ke arah naik).',
      ],
      expectedInsight: 'Setelah CHoCH, tunggu apakah harga mampu mempertahankan HL baru sebelum menyimpulkan tren naik sudah mapan.',
    },
    independentExercise: {
      prompt: 'Gambar sketsa sederhana di kertas: Uptrend dengan 2 BOS dilanjutkan 1 CHoCH.',
      checklist: [
        'Tandai titik HL yang tidak boleh ditembus.',
        'Tandai lokasi penutupan body candle yang mengonfirmasi CHoCH.',
      ],
    },
    knowledgeCheck: {
      question: 'Dalam kondisi Uptrend, apakah arti dari Bullish BOS?',
      options: [
        'Harga berhasil menembus puncak sebelumnya (HH) yang mengonfirmasi kelanjutan tren naik.',
        'Harga menembus lembah sebelumnya sebagai tanda pembalikan turun.',
        'Pasar berhenti bergerak karena libur.',
        'Spread berubah menjadi nol.',
      ],
      correctIndex: 0,
      explanation: 'BOS (Break of Structure) searah tren mengonfirmasi kelanjutan tren yang sedang berlangsung.',
    },
  },
  {
    id: 'l3-3',
    levelId: 3,
    order: 3,
    title: 'Order Block (OB) dan Fair Value Gap (FVG)',
    durationMin: 16,
    topicTag: 'Order Block & FVG',
    objective: 'Mengenali konsep Order Block dan Fair Value Gap (imbalance) sebagai area analisis lanjutan yang objektif.',
    conceptExplanation:
      'Order Block (OB) secara sederhana adalah candle berlawanan arah terakhir tepat sebelum terjadinya pergerakan impulsif kuat yang menembus struktur (BOS/CHoCH). Sementara itu, Fair Value Gap (FVG) adalah celah ketidakseimbangan pada tiga candle berurutan di mana sumbu candle pertama dan sumbu candle ketiga tidak saling bersentuhan karena dorongan harga yang terlalu cepat.',
    whyItMatters:
      'OB dan FVG membantu mempersempit area pengamatan dari zona Supply/Demand yang terlalu lebar menjadi area referensi yang lebih terukur untuk menunggu reaksi harga saat koreksi.',
    howItWorks: [
      'Bullish OB: candle turun terakhir sebelum lonjakan naik kuat yang memicu Bullish BOS.',
      'Bullish FVG: terjadi ketika High candle ke-1 lebih rendah daripada Low candle ke-3 (terdapat celah harga di candle ke-2).',
      'Harga sering (tidak selalu) kembali mengisi sebagian FVG atau menyentuh OB untuk menyeimbangkan transaksi.',
      'OB yang disertai FVG dan didahului sweep likuiditas umumnya memiliki kualitas konteks lebih baik.',
    ],
    analogy:
      'Saat Anda mengecat tembok dengan kuas super cepat, kadang ada bagian tipis yang terlewat (FVG). Pelukis sering kembali sebentar ke titik itu untuk meratakannya sebelum melanjutkan.',
    visualExampleTitle: 'Struktur 3 Candle FVG & Order Block',
    visualDiagramType: 'ob-fvg',
    visualDiagramCaption: 'Kombinasi candle asal dorongan (OB) dan celah ketidakseimbangan 3-candle (FVG).',
    visualSteps: [
      { label: 'Order Block', value: 'Candle Terakhir', tone: 'gold' },
      { label: 'Displacement', value: 'Impuls Candle ke-2', tone: 'bull' },
      { label: 'FVG Gap', value: 'H1 < L3 (Bullish)', tone: 'bull' },
      { label: 'Invalidasi', value: 'Close Tembus OB', tone: 'bear' },
    ],
    commonMistakes: [
      'Menyebut semua candle merah sebelum hijau sebagai Order Block meskipun tidak menembus struktur.',
      'Memaksa harga wajib kembali mengisi FVG padahal pasar kadang sedang melaju sangat kencang.',
      'Tidak menetapkan batas invalidasi yang jelas ketika OB ditembus penuh.',
    ],
    guidedExercise: {
      prompt: 'Tiga candle naik berurutan: C1 High = 2.340, C2 sangat besar naik ke 2.358, C3 Low = 2.346. Apakah ada Bullish FVG dan di rentang berapa?',
      steps: [
        'Bandingkan C1 High (2.340) dengan C3 Low (2.346).',
        'Karena C1 High < C3 Low, terdapat celah ketidakseimbangan.',
        'Rentang Bullish FVG adalah 2.340,00 hingga 2.346,00 ($6).',
      ],
      expectedInsight: 'FVG hanya membutuhkan perbandingan sumbu candle ke-1 dan ke-3 secara matematis.',
    },
    independentExercise: {
      prompt: 'Aktifkan overlay Order Block dan FVG di Lab Grafik pada skenario OB & FVG, lalu periksa reaksi harga ketika kembali masuk ke zona.',
      checklist: [
        'Identifikasi candle ke-1, ke-2, dan ke-3 pada FVG.',
        'Amati apakah OB berdekatan dengan FVG.',
      ],
    },
    knowledgeCheck: {
      question: 'Syarat matematis terbentuknya Bullish Fair Value Gap (FVG) pada 3 candle naik berurutan adalah...',
      options: [
        'High candle ke-1 berada lebih rendah daripada Low candle ke-3.',
        'Semua sumbu candle ke-1, ke-2, dan ke-3 bertumpuk sama rata.',
        'Body candle ke-2 lebih kecil dari candle ke-1.',
        'Harga penutupan candle ke-3 lebih rendah dari pembukaan candle ke-1.',
      ],
      correctIndex: 0,
      explanation: 'Celah ketidakseimbangan bullish muncul ketika pergerakan candle ke-2 begitu cepat sehingga High candle ke-1 tidak menyentuh Low candle ke-3.',
    },
  },
  {
    id: 'l3-4',
    levelId: 3,
    order: 4,
    title: 'Fibonacci Retracement & Area Diskon / Premium',
    durationMin: 13,
    topicTag: 'Fibonacci',
    objective: 'Menggunakan Fibonacci Retracement untuk mengukur kedalaman koreksi (diskon vs premium) secara objektif.',
    conceptExplanation:
      'Fibonacci Retracement adalah alat pengukur persentase koreksi dari satu ayunan harga (swing low ke swing high pada uptrend, atau sebaliknya). Level yang paling sering dipantau adalah 38,2%, 50% (equilibrium/keseimbangan), 61,8%, dan 78,6%. Konsepnya sejalan dengan prinsip dasar ekonomi: membeli di area diskon (di bawah 50% dari rentang naik) memberi rasio risiko yang lebih sehat daripada mengejar di puncak.',
    whyItMatters:
      'Fibonacci bukan alat ramal ajaib yang bekerja sendiri. Ia menjadi sangat berguna ketika disejajarkan (confluence) dengan zona Support/Resistance, Order Block, atau FVG yang sudah ada.',
    howItWorks: [
      'Pada tren naik, tarik Fibonacci dari Swing Low ke Swing High yang valid (sesudah BOS).',
      'Area di atas 50% disebut zona Premium (relatif mahal untuk membeli); di bawah 50% disebut zona Discount (relatif murah).',
      'Zona 61,8%–78,6% sering disebut area koreksi dalam yang banyak bertepatan dengan OB/Demand.',
      'Jika koreksi menembus 100% (awal swing), berarti dorongan impuls tersebut telah gagal total.',
    ],
    analogy:
      'Jika sebuah jaket harganya naik dari Rp100 ribu ke Rp200 ribu, lalu toko memberi diskon kembali ke Rp138 ribu (koreksi 61,8%), pembeli rasional lebih menyukai harga itu dibanding membelinya tepat di Rp198 ribu.',
    visualExampleTitle: 'Skala Retracement & Equilibrium',
    visualDiagramType: 'fibonacci',
    visualDiagramCaption: 'Level 50% membagi rentang ayunan harga menjadi area Premium dan Discount.',
    visualSteps: [
      { label: '0% – 38,2%', value: 'Area Premium', tone: 'bear' },
      { label: '50,0%', value: 'Equilibrium', tone: 'neutral' },
      { label: '61,8% – 78,6%', value: 'Area Diskon', tone: 'bull' },
      { label: 'Konfluensi', value: 'Gabung OB / S&R', tone: 'gold' },
    ],
    commonMistakes: [
      'Menarik Fibonacci dari titik acak yang bukan swing utama.',
      'Memasang order hanya karena harga menyentuh angka 61,8% tanpa melihat reaksi harga.',
      'Mengubah-ubah titik tarik agar pas dengan keinginan sendiri (confirmation bias).',
    ],
    guidedExercise: {
      prompt: 'Swing naik XAUUSD berjalan dari 2.300 ke 2.400 (rentang $100). Berapakah harga pada level Equilibrium (50%) dan level Diskon 61,8%?',
      steps: [
        '50% retracement dari puncak: 2.400 - (0,50 × 100) = 2.350,00.',
        '61,8% retracement dari puncak: 2.400 - (0,618 × 100) = 2.338,20.',
        'Artinya area di bawah 2.350,00 masuk zona Diskon dari ayunan naik tersebut.',
      ],
      expectedInsight: 'Membeli di sekitar zona diskon (bila struktur mendukung) membuat jarak ke invalidasi jauh lebih pendek.',
    },
    independentExercise: {
      prompt: 'Hitung level 50% dan 61,8% untuk ayunan turun dari 2.420 ke 2.340 (rentang $80).',
      checklist: [
        '50% = 2.340 + 40 = 2.380.',
        '61,8% = 2.340 + 49,44 = 2.389,44.',
      ],
    },
    knowledgeCheck: {
      question: 'Dalam ayunan naik dari 2.300 ke 2.400, level harga 2.335 berada di zona...',
      options: [
        'Diskon (di bawah titik keseimbangan 50% yaitu 2.350).',
        'Premium (di atas titik keseimbangan 50%).',
        'Di luar rentang swing.',
        'Titik invalidasi penuh 100%.',
      ],
      correctIndex: 0,
      explanation: 'Titik tengah 50% berada di 2.350. Karena 2.335 di bawah 2.350, maka harga sedang berada di area diskon.',
    },
  },
];
