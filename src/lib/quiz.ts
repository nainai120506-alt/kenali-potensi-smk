import { JURUSAN, type JurusanId } from "./jurusan";

export interface Opsi { teks: string; emoji: string; ke: JurusanId[] }
export interface Pertanyaan { tanya: string; opsi: Opsi[] }

const o = (emoji: string, teks: string, ...ke: JurusanId[]): Opsi => ({ emoji, teks, ke });

export const PERTANYAAN: Pertanyaan[] = [
  { tanya: "Saat waktu luang di rumah, kegiatan apa yang paling sering kamu lakukan?", opsi: [
    o("🖥️", "Utak-atik komputer, HP, atau setting Wi-Fi", "tkj"), o("👾", "Main game sambil penasaran cara membuatnya", "rpl"),
    o("🎨", "Menggambar, edit foto, atau bikin video", "dkv"), o("🔧", "Bongkar-pasang motor/sepeda", "tbsm", "tkr"),
    o("🍰", "Mencoba resep masakan atau kue", "kul"), o("🧵", "Menjahit, merajut, atau padu padan baju", "tbs"),
    o("📱", "Jualan online atau bikin konten promosi", "bdp"), o("🧑‍🤝‍🧑", "Merawat adik, nenek, atau orang sakit", "kep"),
  ]},
  { tanya: "Mata pelajaran SMP mana yang paling kamu nikmati?", opsi: [
    o("➗", "Matematika", "akl", "tp", "rpl"), o("⚛️", "IPA Fisika (listrik, gaya, energi)", "tl", "tkr", "tkj"),
    o("🧬", "IPA Biologi (tubuh manusia)", "kep"), o("🖌️", "Seni Budaya / Prakarya", "dkv", "tbs"),
    o("🗣️", "Bahasa Inggris", "php"), o("💻", "Informatika", "rpl", "tkj"),
    o("📰", "IPS / Ekonomi", "bdp", "akl", "mplb"), o("🥗", "Prakarya pengolahan makanan", "kul"),
  ]},
  { tanya: "Kalau ada barang elektronik rusak di rumah, apa reaksimu?", opsi: [
    o("🔌", "Langsung cek kabel dan colokan listriknya", "tl"), o("💾", "Coba restart atau install ulang softwarenya", "tkj", "rpl"),
    o("🪛", "Ambil obeng dan bongkar sendiri", "tkr", "tbsm", "tp"), o("📞", "Telepon tukang servis dan atur jadwalnya", "mplb"),
    o("🛍️", "Cari yang baru dan bandingkan harga termurah", "bdp", "akl"), o("🎨", "Malah kepikiran menghias ulang barangnya", "dkv", "tbs"),
    o("🙋", "Tanya orang lain dengan sopan siapa yang bisa bantu", "php", "kep"), o("🍳", "Asal bukan kompor, aku cuek saja", "kul"),
  ]},
  { tanya: "Konten YouTube/TikTok seperti apa yang paling sering kamu tonton?", opsi: [
    o("👨‍💻", "Tutorial coding atau review gadget", "rpl", "tkj"), o("🏎️", "Modifikasi mobil dan motor", "tkr", "tbsm"),
    o("🍜", "Masak-masak dan kuliner", "kul"), o("👠", "Fashion, OOTD, dan make up", "tbs"),
    o("🎞️", "Animasi, desain, dan sinematik", "dkv"), o("💸", "Bisnis, jualan, dan tips cuan", "bdp", "akl"),
    o("✈️", "Traveling dan review hotel", "php"), o("🏥", "Kesehatan dan kisah tenaga medis", "kep"),
    o("🏗️", "Proses pabrik dan mesin canggih", "tp", "tl"),
  ]},
  { tanya: "Di kerja kelompok, kamu biasanya kebagian peran apa?", opsi: [
    o("🧮", "Mengatur dan mencatat uang kas", "akl"), o("📝", "Mencatat, merapikan laporan, dan jadwal", "mplb"),
    o("🎤", "Presentasi dan meyakinkan guru", "bdp", "php"), o("🖼️", "Mendesain tampilan poster/PPT", "dkv"),
    o("🛠️", "Membuat alat atau prakarya", "tp", "tl", "tbs"), o("💻", "Mengurus bagian teknis laptop & proyektor", "tkj", "rpl"),
    o("🤗", "Menjaga suasana dan membantu teman yang kesulitan", "kep"), o("🍱", "Menyiapkan konsumsi", "kul"),
  ]},
  { tanya: "Bayangkan 10 tahun lagi. Di mana kamu ingin bekerja?", opsi: [
    o("🏢", "Kantor modern dengan meja rapi", "mplb", "akl"), o("🏦", "Bank atau lembaga keuangan", "akl"),
    o("🏨", "Hotel mewah atau kapal pesiar", "php"), o("🍽️", "Dapur restoran ternama", "kul"),
    o("🏭", "Pabrik industri besar", "tp", "tl"), o("🔩", "Bengkel atau dealer kendaraan", "tkr", "tbsm"),
    o("🏠", "Di rumah/kafe dengan laptop (remote)", "rpl", "dkv"), o("🏥", "Rumah sakit atau panti werdha", "kep"),
    o("🗼", "Ruang server atau menara jaringan", "tkj"), o("👗", "Butik atau rumah mode", "tbs"),
  ]},
  { tanya: "Hal apa yang paling membuatmu bangga kalau berhasil kamu lakukan?", opsi: [
    o("📶", "Membuat internet seluruh rumah lancar", "tkj"), o("📲", "Membuat aplikasi yang dipakai banyak orang", "rpl"),
    o("🖼️", "Karyaku dipuji dan dibagikan orang", "dkv"), o("🚘", "Mobil mogok jadi hidup lagi berkat aku", "tkr"),
    o("💡", "Lampu satu rumah menyala hasil pasanganku", "tl"), o("💰", "Daganganku laris habis", "bdp"),
    o("😋", "Orang ketagihan masakanku", "kul"), o("❤️", "Orang sakit merasa lebih baik karena aku", "kep"),
    o("👚", "Baju buatanku dipakai orang", "tbs"), o("📏", "Membuat benda yang ukurannya presisi sempurna", "tp"),
  ]},
  { tanya: "Bagaimana kamu paling suka belajar hal baru?", opsi: [
    o("🧩", "Memecahkan teka-teki dan logika", "rpl", "tkj"), o("✋", "Praktik langsung dengan tangan", "tkr", "tbsm", "tp", "tl"),
    o("👀", "Melihat contoh visual dan gambar", "dkv", "tbs"), o("📚", "Membaca dan mencatat dengan rapi", "akl", "mplb"),
    o("💬", "Ngobrol dan diskusi dengan orang", "bdp", "php"), o("🧪", "Mencoba-coba sampai berhasil", "kul"),
    o("🫶", "Melihat langsung dan mendampingi orang", "kep"),
  ]},
  { tanya: "Kalimat mana yang paling menggambarkan dirimu?", opsi: [
    o("🔢", "Aku teliti dan suka angka", "akl"), o("🗃️", "Aku suka segala sesuatu tertata", "mplb"),
    o("😊", "Aku ramah dan mudah akrab", "php"), o("🔥", "Aku berani dan suka tantangan", "bdp"),
    o("🌈", "Aku penuh imajinasi", "dkv", "tbs"), o("🧠", "Aku suka berpikir logis", "rpl", "tkj"),
    o("💪", "Aku kuat dan tidak takut kotor", "tkr", "tbsm"), o("🕊️", "Aku penyabar dan penyayang", "kep"),
    o("🎯", "Aku fokus dan presisi", "tp", "tl"), o("👩‍🍳", "Aku senang menyenangkan orang lewat makanan", "kul"),
  ]},
  { tanya: "Kalau diberi uang Rp1 juta untuk proyek, kamu akan…", opsi: [
    o("🧑‍🔧", "Beli peralatan bengkel kecil", "tbsm", "tkr"), o("🖊️", "Beli pen tablet untuk menggambar", "dkv"),
    o("📦", "Jadikan modal jualan online", "bdp"), o("📒", "Simpan dan catat rencana keuangannya", "akl"),
    o("🥘", "Bikin usaha makanan kecil-kecilan", "kul"), o("🪡", "Beli kain dan bikin baju sendiri", "tbs"),
    o("🔌", "Beli router dan perangkat jaringan", "tkj"), o("⌨️", "Ikut kursus coding online", "rpl"),
    o("☀️", "Rakit panel surya mini", "tl"),
  ]},
  { tanya: "Suara apa yang paling bikin kamu semangat?", opsi: [
    o("🏍️", "Suara mesin motor/mobil yang halus", "tbsm", "tkr"), o("⌨️", "Suara ketikan keyboard", "rpl", "mplb"),
    o("🍳", "Suara masakan di wajan panas", "kul"), o("🧵", "Suara mesin jahit", "tbs"),
    o("⚙️", "Suara mesin bubut berputar", "tp"), o("🔔", "Bel hotel dan sapaan tamu", "php"),
    o("🪙", "Bunyi notifikasi pesanan masuk", "bdp", "akl"), o("📷", "Bunyi jepretan kamera", "dkv"),
    o("💓", "Detak jantung lewat stetoskop", "kep"), o("📡", "Bunyi modem tersambung", "tkj"),
  ]},
  { tanya: "Kamu lebih nyaman bekerja dengan…", opsi: [
    o("🖥️", "Komputer dan data digital", "rpl", "tkj", "akl"), o("🔧", "Mesin dan alat berat", "tp", "tkr", "tbsm"),
    o("⚡", "Kabel dan rangkaian listrik", "tl"), o("👥", "Banyak orang setiap hari", "php", "bdp", "mplb"),
    o("🥕", "Bahan makanan", "kul"), o("🎨", "Warna, gambar, dan kain", "dkv", "tbs"),
    o("🩹", "Pasien dan orang yang butuh bantuan", "kep"),
  ]},
  { tanya: "Kalau temanmu curhat sedang sakit, apa yang kamu lakukan?", opsi: [
    o("🩺", "Tanya gejalanya dan beri saran P3K", "kep"), o("🍲", "Bawakan bubur buatan sendiri", "kul"),
    o("😄", "Hibur dia dengan ramah", "php"), o("🎁", "Bikinkan kartu ucapan lucu", "dkv"),
    o("📋", "Bantu catatkan tugas sekolah yang ketinggalan", "mplb"), o("💬", "Kirim meme lewat aplikasi buatanku", "rpl"),
    o("🛵", "Antar dia pakai motor yang sudah kucek", "tbsm"),
  ]},
  { tanya: "Kalau ikut lomba, lomba apa yang paling ingin kamu menangkan?", opsi: [
    o("🤖", "Lomba robotik", "tl", "tp", "rpl"), o("🧑‍💻", "Lomba membuat aplikasi/web", "rpl"),
    o("🌐", "Lomba IT network systems", "tkj"), o("🖼️", "Lomba poster/desain", "dkv"),
    o("🏁", "Lomba otomotif / mekanik cepat", "tkr", "tbsm"), o("👨‍🍳", "Lomba masak", "kul"),
    o("👗", "Lomba fashion show", "tbs"), o("💼", "Lomba business plan", "bdp", "akl"),
    o("🎙️", "Lomba pidato bahasa Inggris", "php", "mplb"), o("⛑️", "Lomba PMR / pertolongan pertama", "kep"),
  ]},
  { tanya: "Apa yang paling kamu khawatirkan dalam bekerja nanti?", opsi: [
    o("📉", "Kalau tidak menghasilkan banyak uang", "bdp"), o("🧾", "Kalau ada kesalahan hitungan", "akl"),
    o("😶", "Kalau harus diam sendirian seharian", "php", "bdp"), o("🗣️", "Kalau harus banyak bicara di depan umum", "rpl", "tp", "dkv"),
    o("🪑", "Kalau harus duduk terus di kantor", "tkr", "tbsm", "tl"), o("🙅", "Kalau tidak bisa berkreasi", "dkv", "tbs", "kul"),
    o("😔", "Kalau tidak bermanfaat untuk orang lain", "kep"), o("🌀", "Kalau pekerjaan berantakan tanpa jadwal", "mplb"),
    o("🐢", "Kalau teknologinya ketinggalan zaman", "tkj"),
  ]},
  { tanya: "Benda apa yang paling ingin kamu miliki?", opsi: [
    o("💻", "Laptop gaming spek tinggi", "rpl", "tkj"), o("📷", "Kamera mirrorless", "dkv"),
    o("🧰", "Toolbox lengkap", "tkr", "tbsm", "tp"), o("🧵", "Mesin jahit portabel", "tbs"),
    o("🔪", "Set pisau chef", "kul"), o("📈", "Toko online sendiri", "bdp"),
    o("🧮", "Kalkulator finansial & planner", "akl", "mplb"), o("🛂", "Paspor penuh cap negara lain", "php"),
    o("🩺", "Stetoskop dan perlengkapan medis", "kep"), o("🔋", "Multimeter dan solder", "tl"),
  ]},
  { tanya: "Kamu disuruh membantu acara sekolah. Bagian mana yang kamu pilih?", opsi: [
    o("🎛️", "Sound system dan listrik panggung", "tl"), o("📡", "Live streaming dan Wi-Fi", "tkj"),
    o("🎟️", "Penerima tamu", "php"), o("💵", "Bendahara acara", "akl"),
    o("📄", "Sekretaris: undangan dan absensi", "mplb"), o("🪧", "Desain spanduk dan dokumentasi", "dkv"),
    o("🥤", "Bazar makanan", "kul", "bdp"), o("🩹", "Tim kesehatan / PMR", "kep"),
    o("🎭", "Kostum pentas", "tbs"),
  ]},
  { tanya: "Saat melihat sebuah mobil keren, apa yang pertama kamu perhatikan?", opsi: [
    o("🔥", "Mesinnya, berapa cc dan tenaganya", "tkr"), o("🎨", "Desain dan warna bodinya", "dkv"),
    o("💲", "Harganya dan cara menjualnya", "bdp", "akl"), o("📺", "Fitur layar dan teknologinya", "rpl", "tkj"),
    o("🔩", "Bagaimana komponennya dibuat di pabrik", "tp"), o("🔋", "Apakah itu mobil listrik", "tl", "tbsm"),
    o("🪑", "Kenyamanan interior dan joknya", "tbs", "php"), o("🙂", "Aku tidak terlalu tertarik mobil", "kep", "kul", "mplb"),
  ]},
  { tanya: "Kalau ada tamu datang ke rumah, kamu biasanya…", opsi: [
    o("🫖", "Menyiapkan minum dan camilan", "kul", "php"), o("🤝", "Menyambut dan mengajak ngobrol", "php", "bdp"),
    o("🧹", "Merapikan ruang tamu dulu", "mplb"), o("📶", "Kasih password Wi-Fi", "tkj"),
    o("🚪", "Di kamar saja melanjutkan proyekku", "rpl", "dkv", "tbs"), o("👵", "Menemani tamu yang sudah sepuh", "kep"),
    o("🛠️", "Membantu ayah memperbaiki sesuatu", "tkr", "tl", "tp", "tbsm"),
  ]},
  { tanya: "Apa arti sukses buatmu?", opsi: [
    o("🏆", "Punya bisnis sendiri yang besar", "bdp", "tbsm", "kul"), o("🌏", "Bekerja di luar negeri", "php", "kep"),
    o("🧑‍💼", "Karier stabil di perusahaan ternama", "akl", "mplb"), o("🧑‍🔬", "Jadi ahli teknik yang dicari industri", "tp", "tl", "tkr"),
    o("🖥️", "Jadi programmer di startup teknologi", "rpl"), o("🛡️", "Jadi pakar jaringan & keamanan siber", "tkj"),
    o("✨", "Karya kreatifku dikenal banyak orang", "dkv", "tbs"), o("🤲", "Bisa menolong banyak orang", "kep"),
  ]},
  { tanya: "Tugas mana yang paling ingin kamu kerjakan selama satu hari?", opsi: [
    o("🗂️", "Merapikan 100 dokumen jadi arsip digital", "mplb"), o("📊", "Membuat laporan keuangan toko", "akl"),
    o("🐛", "Mencari kesalahan di program komputer", "rpl"), o("🔗", "Menyambung kabel jaringan 1 gedung", "tkj"),
    o("🛵", "Servis 5 motor pelanggan", "tbsm"), o("🚙", "Ganti oli dan tune up mobil", "tkr"),
    o("🏗️", "Memasang instalasi listrik rumah baru", "tl"), o("⚙️", "Membuat baut dengan mesin CNC", "tp"),
    o("🎂", "Membuat kue ulang tahun 3 tingkat", "kul"), o("👘", "Menjahit gaun pesta", "tbs"),
  ]},
  { tanya: "Bagaimana sikapmu terhadap darah, kotoran, atau oli?", opsi: [
    o("🧤", "Biasa saja, siap menolong yang terluka", "kep"), o("🛢️", "Oli dan gemuk itu teman sehari-hari", "tkr", "tbsm"),
    o("🧽", "Asal bisa dicuci, aku santai", "tp", "tl", "kul"), o("😬", "Lebih suka tempat yang bersih dan wangi", "mplb", "akl", "php"),
    o("🖥️", "Aku lebih suka dunia digital saja", "rpl", "tkj", "dkv"), o("🧶", "Aku lebih suka kain dan benang", "tbs"),
    o("📦", "Yang penting bisa jualan", "bdp"),
  ]},
  { tanya: "Aplikasi apa yang paling sering kamu buka?", opsi: [
    o("🎨", "Canva / CapCut / Ibis Paint", "dkv"), o("🛍️", "Shopee / Tokopedia / TikTok Shop", "bdp"),
    o("📗", "Excel / Spreadsheet", "akl", "mplb"), o("🧑‍💻", "VS Code / aplikasi belajar coding", "rpl"),
    o("📡", "Speedtest / aplikasi Wi-Fi analyzer", "tkj"), o("📖", "Cookpad / resep masakan", "kul"),
    o("📌", "Pinterest fashion", "tbs", "dkv"), o("🗺️", "Traveloka / Google Maps", "php"),
    o("💊", "Aplikasi kesehatan / Halodoc", "kep"), o("🔧", "Video tutorial bengkel", "tkr", "tbsm", "tp", "tl"),
  ]},
  { tanya: "Kalau gagal dalam sesuatu, apa yang kamu lakukan?", opsi: [
    o("🔍", "Mengecek ulang langkah demi langkah", "rpl", "tkj", "tl"), o("🔁", "Mencoba lagi dengan cara lain", "kul", "dkv"),
    o("📈", "Mencari strategi baru agar lebih untung", "bdp"), o("📓", "Mencatat kesalahan agar tidak terulang", "akl", "mplb"),
    o("🧘", "Tetap tenang dan sabar", "kep", "php"), o("🛠️", "Membongkar ulang dan pasang lebih teliti", "tkr", "tbsm", "tp"),
    o("✂️", "Mengulang potongan hingga rapi", "tbs"),
  ]},
  { tanya: "Kalau boleh memilih satu kata untuk masa depanmu, apa itu?", opsi: [
    o("🚀", "Inovasi", "rpl", "tkj"), o("🎨", "Kreasi", "dkv", "tbs"), o("⚙️", "Presisi", "tp", "tl"),
    o("🏁", "Kecepatan", "tkr", "tbsm"), o("💹", "Cuan", "bdp", "akl"), o("📐", "Keteraturan", "mplb"),
    o("🌍", "Petualangan", "php"), o("🍲", "Rasa", "kul"), o("💖", "Kepedulian", "kep"),
  ]},
];

