import { JURUSAN_BARU, INFO_BARU, type JurusanBaruId } from "./jurusan-baru";
export type JurusanId =
  | "tkj" | "rpl" | "dkv" | "tkr" | "tbsm" | "tl" | "tp"
  | "akl" | "mplb" | "bdp" | "kul" | "php" | "kep" | "tbs" | JurusanBaruId;

export interface Pekerjaan { judul: string; deskripsi: string; gaji: string; icon: string }
export interface Skill { nama: string; detail: string; level: number }
export interface Jurusan {
  id: JurusanId;
  nama: string;
  singkatan: string;
  bidang: string;
  icon: string;
  deskripsi: string;
  dipelajari: string[];
  lamaBelajar: string;
  kuliah: string[];
  pekerjaan: Pekerjaan[];
  hardSkill: Skill[];
  softSkill: Skill[];
}

export const JURUSAN: Jurusan[] = [
  {
    id: "tkj", nama: "Teknik Komputer dan Jaringan", singkatan: "TKJ", bidang: "Teknologi dan Rekayasa", icon: "🌐",
    deskripsi: "Mempelajari cara merakit komputer, memperbaiki perangkat, serta membangun dan mengelola jaringan internet di sekolah, kantor hingga perusahaan.",
    dipelajari: ["Perakitan & perbaikan komputer", "Instalasi sistem operasi", "Jaringan LAN, WAN & Wi-Fi", "Konfigurasi router (MikroTik, Cisco)", "Server & keamanan jaringan", "Fiber optik"],
    lamaBelajar: "3 tahun (termasuk PKL 3–6 bulan)",
    kuliah: ["Teknik Informatika", "Sistem Informasi", "Teknik Telekomunikasi"],
    pekerjaan: [
      { judul: "Network Engineer", deskripsi: "Merancang dan merawat jaringan internet perusahaan.", gaji: "Rp4–10 jt/bulan", icon: "🛰️" },
      { judul: "Teknisi Komputer", deskripsi: "Memperbaiki hardware dan software komputer/laptop.", gaji: "Rp3–6 jt/bulan", icon: "🖥️" },
      { judul: "Teknisi Fiber Optik / ISP", deskripsi: "Memasang jaringan internet rumah & kantor untuk provider.", gaji: "Rp3,5–7 jt/bulan", icon: "🔌" },
      { judul: "IT Support", deskripsi: "Membantu karyawan saat ada masalah teknologi.", gaji: "Rp3,5–7 jt/bulan", icon: "🧑‍💻" },
      { judul: "System Administrator", deskripsi: "Mengelola server dan data perusahaan.", gaji: "Rp5–12 jt/bulan", icon: "🗄️" },
    ],
    hardSkill: [
      { nama: "Perakitan hardware", detail: "Mengenal komponen PC dan cara memasangnya.", level: 85 },
      { nama: "Konfigurasi jaringan", detail: "Mengatur IP address, router, switch dan Wi-Fi.", level: 90 },
      { nama: "Administrasi server", detail: "Linux/Windows Server, DNS, DHCP, web server.", level: 75 },
      { nama: "Keamanan jaringan", detail: "Firewall dan dasar-dasar cyber security.", level: 70 },
    ],
    softSkill: [
      { nama: "Logika & pemecahan masalah", detail: "Mencari sumber gangguan secara runtut.", level: 90 },
      { nama: "Teliti & sabar", detail: "Satu kabel salah bisa membuat jaringan mati.", level: 80 },
      { nama: "Mau terus belajar", detail: "Teknologi berubah sangat cepat.", level: 85 },
    ],
  },
  {
    id: "rpl", nama: "Rekayasa Perangkat Lunak", singkatan: "RPL", bidang: "Teknologi dan Rekayasa", icon: "💻",
    deskripsi: "Belajar membuat aplikasi, website, dan game—mulai dari merancang tampilan, menulis kode program, sampai mengelola database.",
    dipelajari: ["Dasar pemrograman", "Pemrograman web (HTML, CSS, JavaScript, PHP)", "Aplikasi mobile Android", "Basis data (SQL)", "Desain UI/UX", "Pemrograman berorientasi objek"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Teknik Informatika", "Ilmu Komputer", "Rekayasa Perangkat Lunak"],
    pekerjaan: [
      { judul: "Web Developer", deskripsi: "Membuat dan merawat website.", gaji: "Rp4–12 jt/bulan", icon: "🌍" },
      { judul: "Mobile App Developer", deskripsi: "Membangun aplikasi Android/iOS.", gaji: "Rp5–15 jt/bulan", icon: "📱" },
      { judul: "Game Developer", deskripsi: "Membuat game untuk PC dan HP.", gaji: "Rp4–12 jt/bulan", icon: "🎮" },
      { judul: "Software Tester (QA)", deskripsi: "Menguji aplikasi agar bebas bug.", gaji: "Rp4–9 jt/bulan", icon: "🐞" },
      { judul: "Freelance Programmer", deskripsi: "Mengerjakan proyek dari klien dalam & luar negeri.", gaji: "Per proyek, tak terbatas", icon: "🚀" },
    ],
    hardSkill: [
      { nama: "Bahasa pemrograman", detail: "JavaScript, PHP, Java/Kotlin, Python.", level: 95 },
      { nama: "Database", detail: "Menyimpan dan mengolah data dengan SQL.", level: 80 },
      { nama: "UI/UX dasar", detail: "Membuat tampilan aplikasi yang nyaman dipakai.", level: 65 },
      { nama: "Git & kolaborasi", detail: "Bekerja bersama tim dengan version control.", level: 70 },
    ],
    softSkill: [
      { nama: "Berpikir logis", detail: "Memecah masalah besar jadi langkah kecil.", level: 95 },
      { nama: "Tekun", detail: "Mencari bug bisa butuh waktu berjam-jam.", level: 85 },
      { nama: "Kreatif", detail: "Menemukan solusi dan ide aplikasi baru.", level: 75 },
    ],
  },
  {
    id: "dkv", nama: "Desain Komunikasi Visual", singkatan: "DKV", bidang: "Seni dan Industri Kreatif", icon: "🎨",
    deskripsi: "Mengolah ide menjadi karya visual: desain grafis, ilustrasi, fotografi, video, animasi dan branding untuk menyampaikan pesan.",
    dipelajari: ["Dasar seni rupa & nirmana", "Desain grafis (Photoshop, Illustrator, Canva)", "Fotografi", "Videografi & editing", "Animasi 2D", "Tipografi & branding"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Desain Komunikasi Visual", "Film & Animasi", "Seni Rupa"],
    pekerjaan: [
      { judul: "Desainer Grafis", deskripsi: "Membuat logo, poster, kemasan, konten media sosial.", gaji: "Rp3,5–9 jt/bulan", icon: "🖌️" },
      { judul: "Fotografer", deskripsi: "Foto produk, acara, wedding, hingga jurnalistik.", gaji: "Per proyek / Rp3–8 jt", icon: "📸" },
      { judul: "Video Editor", deskripsi: "Mengedit video YouTube, iklan, dan film.", gaji: "Rp4–10 jt/bulan", icon: "🎬" },
      { judul: "Ilustrator / Animator", deskripsi: "Menggambar karakter untuk buku, game, animasi.", gaji: "Rp4–12 jt/bulan", icon: "✏️" },
      { judul: "Content Creator", deskripsi: "Membuat konten kreatif untuk brand atau diri sendiri.", gaji: "Tak terbatas", icon: "🌟" },
    ],
    hardSkill: [
      { nama: "Software desain", detail: "Adobe Photoshop, Illustrator, Premiere, Canva.", level: 90 },
      { nama: "Menggambar & sketsa", detail: "Menuangkan ide ke kertas atau tablet.", level: 75 },
      { nama: "Komposisi & warna", detail: "Memilih warna, layout dan huruf yang pas.", level: 85 },
      { nama: "Fotografi & video", detail: "Mengatur kamera, cahaya dan sudut pengambilan.", level: 70 },
    ],
    softSkill: [
      { nama: "Kreativitas tinggi", detail: "Selalu punya ide segar.", level: 95 },
      { nama: "Peka estetika", detail: "Bisa membedakan desain bagus dan kurang.", level: 85 },
      { nama: "Terbuka pada kritik", detail: "Revisi dari klien adalah hal biasa.", level: 75 },
    ],
  },
  {
    id: "tkr", nama: "Teknik Kendaraan Ringan", singkatan: "TKR", bidang: "Teknologi dan Rekayasa", icon: "🚗",
    deskripsi: "Mempelajari cara kerja, perawatan dan perbaikan mobil—mesin, sistem kelistrikan, rem, suspensi hingga teknologi injeksi modern.",
    dipelajari: ["Motor bensin & diesel", "Sistem bahan bakar injeksi (EFI)", "Kelistrikan bodi & AC mobil", "Sistem rem, kemudi & suspensi", "Pemindah tenaga (transmisi)", "Diagnosa dengan scanner"],
    lamaBelajar: "3 tahun (termasuk PKL di bengkel/dealer)",
    kuliah: ["Teknik Mesin", "Teknik Otomotif", "Pendidikan Teknik Otomotif"],
    pekerjaan: [
      { judul: "Mekanik Mobil", deskripsi: "Servis & perbaikan mobil di bengkel resmi atau umum.", gaji: "Rp3–7 jt/bulan", icon: "🔧" },
      { judul: "Service Advisor", deskripsi: "Menjadi penghubung pelanggan dan mekanik di dealer.", gaji: "Rp4–8 jt/bulan", icon: "📋" },
      { judul: "Teknisi Industri Otomotif", deskripsi: "Bekerja di pabrik perakitan mobil.", gaji: "Rp4,5–8 jt/bulan", icon: "🏭" },
      { judul: "Pemilik Bengkel", deskripsi: "Membuka usaha bengkel sendiri.", gaji: "Tak terbatas", icon: "🏪" },
    ],
    hardSkill: [
      { nama: "Perawatan mesin", detail: "Tune up, ganti oli, overhaul mesin.", level: 90 },
      { nama: "Kelistrikan otomotif", detail: "Membaca wiring diagram dan memperbaiki korsleting.", level: 75 },
      { nama: "Diagnosa kerusakan", detail: "Memakai scanner OBD dan alat ukur.", level: 80 },
      { nama: "Penggunaan alat bengkel", detail: "Kunci momen, dongkrak, kompresor.", level: 85 },
    ],
    softSkill: [
      { nama: "Teliti", detail: "Keselamatan pengendara bergantung pada pekerjaanmu.", level: 90 },
      { nama: "Fisik kuat", detail: "Banyak bekerja dengan tangan dan berdiri.", level: 75 },
      { nama: "Jujur & melayani", detail: "Menjelaskan kerusakan dengan jujur ke pelanggan.", level: 80 },
    ],
  },
  {
    id: "tbsm", nama: "Teknik dan Bisnis Sepeda Motor", singkatan: "TBSM", bidang: "Teknologi dan Rekayasa", icon: "🏍️",
    deskripsi: "Fokus pada perawatan, perbaikan dan modifikasi sepeda motor, sekaligus belajar mengelola bisnis bengkel motor.",
    dipelajari: ["Mesin motor 2 & 4 tak", "Sistem injeksi motor (PGM-FI)", "Kelistrikan motor", "Chassis & pengereman", "Motor listrik", "Kewirausahaan bengkel"],
    lamaBelajar: "3 tahun (termasuk PKL di AHASS/dealer)",
    kuliah: ["Teknik Mesin", "Teknik Otomotif", "Manajemen Bisnis"],
    pekerjaan: [
      { judul: "Mekanik Motor", deskripsi: "Servis motor di bengkel resmi (AHASS, Yamaha, dll).", gaji: "Rp3–6 jt/bulan", icon: "🛠️" },
      { judul: "Teknisi Motor Listrik", deskripsi: "Profesi masa depan seiring tren kendaraan listrik.", gaji: "Rp4–8 jt/bulan", icon: "⚡" },
      { judul: "Sales Dealer Motor", deskripsi: "Menjual motor dan menjelaskan spesifikasinya.", gaji: "Rp3–6 jt + bonus", icon: "🤝" },
      { judul: "Wirausaha Bengkel & Sparepart", deskripsi: "Membuka bengkel atau toko onderdil.", gaji: "Tak terbatas", icon: "🏪" },
    ],
    hardSkill: [
      { nama: "Servis berkala", detail: "Setel klep, karburator/injeksi, CVT.", level: 90 },
      { nama: "Kelistrikan motor", detail: "Pengapian, pengisian, lampu.", level: 75 },
      { nama: "Modifikasi", detail: "Upgrade performa dan tampilan motor.", level: 60 },
      { nama: "Dasar bisnis", detail: "Hitung modal, harga jasa, stok sparepart.", level: 65 },
    ],
    softSkill: [
      { nama: "Cekatan", detail: "Pelanggan ingin motornya cepat selesai.", level: 80 },
      { nama: "Ramah pelanggan", detail: "Komunikasi yang baik bikin pelanggan balik lagi.", level: 75 },
      { nama: "Jiwa wirausaha", detail: "Berani memulai usaha sendiri.", level: 70 },
    ],
  },
  {
    id: "tl", nama: "Teknik Instalasi Tenaga Listrik", singkatan: "TITL", bidang: "Teknologi dan Rekayasa", icon: "⚡",
    deskripsi: "Belajar memasang dan merawat instalasi listrik di rumah, gedung dan industri, termasuk panel listrik, motor listrik dan panel surya.",
    dipelajari: ["Dasar listrik & elektronika", "Instalasi penerangan rumah & gedung", "Panel listrik & PLC", "Instalasi motor listrik", "Pembangkit tenaga surya", "K3 kelistrikan"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Teknik Elektro", "Teknik Energi", "Teknik Listrik"],
    pekerjaan: [
      { judul: "Teknisi Listrik / Elektrikal", deskripsi: "Memasang dan memperbaiki listrik gedung.", gaji: "Rp3,5–7 jt/bulan", icon: "💡" },
      { judul: "Teknisi PLN / Jaringan Distribusi", deskripsi: "Merawat jaringan listrik ke rumah-rumah.", gaji: "Rp4–9 jt/bulan", icon: "🗼" },
      { judul: "Teknisi Panel Surya", deskripsi: "Memasang energi terbarukan.", gaji: "Rp4–8 jt/bulan", icon: "☀️" },
      { judul: "Maintenance Industri", deskripsi: "Menjaga mesin pabrik tetap menyala.", gaji: "Rp4,5–9 jt/bulan", icon: "🏭" },
    ],
    hardSkill: [
      { nama: "Membaca gambar instalasi", detail: "Memahami diagram & simbol listrik.", level: 85 },
      { nama: "Instalasi & pengukuran", detail: "Memakai multimeter, tang ampere, megger.", level: 90 },
      { nama: "Kendali motor & PLC", detail: "Mengontrol mesin otomatis.", level: 70 },
      { nama: "Keselamatan (K3)", detail: "Bekerja aman dengan tegangan tinggi.", level: 95 },
    ],
    softSkill: [
      { nama: "Sangat hati-hati", detail: "Listrik tidak memberi kesempatan kedua.", level: 95 },
      { nama: "Logika & hitungan", detail: "Menghitung beban, arus dan daya.", level: 80 },
      { nama: "Disiplin prosedur", detail: "Selalu mengikuti standar kerja.", level: 85 },
    ],
  },
  {
    id: "tp", nama: "Teknik Pemesinan", singkatan: "TPM", bidang: "Teknologi dan Rekayasa", icon: "⚙️",
    deskripsi: "Mempelajari pembuatan komponen logam menggunakan mesin bubut, frais, gerinda hingga mesin CNC yang dikendalikan komputer.",
    dipelajari: ["Gambar teknik & CAD", "Mesin bubut & frais", "Pemrograman CNC", "Pengukuran presisi", "Pengelasan dasar", "Material teknik"],
    lamaBelajar: "3 tahun (termasuk PKL di industri)",
    kuliah: ["Teknik Mesin", "Teknik Manufaktur", "Teknik Industri"],
    pekerjaan: [
      { judul: "Operator CNC", deskripsi: "Menjalankan mesin CNC di pabrik.", gaji: "Rp4–8 jt/bulan", icon: "🤖" },
      { judul: "Machinist / Tool Maker", deskripsi: "Membuat cetakan & komponen presisi.", gaji: "Rp4–9 jt/bulan", icon: "🔩" },
      { judul: "Drafter CAD", deskripsi: "Menggambar desain komponen di komputer.", gaji: "Rp4–8 jt/bulan", icon: "📐" },
      { judul: "Quality Control", deskripsi: "Memastikan produk sesuai ukuran.", gaji: "Rp4–7 jt/bulan", icon: "✅" },
    ],
    hardSkill: [
      { nama: "Gambar teknik", detail: "Membaca & membuat gambar kerja, AutoCAD/SolidWorks.", level: 85 },
      { nama: "Operasi mesin perkakas", detail: "Bubut, frais, gerinda.", level: 90 },
      { nama: "Pemrograman CNC", detail: "G-code dan M-code.", level: 75 },
      { nama: "Alat ukur presisi", detail: "Jangka sorong, mikrometer.", level: 85 },
    ],
    softSkill: [
      { nama: "Presisi", detail: "Selisih 0,01 mm pun berpengaruh.", level: 95 },
      { nama: "Fokus & konsentrasi", detail: "Mesin berputar cepat, harus waspada.", level: 85 },
      { nama: "Kerja tim di industri", detail: "Mengikuti alur produksi pabrik.", level: 70 },
    ],
  },
  {
    id: "akl", nama: "Akuntansi dan Keuangan Lembaga", singkatan: "AKL", bidang: "Bisnis dan Manajemen", icon: "📊",
    deskripsi: "Belajar mencatat, mengolah dan melaporkan keuangan perusahaan, perbankan, dan lembaga pemerintahan, termasuk perpajakan.",
    dipelajari: ["Akuntansi dasar & jurnal", "Laporan keuangan", "Perpajakan", "Aplikasi akuntansi (MYOB, Accurate)", "Excel untuk keuangan", "Akuntansi perbankan & pemerintahan"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Akuntansi", "Manajemen Keuangan", "Perpajakan"],
    pekerjaan: [
      { judul: "Staf Akuntansi", deskripsi: "Mencatat transaksi dan membuat laporan.", gaji: "Rp3,5–7 jt/bulan", icon: "🧾" },
      { judul: "Teller / Customer Service Bank", deskripsi: "Melayani transaksi nasabah.", gaji: "Rp4–6 jt/bulan", icon: "🏦" },
      { judul: "Kasir & Admin Keuangan", deskripsi: "Mengelola uang masuk-keluar toko/perusahaan.", gaji: "Rp3–5 jt/bulan", icon: "💰" },
      { judul: "Staf Pajak", deskripsi: "Menghitung & melaporkan pajak perusahaan.", gaji: "Rp4–8 jt/bulan", icon: "📑" },
    ],
    hardSkill: [
      { nama: "Pencatatan akuntansi", detail: "Jurnal, buku besar, neraca.", level: 90 },
      { nama: "Microsoft Excel", detail: "Rumus, tabel, grafik keuangan.", level: 90 },
      { nama: "Software akuntansi", detail: "MYOB, Accurate, Zahir.", level: 75 },
      { nama: "Perpajakan", detail: "PPh, PPN, e-Faktur.", level: 70 },
    ],
    softSkill: [
      { nama: "Teliti dengan angka", detail: "Satu angka salah, laporan tidak seimbang.", level: 95 },
      { nama: "Jujur & amanah", detail: "Dipercaya memegang uang perusahaan.", level: 95 },
      { nama: "Rapi & terorganisir", detail: "Menyimpan dokumen dengan baik.", level: 85 },
    ],
  },
  {
    id: "mplb", nama: "Manajemen Perkantoran dan Layanan Bisnis", singkatan: "MPLB", bidang: "Bisnis dan Manajemen", icon: "🗂️",
    deskripsi: "Menyiapkan siswa menjadi tenaga administrasi profesional: mengelola surat, arsip, jadwal, rapat dan pelayanan pelanggan di kantor.",
    dipelajari: ["Administrasi & kearsipan", "Korespondensi (surat-menyurat)", "Microsoft Office", "Public speaking & etika kantor", "Manajemen rapat & agenda", "Layanan pelanggan"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Administrasi Bisnis", "Administrasi Perkantoran", "Manajemen"],
    pekerjaan: [
      { judul: "Staf Administrasi", deskripsi: "Mengurus dokumen dan data kantor.", gaji: "Rp3–6 jt/bulan", icon: "📁" },
      { judul: "Sekretaris", deskripsi: "Mengatur jadwal & kebutuhan pimpinan.", gaji: "Rp4–8 jt/bulan", icon: "📅" },
      { judul: "Resepsionis / Front Office", deskripsi: "Menyambut tamu perusahaan.", gaji: "Rp3–5 jt/bulan", icon: "🙋" },
      { judul: "Customer Service", deskripsi: "Melayani keluhan & pertanyaan pelanggan.", gaji: "Rp3,5–6 jt/bulan", icon: "🎧" },
    ],
    hardSkill: [
      { nama: "Microsoft Office", detail: "Word, Excel, PowerPoint mahir.", level: 90 },
      { nama: "Kearsipan", detail: "Menyimpan & menemukan dokumen cepat.", level: 80 },
      { nama: "Menulis surat resmi", detail: "Bahasa formal yang benar.", level: 80 },
      { nama: "Mengetik cepat", detail: "10 jari dengan akurasi tinggi.", level: 75 },
    ],
    softSkill: [
      { nama: "Komunikasi sopan", detail: "Berbicara dengan banyak orang setiap hari.", level: 90 },
      { nama: "Terorganisir", detail: "Mengatur banyak tugas sekaligus.", level: 90 },
      { nama: "Penampilan rapi", detail: "Menjadi wajah perusahaan.", level: 75 },
    ],
  },
  {
    id: "bdp", nama: "Bisnis Digital dan Pemasaran", singkatan: "BDP", bidang: "Bisnis dan Manajemen", icon: "📈",
    deskripsi: "Belajar cara menjual produk, baik langsung maupun online: digital marketing, marketplace, media sosial hingga membangun usaha sendiri.",
    dipelajari: ["Dasar pemasaran", "Digital marketing & iklan online", "Mengelola marketplace", "Konten media sosial", "Komunikasi bisnis & negosiasi", "Kewirausahaan"],
    lamaBelajar: "3 tahun (termasuk PKL)",
    kuliah: ["Manajemen Pemasaran", "Bisnis Digital", "Kewirausahaan"],
    pekerjaan: [
      { judul: "Digital Marketer", deskripsi: "Mempromosikan produk lewat internet.", gaji: "Rp4–10 jt/bulan", icon: "📣" },
      { judul: "Admin Online Shop", deskripsi: "Mengelola toko di Shopee/Tokopedia.", gaji: "Rp3–5 jt/bulan", icon: "🛒" },
      { judul: "Sales & Marketing", deskripsi: "Mencari dan meyakinkan pelanggan.", gaji: "Rp3,5–7 jt + komisi", icon: "🤝" },
      { judul: "Social Media Specialist", deskripsi: "Mengelola akun media sosial brand.", gaji: "Rp4–8 jt/bulan", icon: "📲" },
      { judul: "Entrepreneur", deskripsi: "Memiliki bisnis sendiri.", gaji: "Tak terbatas", icon: "💼" },
    ],
    hardSkill: [
      { nama: "Strategi pemasaran", detail: "Menentukan target dan cara promosi.", level: 85 },
      { nama: "Iklan digital", detail: "Meta Ads, Google Ads, TikTok Shop.", level: 75 },
      { nama: "Copywriting", detail: "Menulis kata-kata yang membuat orang membeli.", level: 80 },
      { nama: "Analisis penjualan", detail: "Membaca data untuk naikkan omzet.", level: 65 },
    ],
    softSkill: [
      { nama: "Percaya diri", detail: "Berani menawarkan produk ke orang lain.", level: 90 },
      { nama: "Persuasif", detail: "Pandai meyakinkan dan bernegosiasi.", level: 90 },
      { nama: "Tahan banting", detail: "Ditolak pelanggan itu biasa, coba lagi!", level: 80 },
    ],
  },
  {
    id: "kul", nama: "Kuliner", singkatan: "KUL", bidang: "Pariwisata dan Perhotelan", icon: "🍳",
    deskripsi: "Mempelajari seni mengolah makanan dan minuman: masakan Nusantara & internasional, pastry, penyajian hingga mengelola usaha kuliner.",
    dipelajari: ["Pengolahan makanan Nusantara", "Masakan kontinental & Asia", "Pastry & bakery", "Food plating & garnish", "Sanitasi & keamanan pangan", "Usaha kuliner"],
    lamaBelajar: "3 tahun (termasuk PKL di hotel/restoran)",
    kuliah: ["Seni Kuliner", "Tata Boga", "Perhotelan"],
    pekerjaan: [
      { judul: "Cook / Chef", deskripsi: "Memasak di restoran, hotel atau kapal pesiar.", gaji: "Rp3,5–15 jt/bulan", icon: "👨‍🍳" },
      { judul: "Pastry Chef / Baker", deskripsi: "Membuat roti, kue dan dessert.", gaji: "Rp3,5–10 jt/bulan", icon: "🎂" },
      { judul: "Barista", deskripsi: "Meracik kopi di kafe.", gaji: "Rp3–5 jt/bulan", icon: "☕" },
      { judul: "Pengusaha Kuliner", deskripsi: "Membuka katering, kafe atau usaha makanan.", gaji: "Tak terbatas", icon: "🏪" },
    ],
    hardSkill: [
      { nama: "Teknik memasak", detail: "Menumis, memanggang, merebus, menggoreng dengan benar.", level: 90 },
      { nama: "Teknik memotong (knife skill)", detail: "Cepat, rapi dan aman.", level: 80 },
      { nama: "Plating", detail: "Menyajikan makanan dengan cantik.", level: 75 },
      { nama: "Higiene & sanitasi", detail: "Menjaga makanan tetap aman.", level: 85 },
    ],
    softSkill: [
      { nama: "Kreatif rasa", detail: "Berani bereksperimen dengan resep.", level: 85 },
      { nama: "Tahan tekanan", detail: "Dapur sibuk saat jam makan.", level: 85 },
      { nama: "Kerja tim", detail: "Dapur adalah kerja sama banyak orang.", level: 80 },
    ],
  },
  {
    id: "php", nama: "Perhotelan", singkatan: "PH", bidang: "Pariwisata dan Perhotelan", icon: "🏨",
    deskripsi: "Mempelajari pelayanan tamu di hotel, resort dan kapal pesiar: front office, housekeeping, food & beverage service dan bahasa asing.",
    dipelajari: ["Front office & reservasi", "Housekeeping", "Food & beverage service", "Bahasa Inggris pariwisata", "Etika & pelayanan prima", "Event & MICE"],
    lamaBelajar: "3 tahun (termasuk PKL di hotel)",
    kuliah: ["Manajemen Perhotelan", "Pariwisata", "Usaha Perjalanan Wisata"],
    pekerjaan: [
      { judul: "Front Office / Receptionist", deskripsi: "Melayani check-in & check-out tamu.", gaji: "Rp3,5–6 jt/bulan", icon: "🛎️" },
      { judul: "Waiter / Waitress", deskripsi: "Melayani tamu di restoran hotel.", gaji: "Rp3–5 jt + service", icon: "🍽️" },
      { judul: "Crew Kapal Pesiar", deskripsi: "Bekerja keliling dunia.", gaji: "Rp15–30 jt/bulan", icon: "🚢" },
      { judul: "Room Attendant", deskripsi: "Menjaga kamar hotel tetap nyaman.", gaji: "Rp3–5 jt/bulan", icon: "🛏️" },
      { judul: "Tour Guide", deskripsi: "Memandu wisatawan berkeliling.", gaji: "Per tur / Rp3–8 jt", icon: "🗺️" },
    ],
    hardSkill: [
      { nama: "Bahasa Inggris", detail: "Bercakap dengan tamu mancanegara.", level: 90 },
      { nama: "Sistem reservasi", detail: "Software hotel (PMS).", level: 70 },
      { nama: "Table manner & service", detail: "Tata cara melayani makan.", level: 80 },
      { nama: "Standar housekeeping", detail: "Merapikan kamar sesuai standar bintang.", level: 75 },
    ],
    softSkill: [
      { nama: "Ramah & murah senyum", detail: "Membuat tamu merasa di rumah.", level: 95 },
      { nama: "Sabar", detail: "Menghadapi tamu dengan berbagai karakter.", level: 85 },
      { nama: "Penampilan menarik", detail: "Grooming yang rapi.", level: 80 },
    ],
  },
  {
    id: "kep", nama: "Layanan Kesehatan (Asisten Keperawatan)", singkatan: "LK", bidang: "Kesehatan", icon: "🩺",
    deskripsi: "Mempelajari cara merawat dan membantu pasien, lansia dan anak dalam kebutuhan sehari-hari, serta pertolongan pertama.",
    dipelajari: ["Anatomi & fisiologi tubuh", "Kebutuhan dasar manusia", "Pertolongan pertama (P3K)", "Perawatan lansia & bayi", "Komunikasi terapeutik", "Gizi & kesehatan lingkungan"],
    lamaBelajar: "3 tahun (termasuk PKL di klinik/rumah sakit)",
    kuliah: ["Keperawatan", "Kebidanan", "Kesehatan Masyarakat"],
    pekerjaan: [
      { judul: "Asisten Perawat", deskripsi: "Membantu perawat di rumah sakit/klinik.", gaji: "Rp3–5 jt/bulan", icon: "🏥" },
      { judul: "Caregiver (dalam & luar negeri)", deskripsi: "Merawat lansia, termasuk di Jepang/Taiwan.", gaji: "Rp4–20 jt/bulan", icon: "🧓" },
      { judul: "Baby Sitter Profesional", deskripsi: "Merawat bayi dan anak.", gaji: "Rp3–6 jt/bulan", icon: "👶" },
      { judul: "Staf Klinik / Apotek", deskripsi: "Administrasi & pelayanan pasien.", gaji: "Rp3–5 jt/bulan", icon: "💊" },
    ],
    hardSkill: [
      { nama: "Pemeriksaan tanda vital", detail: "Tensi, suhu, nadi, napas.", level: 85 },
      { nama: "P3K", detail: "Menolong luka, pingsan, dan keadaan darurat.", level: 90 },
      { nama: "Perawatan personal", detail: "Membantu mandi, makan, berpindah posisi.", level: 85 },
      { nama: "Pengetahuan biologi", detail: "Organ tubuh dan penyakit umum.", level: 75 },
    ],
    softSkill: [
      { nama: "Empati & peduli", detail: "Merasakan apa yang pasien rasakan.", level: 95 },
      { nama: "Sabar & lembut", detail: "Pasien butuh ketenangan.", level: 90 },
      { nama: "Tidak jijik/takut darah", detail: "Siap menghadapi kondisi medis.", level: 80 },
    ],
  },
  {
    id: "tbs", nama: "Tata Busana", singkatan: "TB", bidang: "Kecantikan dan Tata Busana", icon: "👗",
    deskripsi: "Belajar merancang dan menjahit pakaian: desain fashion, membuat pola, menjahit, menghias kain hingga bisnis butik.",
    dipelajari: ["Menggambar desain busana", "Membuat pola", "Teknik menjahit", "Tekstil & bahan", "Hiasan busana (bordir, payet)", "Bisnis fashion"],
    lamaBelajar: "3 tahun (termasuk PKL di butik/garmen)",
    kuliah: ["Desain Fashion", "Tata Busana", "Desain Tekstil"],
    pekerjaan: [
      { judul: "Fashion Designer", deskripsi: "Merancang koleksi pakaian.", gaji: "Rp4–15 jt/bulan", icon: "✂️" },
      { judul: "Penjahit Profesional / Tailor", deskripsi: "Membuat pakaian sesuai pesanan.", gaji: "Per pesanan", icon: "🧵" },
      { judul: "Pattern Maker", deskripsi: "Membuat pola di industri garmen.", gaji: "Rp4–7 jt/bulan", icon: "📏" },
      { judul: "Pemilik Butik / Brand Fashion", deskripsi: "Menjual produk fashion sendiri.", gaji: "Tak terbatas", icon: "🛍️" },
    ],
    hardSkill: [
      { nama: "Menjahit", detail: "Mesin jahit manual & industri.", level: 90 },
      { nama: "Membuat pola", detail: "Mengukur badan dan menggambar pola.", level: 85 },
      { nama: "Sketsa fashion", detail: "Menggambar desain busana.", level: 75 },
      { nama: "Pengetahuan bahan", detail: "Memilih kain yang tepat.", level: 70 },
    ],
    softSkill: [
      { nama: "Kreatif & mengikuti tren", detail: "Peka terhadap gaya terbaru.", level: 90 },
      { nama: "Telaten", detail: "Pekerjaan detail dan butuh kesabaran.", level: 90 },
      { nama: "Selera estetika", detail: "Memadukan warna dan model.", level: 80 },
    ],
  },
  ...JURUSAN_BARU,
];

export const getJurusan = (id: JurusanId): Jurusan => {
  const j = JURUSAN.find((x) => x.id === id);
  if (!j) throw new Error(`Jurusan ${id} tidak ditemukan`);
  return j;
};

export interface InfoJurusan {
  alatPraktik: string[];
  kegiatanPraktik: string[];
  sertifikasi: string[];
  tempatKerja: string[];
  jenjangKarier: string[];
  persiapan: string[];
  latihan: string[];
}

// Informasi pendukung untuk eksplorasi awal. Ketersediaan alat dan sertifikasi
// dapat berbeda di tiap sekolah, sehingga ditampilkan sebagai contoh.
export const INFO_JURUSAN: Record<JurusanId, InfoJurusan> = {
  ...INFO_BARU as Record<JurusanBaruId, InfoJurusan>,
  tkj: {
    alatPraktik: ["PC dan laptop", "Router dan switch", "Access point", "Tang crimping dan LAN tester", "Kabel UTP dan konektor RJ45", "Fiber cleaver dan splicer", "Server atau mesin virtual"],
    kegiatanPraktik: ["Merakit dan menginstal komputer", "Membuat kabel LAN lalu mengujinya", "Mengonfigurasi router dan Wi-Fi", "Membuat jaringan sekolah atau kantor sederhana"],
    sertifikasi: ["Uji kompetensi keahlian TKJ", "MikroTik MTCNA (opsional)", "Cisco CCNA (opsional)"],
    tempatKerja: ["Penyedia layanan internet", "Kantor dan sekolah", "Perusahaan teknologi", "Pusat data", "Toko dan servis komputer"],
    jenjangKarier: ["Teknisi atau IT Support", "Administrator jaringan/server", "Network Engineer atau spesialis keamanan"],
    persiapan: ["Biasakan memakai komputer", "Latih logika dan membaca petunjuk teknis", "Pelajari bahasa Inggris dasar untuk dokumentasi"],
    latihan: ["Coba Cisco Packet Tracer untuk membuat jaringan virtual", "Kenali nama dan fungsi komponen komputer", "Latih mencari penyebab masalah koneksi secara runtut"],
  },
  rpl: {
    alatPraktik: ["Laptop atau komputer", "Visual Studio Code", "Browser dan developer tools", "Git dan GitHub", "XAMPP atau server lokal", "Figma", "Android Studio"],
    kegiatanPraktik: ["Membuat website responsif", "Merancang dan menghubungkan basis data", "Membangun aplikasi sederhana", "Menguji dan memperbaiki bug aplikasi"],
    sertifikasi: ["Uji kompetensi keahlian RPL", "Sertifikasi pemrograman sesuai skema sekolah", "Sertifikat proyek atau kompetisi pengembangan aplikasi"],
    tempatKerja: ["Perusahaan perangkat lunak", "Startup teknologi", "Agensi digital", "Tim IT perusahaan", "Proyek lepas atau usaha sendiri"],
    jenjangKarier: ["Junior Developer atau QA", "Web/Mobile Developer", "Senior Developer atau Tech Lead"],
    persiapan: ["Mulai dari HTML dan CSS", "Latih berpikir runtut dengan soal sederhana", "Buat satu proyek kecil yang bisa ditunjukkan"],
    latihan: ["Buat halaman profil dengan HTML dan CSS", "Pelajari dasar JavaScript atau Python", "Simpan latihan di GitHub sebagai portofolio"],
  },
  dkv: {
    alatPraktik: ["Komputer desain", "Kamera dan lensa", "Tripod dan lighting", "Tablet gambar", "Printer", "Perangkat lunak desain dan editing", "Alat gambar manual"],
    kegiatanPraktik: ["Membuat poster dan identitas merek", "Foto produk dengan pengaturan cahaya", "Produksi dan editing video pendek", "Menyusun portofolio karya"],
    sertifikasi: ["Uji kompetensi keahlian DKV", "Sertifikasi desain grafis sesuai skema sekolah", "Portofolio karya sebagai bukti kemampuan"],
    tempatKerja: ["Agensi kreatif", "Studio foto dan video", "Perusahaan media", "Tim pemasaran", "Usaha desain atau konten sendiri"],
    jenjangKarier: ["Junior Designer atau Asisten Produksi", "Desainer/Fotografer/Video Editor", "Art Director atau Creative Lead"],
    persiapan: ["Kumpulkan karya yang kamu suka sebagai referensi", "Latih menggambar atau membuat desain sederhana", "Belajar menerima masukan dan melakukan revisi"],
    latihan: ["Buat ulang poster sederhana dengan gaya sendiri", "Latih komposisi foto memakai kamera HP", "Susun 3–5 karya terbaik dalam satu portofolio"],
  },
  tkr: {
    alatPraktik: ["Engine stand atau mobil praktik", "Kunci socket dan kunci momen", "Scanner OBD", "Multimeter", "Dongkrak dan hydraulic lift", "Compression tester", "Alat keselamatan bengkel"],
    kegiatanPraktik: ["Servis berkala dan tune-up", "Membaca kerusakan dengan scanner", "Memeriksa rem dan suspensi", "Membaca diagram kelistrikan mobil"],
    sertifikasi: ["Uji kompetensi keahlian TKR", "Sertifikasi teknisi otomotif sesuai skema sekolah", "Pelatihan keselamatan kerja bengkel"],
    tempatKerja: ["Bengkel resmi atau umum", "Dealer kendaraan", "Pabrik otomotif", "Perusahaan transportasi", "Bengkel milik sendiri"],
    jenjangKarier: ["Asisten mekanik", "Mekanik atau Service Advisor", "Kepala bengkel atau pemilik usaha"],
    persiapan: ["Kenali bagian-bagian dasar mobil", "Latih ketelitian dan kerapian kerja", "Pelajari keselamatan kerja sebelum memakai alat"],
    latihan: ["Pelajari fungsi sistem mesin dan kelistrikan", "Biasakan membaca buku manual kendaraan", "Amati proses servis dan catat urutan pemeriksaannya"],
  },
  tbsm: {
    alatPraktik: ["Sepeda motor praktik", "Tool kit dan kunci momen", "Scanner injeksi motor", "Multimeter", "Feeler gauge", "Alat perawatan CVT", "Perlengkapan keselamatan"],
    kegiatanPraktik: ["Servis berkala sepeda motor", "Memeriksa sistem injeksi", "Merawat rem dan CVT", "Menghitung biaya jasa dan suku cadang"],
    sertifikasi: ["Uji kompetensi keahlian TBSM", "Sertifikasi teknisi sepeda motor sesuai skema sekolah", "Pelatihan K3 bengkel"],
    tempatKerja: ["Bengkel resmi", "Dealer sepeda motor", "Bengkel independen", "Toko suku cadang", "Usaha bengkel sendiri"],
    jenjangKarier: ["Asisten mekanik", "Mekanik atau teknisi injeksi", "Kepala mekanik atau pemilik bengkel"],
    persiapan: ["Kenali bagian dan cara kerja motor", "Latih ketelitian saat memasang komponen", "Pelajari dasar pelayanan pelanggan"],
    latihan: ["Pelajari jadwal servis dari buku manual", "Amati cara pemeriksaan kelistrikan sederhana", "Latih menghitung biaya servis dan suku cadang"],
  },
  tl: {
    alatPraktik: ["Multimeter dan tang ampere", "Megger", "Panel instalasi listrik", "MCB dan komponen pengaman", "PLC trainer", "Motor listrik", "Modul panel surya", "Alat pelindung diri"],
    kegiatanPraktik: ["Memasang instalasi penerangan", "Merakit panel kendali sederhana", "Mengukur arus, tegangan, dan tahanan", "Membaca gambar instalasi listrik"],
    sertifikasi: ["Uji kompetensi keahlian ketenagalistrikan", "Sertifikasi K3 kelistrikan sesuai skema sekolah", "Pelatihan instalasi atau PLC (opsional)"],
    tempatKerja: ["Perusahaan listrik dan kontraktor", "Gedung komersial", "Pabrik", "Perusahaan energi surya", "Usaha instalasi listrik"],
    jenjangKarier: ["Asisten teknisi listrik", "Teknisi instalasi atau maintenance", "Supervisor instalasi atau maintenance"],
    persiapan: ["Kuatkan matematika dasar", "Pelajari simbol dan keselamatan listrik", "Biasakan disiplin mengikuti prosedur"],
    latihan: ["Pelajari hukum Ohm dengan simulasi", "Kenali fungsi MCB dan alat ukur", "Latih membaca diagram tanpa menyentuh instalasi bertegangan"],
  },
  tp: {
    alatPraktik: ["Mesin bubut", "Mesin frais", "Mesin gerinda", "Mesin CNC", "Jangka sorong dan mikrometer", "Dial indicator", "Perangkat lunak CAD", "Alat pelindung diri"],
    kegiatanPraktik: ["Membaca dan membuat gambar kerja", "Membuat komponen dengan mesin bubut/frais", "Menyusun program CNC sederhana", "Mengukur hasil produksi dengan alat presisi"],
    sertifikasi: ["Uji kompetensi keahlian Teknik Pemesinan", "Sertifikasi operator mesin/CNC sesuai skema sekolah", "Pelatihan K3 industri"],
    tempatKerja: ["Pabrik manufaktur", "Industri otomotif", "Workshop permesinan", "Industri cetakan dan komponen", "Usaha jasa machining"],
    jenjangKarier: ["Operator mesin", "Machinist atau programmer CNC", "Supervisor produksi atau quality control"],
    persiapan: ["Kuatkan pengukuran dan matematika dasar", "Latih ketelitian membaca ukuran", "Kenali gambar teknik dan keselamatan mesin"],
    latihan: ["Belajar membaca skala jangka sorong", "Coba menggambar benda sederhana dengan CAD", "Pelajari urutan kerja aman sebelum mengoperasikan mesin"],
  },
  akl: {
    alatPraktik: ["Komputer dan spreadsheet", "Perangkat lunak akuntansi", "Kalkulator", "Contoh bukti transaksi", "Buku jurnal dan buku besar", "Formulir pajak simulasi", "Mesin kasir untuk simulasi"],
    kegiatanPraktik: ["Mencatat transaksi ke jurnal", "Menyusun laporan keuangan sederhana", "Rekonsiliasi kas dan bank", "Simulasi perhitungan dan pelaporan pajak"],
    sertifikasi: ["Uji kompetensi keahlian AKL", "Sertifikasi aplikasi akuntansi sesuai skema sekolah", "Pelatihan perpajakan dasar (opsional)"],
    tempatKerja: ["Kantor akuntan", "Bagian keuangan perusahaan", "Bank dan koperasi", "Instansi pemerintah", "Usaha jasa pembukuan"],
    jenjangKarier: ["Admin keuangan atau kasir", "Staf akuntansi/pajak", "Supervisor keuangan atau akuntan setelah pendidikan lanjutan"],
    persiapan: ["Latih matematika dasar dan spreadsheet", "Biasakan teliti membaca angka", "Pelajari pentingnya kejujuran dan kerahasiaan data"],
    latihan: ["Catat pemasukan dan pengeluaran pribadi", "Belajar rumus SUM dan IF di spreadsheet", "Coba menyusun laporan kas sederhana"],
  },
  mplb: {
    alatPraktik: ["Komputer dan Microsoft Office", "Printer dan scanner", "Map dan lemari arsip", "Telepon kantor", "Proyektor", "Formulir agenda dan notulen", "Perangkat layanan pelanggan"],
    kegiatanPraktik: ["Mengelola surat dan arsip", "Menyusun agenda serta notulen rapat", "Simulasi melayani tamu dan telepon", "Membuat dokumen dan presentasi kantor"],
    sertifikasi: ["Uji kompetensi keahlian MPLB", "Sertifikasi administrasi perkantoran sesuai skema sekolah", "Pelatihan layanan pelanggan (opsional)"],
    tempatKerja: ["Kantor perusahaan", "Sekolah dan instansi pemerintah", "Hotel dan rumah sakit", "Bank", "Usaha jasa administrasi"],
    jenjangKarier: ["Staf administrasi/resepsionis", "Sekretaris atau senior administrator", "Office coordinator atau office manager"],
    persiapan: ["Latih mengetik dan aplikasi perkantoran", "Biasakan berbicara sopan dan jelas", "Belajar mengatur jadwal serta dokumen"],
    latihan: ["Buat surat resmi sederhana", "Latih mengetik 10 jari secara rutin", "Susun agenda kegiatan dan notulen singkat"],
  },
  bdp: {
    alatPraktik: ["Laptop dan smartphone", "Kamera atau kamera HP", "Ring light dan tripod", "Dashboard marketplace", "Aplikasi desain konten", "Sistem kasir/POS", "Spreadsheet penjualan"],
    kegiatanPraktik: ["Membuat katalog dan foto produk", "Mengelola toko online simulasi", "Menyusun konten promosi", "Menghitung harga jual dan membaca data penjualan"],
    sertifikasi: ["Uji kompetensi keahlian BDP", "Sertifikasi pemasaran digital sesuai skema sekolah", "Portofolio kampanye atau toko online"],
    tempatKerja: ["Toko online dan marketplace", "Agensi pemasaran", "Perusahaan ritel", "Tim media sosial", "Usaha sendiri"],
    jenjangKarier: ["Admin toko online atau sales", "Digital marketer/social media specialist", "Marketing supervisor atau pemilik bisnis"],
    persiapan: ["Berani berkomunikasi dan menawarkan ide", "Latih menulis caption yang jelas", "Pelajari cara menghitung modal dan keuntungan"],
    latihan: ["Buat katalog satu produk dengan HP", "Tulis rencana konten selama satu minggu", "Catat dan analisis penjualan sederhana di spreadsheet"],
  },
  kul: {
    alatPraktik: ["Kompor dan oven", "Mixer", "Pisau dan talenan", "Peralatan masak dan baking", "Lemari pendingin", "Termometer makanan", "Peralatan plating", "Apron dan perlengkapan higiene"],
    kegiatanPraktik: ["Mengolah masakan Nusantara dan kontinental", "Membuat roti dan pastry", "Menata penyajian makanan", "Menghitung biaya resep dan menjaga sanitasi dapur"],
    sertifikasi: ["Uji kompetensi keahlian Kuliner", "Sertifikasi pengolahan makanan sesuai skema sekolah", "Pelatihan higiene dan sanitasi pangan"],
    tempatKerja: ["Restoran dan hotel", "Kafe dan bakery", "Katering", "Kapal pesiar", "Usaha kuliner sendiri"],
    jenjangKarier: ["Commis atau kitchen assistant", "Cook/Chef de Partie/Baker", "Sous chef, kepala dapur, atau pemilik usaha"],
    persiapan: ["Biasakan bersih dan rapi saat memasak", "Latih dasar memotong dengan pengawasan", "Pelajari resep dan takaran bahan"],
    latihan: ["Masak satu resep sederhana dan catat hasilnya", "Latih menimbang bahan dengan tepat", "Hitung biaya bahan per porsi"],
  },
  php: {
    alatPraktik: ["Meja resepsionis dan sistem reservasi", "Formulir tamu", "Tempat tidur untuk praktik housekeeping", "Troli housekeeping", "Peralatan makan dan table setting", "Nampan pelayanan", "Perlengkapan grooming"],
    kegiatanPraktik: ["Simulasi check-in dan check-out", "Merapikan kamar sesuai standar", "Melayani tamu restoran", "Praktik percakapan bahasa Inggris dan penanganan keluhan"],
    sertifikasi: ["Uji kompetensi keahlian Perhotelan", "Sertifikasi bidang front office/housekeeping sesuai sekolah", "Pelatihan pelayanan prima atau bahasa Inggris"],
    tempatKerja: ["Hotel dan resor", "Restoran", "Kapal pesiar", "Agen perjalanan", "Tempat wisata dan acara"],
    jenjangKarier: ["Receptionist/room attendant/waiter", "Senior staff atau supervisor", "Department head atau hotel manager"],
    persiapan: ["Latih bahasa Inggris percakapan", "Biasakan rapi dan tepat waktu", "Belajar mendengar kebutuhan orang lain"],
    latihan: ["Praktikkan salam dan percakapan melayani tamu", "Pelajari urutan table setting", "Simulasikan menjawab keluhan dengan tenang"],
  },
  kep: {
    alatPraktik: ["Tempat tidur perawatan", "Boneka manikin", "Tensimeter dan stetoskop", "Termometer dan pulse oximeter", "Kotak P3K", "Kursi roda", "Alat pelindung diri", "Alat bantu latihan mobilisasi"],
    kegiatanPraktik: ["Mengukur tanda vital", "Melatih pertolongan pertama", "Membantu mobilitas dan kebutuhan harian pasien", "Simulasi komunikasi dengan pasien dan keluarga"],
    sertifikasi: ["Uji kompetensi keahlian Layanan Kesehatan", "Pelatihan pertolongan pertama", "Sertifikasi caregiver sesuai skema sekolah/lembaga"],
    tempatKerja: ["Klinik dan rumah sakit", "Puskesmas", "Panti wreda", "Layanan home care", "Pendampingan anak atau lansia"],
    jenjangKarier: ["Asisten perawat atau caregiver", "Caregiver senior/pendamping khusus", "Perawat setelah pendidikan dan izin profesi yang disyaratkan"],
    persiapan: ["Pelajari biologi dasar", "Latih empati dan komunikasi", "Siapkan ketenangan saat menghadapi kondisi darurat"],
    latihan: ["Pelajari cara mencuci tangan yang benar", "Belajar mengenal tanda vital normal", "Ikuti pelatihan P3K dengan instruktur yang kompeten"],
  },
  tbs: {
    alatPraktik: ["Mesin jahit dan mesin obras", "Manekin", "Kertas dan alat pola", "Meteran jahit", "Gunting kain", "Setrika uap", "Kain dan benang", "Alat bordir atau hiasan"],
    kegiatanPraktik: ["Menggambar desain busana", "Mengukur dan membuat pola", "Menjahit pakaian sederhana", "Membuat produk dan menghitung biaya produksi"],
    sertifikasi: ["Uji kompetensi keahlian Tata Busana", "Sertifikasi menjahit/desain busana sesuai skema sekolah", "Portofolio busana atau produk jahitan"],
    tempatKerja: ["Butik dan rumah mode", "Industri garmen", "Studio desain", "Usaha jahit", "Merek fashion sendiri"],
    jenjangKarier: ["Asisten penjahit/desainer", "Tailor, pattern maker, atau fashion designer", "Kepala produksi atau pemilik butik/merek"],
    persiapan: ["Latih ketelitian mengukur", "Kumpulkan referensi desain", "Biasakan menyelesaikan detail dengan rapi"],
    latihan: ["Belajar jahitan dasar dengan kain bekas", "Buat sketsa satu pakaian sederhana", "Latih mengukur badan dan membaca pola"],
  },
};