export interface HasilJurusan { id: JurusanId; persen: number; alasan: string[] }

/** answers[i] = index of chosen option for question i (or undefined if skipped) */
export function hitungHasil(jawaban: (number | undefined)[], soal: Pertanyaan[] = PERTANYAAN): HasilJurusan[] {
  return JURUSAN.map((j) => {
    let skor = 0;
    let maks = 0;
    const alasan: string[] = [];
    soal.forEach((p, i) => {
      if (!p.opsi.some((op) => op.ke.includes(j.id))) return;
      maks += 1;
      const pilih = jawaban[i];
      const op = pilih === undefined ? undefined : p.opsi[pilih];
      if (op && op.ke.includes(j.id)) {
        skor += op.ke.length === 1 ? 1 : 0.8;
        alasan.push(op.teks);
      }
    });
    const persen = maks === 0 ? 0 : Math.round((skor / maks) * 100);
    return { id: j.id, persen, alasan };
  }).sort((a, b) => b.persen - a.persen);
}

/** Everyday interests, not prior technical knowledge, for each individual major. */
const MINAT_DASAR: Partial<Record<JurusanId, string[]>> = {
  tkj: ["mengenali bagian-bagian komputer", "mencari penyebab Wi-Fi di rumah tidak lancar", "belajar memasang kabel jaringan", "mencoba mengatur koneksi internet", "memahami cara komputer saling terhubung", "merawat laptop agar tetap bekerja dengan baik", "belajar melindungi akun dan jaringan dari gangguan", "membantu teman mengatasi masalah komputer", "mengenal cara kerja penyimpanan dan server", "mencoba membuat jaringan kecil dengan bimbingan"],
  rpl: ["mencari tahu bagaimana aplikasi di HP dibuat", "mencoba membuat halaman website sederhana", "memecahkan teka-teki logika", "menyusun langkah-langkah untuk menyelesaikan masalah", "belajar menulis kode program dari awal", "mencari penyebab aplikasi tidak berjalan", "merancang tampilan aplikasi yang mudah digunakan", "mengatur data agar mudah dicari", "membuat permainan digital sederhana", "mengembangkan aplikasi untuk membantu kegiatan sehari-hari"],
  dkv: ["menggambar untuk menyampaikan ide", "memadukan warna agar tampilan menarik", "membuat poster acara sekolah", "mengedit foto dengan aplikasi desain", "mencoba mengambil foto dengan komposisi yang baik", "menyusun tulisan dan gambar agar mudah dibaca", "membuat video pendek yang bercerita", "merancang simbol atau logo sederhana", "mencoba membuat ilustrasi digital", "mengubah pesan menjadi karya visual"],
  tkr: ["mengenali bagian-bagian mesin mobil", "mencari tahu penyebab mobil sulit menyala", "belajar merawat mesin kendaraan roda empat", "mengenal fungsi rem dan ban mobil", "belajar menggunakan alat bengkel dengan bimbingan", "memahami cara kerja transmisi mobil", "mengenal sistem kelistrikan mobil", "membaca petunjuk perawatan kendaraan", "mengamati pemeriksaan kendaraan di bengkel", "belajar memeriksa kondisi mobil secara teratur"],
  tbsm: ["mengenali bagian-bagian sepeda motor", "mencari tahu penyebab motor sulit menyala", "belajar merawat rantai dan ban motor", "mengenal cara kerja mesin sepeda motor", "belajar menggunakan alat servis motor dengan bimbingan", "memahami fungsi rem sepeda motor", "mengenal sistem injeksi motor", "mempelajari kelistrikan sepeda motor", "membantu mencatat kebutuhan servis pelanggan", "belajar mengelola bengkel motor kecil"],
  tl: ["mencari tahu bagaimana lampu rumah bisa menyala", "mengenal fungsi kabel dan sakelar", "belajar membaca gambar rangkaian listrik sederhana", "mengenal alat ukur listrik dengan bimbingan", "belajar merancang rangkaian bertegangan rendah yang aman", "memahami penggunaan listrik yang hemat", "mengenal alat pelindung saat praktik kelistrikan", "mencari tahu cara kerja motor listrik", "mempelajari energi surya dan sumber listrik lain", "mengamati pemasangan listrik oleh tenaga ahli"],
  tp: ["mencari tahu bagaimana benda logam dibuat", "mengukur benda dengan teliti", "membaca gambar bentuk dan ukuran suatu benda", "mengenal mesin bubut di tempat praktik", "belajar menggunakan alat ukur dengan bimbingan", "memahami cara membuat komponen mesin", "mengenal proses pemotongan dan pembentukan logam", "mempelajari cara kerja mesin CNC", "memeriksa apakah ukuran hasil kerja sudah tepat", "membuat benda sederhana sesuai rancangan"],
  akl: ["mencatat pemasukan dan pengeluaran uang", "memeriksa kembali hitungan uang kas", "menyusun anggaran belanja sederhana", "mengelompokkan bukti pembelian", "belajar memakai spreadsheet untuk menghitung", "membaca laporan keuangan sederhana", "mencari penyebab selisih catatan uang", "mengenal pencatatan transaksi usaha", "mempelajari dasar pajak dan layanan keuangan", "membantu membuat laporan uang kegiatan sekolah"],
  mplb: ["merapikan dokumen agar mudah ditemukan", "menyusun jadwal kegiatan", "membuat surat atau undangan resmi", "mencatat hasil diskusi kelompok", "mengolah dokumen dengan komputer", "mengatur arsip digital", "membantu menyiapkan rapat atau acara", "menjawab pesan dengan bahasa yang sopan", "mencatat data dengan rapi dan lengkap", "belajar melayani kebutuhan administrasi orang lain"],
  bdp: ["mencoba menawarkan produk dengan sopan", "mencari tahu kebutuhan calon pembeli", "membuat konten promosi sederhana", "membandingkan harga dan keunggulan produk", "belajar mengelola toko online", "menghitung modal dan keuntungan penjualan", "menyusun ide usaha kecil", "berkomunikasi dengan pelanggan", "mempelajari cara menampilkan produk agar menarik", "mencoba strategi penjualan yang jujur"],
  kul: ["mencoba resep makanan sederhana", "mengenali bahan dan bumbu masakan", "mengukur bahan sesuai resep", "belajar menyiapkan bahan dengan aman", "menghias makanan agar menarik", "membuat kue atau roti sederhana", "menjaga kebersihan dapur dan bahan makanan", "mengenali rasa dan memperbaiki resep", "menghitung kebutuhan bahan untuk beberapa porsi", "menyusun menu makanan untuk acara kecil"],
  php: ["menyambut tamu dengan ramah", "membantu orang mendapatkan informasi", "belajar percakapan bahasa Inggris untuk melayani tamu", "menyiapkan ruang yang bersih dan nyaman", "mengenal kegiatan kerja di hotel", "membantu mengatur pemesanan kamar", "menata meja untuk pelayanan makanan", "mendengarkan kebutuhan tamu dengan sabar", "mengenali tempat wisata untuk memberi saran", "belajar menangani keluhan tamu dengan sopan"],
  kep: ["mengenal cara menjaga kesehatan tubuh", "mendengarkan orang yang sedang kurang sehat", "mempelajari pertolongan pertama dengan pembimbing", "membantu orang lanjut usia dalam kegiatan sederhana", "mengenal kebiasaan hidup bersih", "belajar mengamati kondisi tubuh tanpa mendiagnosis sendiri", "mencatat informasi kesehatan dengan teliti", "mengenal alat kesehatan dasar", "mendampingi orang yang membutuhkan bantuan", "belajar menjaga privasi dan kenyamanan pasien"],
  tbs: ["menggambar ide model pakaian", "memadukan warna dan jenis kain", "belajar menjahit dengan bimbingan", "mengukur ukuran badan dengan teliti", "mengenal pola pakaian sederhana", "memperbaiki jahitan atau kancing yang lepas", "memilih kain sesuai kebutuhan pakaian", "membuat aksesori dari kain", "merapikan hasil jahitan", "mengembangkan desain pakaian sendiri"],
};

export interface SoalJurusan { tanya: string; aspek: string; kategori: "Minat dasar" | "Sikap belajar" }
export const OPSI_JURUSAN = [
  { teks: "Sangat sesuai", detail: "Aku tertarik dan ingin mencobanya.", skor: 3 },
  { teks: "Cukup sesuai", detail: "Aku cukup tertarik, meski masih perlu belajar.", skor: 2 },
  { teks: "Kurang sesuai", detail: "Aku belum terlalu tertarik atau masih ragu.", skor: 1 },
  { teks: "Tidak sesuai", detail: "Ini tidak menggambarkan minatku saat ini.", skor: 0 },
] as const;

export function pertanyaanJurusan(id: JurusanId): SoalJurusan[] {
  const j = JURUSAN.find((jur) => jur.id === id)!;
  return [
    ...(MINAT_DASAR[id] ?? j.dipelajari.map((materi) => `mengenal ${materi.toLowerCase()}`)).map((aspek) => ({ tanya: `Apakah kamu tertarik untuk ${aspek}?`, aspek, kategori: "Minat dasar" as const })),
    { tanya: `Apakah kamu mau mempelajari ${j.dipelajari[0]?.toLowerCase()} dari dasar, meskipun belum pernah mencobanya?`, aspek: `belajar ${j.dipelajari[0]?.toLowerCase()} dari dasar`, kategori: "Sikap belajar" },
    { tanya: `Saat latihan ${j.singkatan} belum berhasil, apakah kamu mau mencoba lagi dengan bimbingan?`, aspek: "mencoba kembali saat latihan belum berhasil", kategori: "Sikap belajar" },
    { tanya: `Apakah kamu bersedia mengikuti petunjuk, menjaga keselamatan, dan menggunakan alat praktik ${j.singkatan} dengan bertanggung jawab?`, aspek: "mengikuti petunjuk dan menjaga keselamatan praktik", kategori: "Sikap belajar" },
    { tanya: `Apakah kamu mau bekerja bersama teman dan menerima masukan saat mengerjakan proyek ${j.singkatan}?`, aspek: "bekerja sama dan menerima masukan", kategori: "Sikap belajar" },
    { tanya: `Apakah kamu ingin mencari tahu kegiatan siswa ${j.singkatan} melalui kunjungan sekolah atau berbicara dengan guru jurusan?`, aspek: `mengenal kegiatan belajar ${j.singkatan} lebih jauh`, kategori: "Sikap belajar" },
  ];
}

export function hitungHasilJurusan(id: JurusanId, jawaban: (number | undefined)[]) {
  const soal = pertanyaanJurusan(id);
  let skor = 0;
  let terjawab = 0;
  const kekuatan: string[] = [];
  const eksplorasi: string[] = [];
  soal.forEach((s, i) => {
    const index = jawaban[i];
    const op = index === undefined ? undefined : OPSI_JURUSAN[index];
    if (!op) return;
    terjawab++;
    skor += op.skor;
    if (op.skor >= 2) kekuatan.push(s.aspek);
    else eksplorasi.push(s.aspek);
  });
  const maks = soal.length * 3;
  const persen = Math.round((skor / maks) * 100);
  const label = persen >= 75 ? "Minatmu kuat" : persen >= 50 ? "Minatmu mulai terlihat" : "Masih perlu eksplorasi";
  const umpanBalik = persen >= 75
    ? "Jawabanmu menunjukkan ketertarikan yang kuat pada kegiatan dan sikap belajar di jurusan ini. Coba pengalaman praktik sederhana untuk memastikan kamu menikmati prosesnya, bukan hanya hasilnya."
    : persen >= 50
      ? "Ada kegiatan di jurusan ini yang menarik bagimu, tetapi sebagian masih membuatmu ragu. Kenali dulu kegiatan yang belum kamu sukai sebelum menentukan pilihan."
      : "Banyak kegiatan jurusan ini belum sesuai dengan minatmu saat ini. Itu tidak berarti kamu tidak mampu. Kamu boleh mengenalnya lebih dulu atau mencoba tes jurusan lain.";
  return { id, persen, skor, maks, terjawab, lengkap: terjawab === soal.length, label, umpanBalik, kekuatan, eksplorasi };
}
