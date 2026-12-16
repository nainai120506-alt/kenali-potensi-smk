import { BIDANG, type BidangId } from "./bidang";
import type { Jurusan, InfoJurusan } from "./jurusan";

// Fixed educational catalogue. Focus, activities and careers are specific to each major.
const SPESIFIKASI = [
  {
    "id": "dpib",
    "nama": "Desain Pemodelan dan Informasi Bangunan",
    "singkatan": "DPIB",
    "bidangId": "teknologi",
    "icon": "📐",
    "fokus": "merancang gambar dan model digital bangunan agar ukuran serta susunannya mudah dipahami",
    "materi": [
      "Gambar teknik",
      "Model bangunan 3D",
      "Pengukuran lahan",
      "Rencana anggaran"
    ],
    "alat": [
      "Komputer CAD",
      "Perangkat BIM",
      "Meteran",
      "Alat ukur lahan",
      "Kertas gambar",
      "Penggaris skala"
    ],
    "praktik": [
      "Menggambar denah rumah",
      "Membuat model bangunan",
      "Mengukur ruang",
      "Menghitung kebutuhan bahan"
    ],
    "karier": [
      {
        "judul": "Drafter bangunan",
        "deskripsi": "Menggambar denah dan detail sesuai arahan perencana"
      },
      {
        "judul": "Asisten pemodelan BIM",
        "deskripsi": "Membantu menyusun model digital bangunan"
      },
      {
        "judul": "Asisten estimator",
        "deskripsi": "Menghitung volume bahan dari gambar"
      }
    ],
    "tempat": [
      "Konsultan perencana",
      "Kontraktor",
      "Studio arsitektur",
      "Pengembang perumahan"
    ],
    "kuliah": [
      "Teknik Sipil",
      "Arsitektur"
    ],
    "teknis": [
      "Gambar denah",
      "Pemodelan digital",
      "Perhitungan volume"
    ],
    "sikap": [
      "Ketelitian ukuran",
      "Berpikir ruang",
      "Komunikasi rancangan"
    ]
  },
  {
    "id": "konstruksi",
    "nama": "Teknik Konstruksi dan Perumahan",
    "singkatan": "TKP",
    "bidangId": "teknologi",
    "icon": "🏗️",
    "fokus": "membangun dan merawat rumah dengan memahami bahan, gambar kerja, serta keselamatan di lokasi proyek",
    "materi": [
      "Konstruksi rumah",
      "Bahan bangunan",
      "Pengukuran",
      "Perawatan gedung"
    ],
    "alat": [
      "Meteran",
      "Waterpass",
      "Cetok",
      "Peralatan cetak beton",
      "Alat ukur lahan",
      "Helm pelindung"
    ],
    "praktik": [
      "Membaca gambar kerja",
      "Membuat pasangan bata latihan",
      "Menghitung volume beton",
      "Memeriksa kualitas bangunan"
    ],
    "karier": [
      {
        "judul": "Asisten pelaksana",
        "deskripsi": "Membantu mencatat kemajuan pekerjaan di proyek"
      },
      {
        "judul": "Teknisi perawatan gedung",
        "deskripsi": "Memeriksa dan merawat bagian bangunan"
      },
      {
        "judul": "Asisten pengawas",
        "deskripsi": "Membantu memeriksa ukuran dan mutu hasil pekerjaan"
      }
    ],
    "tempat": [
      "Kontraktor",
      "Pengembang perumahan",
      "Pengelola gedung",
      "Usaha renovasi"
    ],
    "kuliah": [
      "Teknik Sipil",
      "Manajemen Konstruksi"
    ],
    "teknis": [
      "Membaca gambar kerja",
      "Mengukur bangunan",
      "Menilai bahan"
    ],
    "sikap": [
      "Disiplin keselamatan",
      "Kerja tim proyek",
      "Ketelitian lapangan"
    ]
  },
  {
    "id": "tav",
    "nama": "Teknik Audio Video",
    "singkatan": "TAV",
    "bidangId": "teknologi",
    "icon": "🔊",
    "fokus": "merakit, menguji, dan merawat perangkat suara serta gambar seperti pengeras suara dan televisi",
    "materi": [
      "Rangkaian elektronik",
      "Sistem audio",
      "Sistem video",
      "Perbaikan perangkat"
    ],
    "alat": [
      "Multimeter",
      "Solder",
      "Osiloskop",
      "Speaker latihan",
      "Papan rangkaian",
      "Alat pelindung"
    ],
    "praktik": [
      "Merakit penguat suara",
      "Mengukur tegangan aman",
      "Mencari gangguan audio",
      "Menguji kualitas gambar"
    ],
    "karier": [
      {
        "judul": "Teknisi audio video",
        "deskripsi": "Memeriksa dan memperbaiki perangkat suara dan gambar"
      },
      {
        "judul": "Teknisi tata suara",
        "deskripsi": "Menyiapkan perangkat suara acara"
      },
      {
        "judul": "Asisten perakitan elektronik",
        "deskripsi": "Merakit komponen sesuai petunjuk kerja"
      }
    ],
    "tempat": [
      "Pusat servis elektronik",
      "Penyewaan tata suara",
      "Pabrik elektronik",
      "Usaha servis"
    ],
    "kuliah": [
      "Teknik Elektronika",
      "Teknik Elektro"
    ],
    "teknis": [
      "Membaca rangkaian",
      "Mengukur sinyal",
      "Menyolder komponen"
    ],
    "sikap": [
      "Kesabaran diagnosis",
      "Ketelitian komponen",
      "Komunikasi pelanggan"
    ]
  },
  {
    "id": "tei",
    "nama": "Teknik Elektronika Industri",
    "singkatan": "TEI",
    "bidangId": "teknologi",
    "icon": "🔌",
    "fokus": "mengenal rangkaian elektronik, sensor, dan perangkat pengendali yang digunakan pada mesin pabrik",
    "materi": [
      "Elektronika dasar",
      "Sensor industri",
      "Pengendali terprogram",
      "Perawatan rangkaian"
    ],
    "alat": [
      "Trainer PLC",
      "Sensor",
      "Multimeter",
      "Solder",
      "Komputer simulasi",
      "Papan rangkaian"
    ],
    "praktik": [
      "Merakit rangkaian sensor",
      "Menguji masukan pengendali",
      "Memprogram lampu indikator",
      "Memeriksa rangkaian kontrol"
    ],
    "karier": [
      {
        "judul": "Teknisi elektronika",
        "deskripsi": "Memeriksa rangkaian pengendali mesin"
      },
      {
        "judul": "Asisten teknisi kontrol",
        "deskripsi": "Membantu pengujian sensor industri"
      },
      {
        "judul": "Teknisi perawatan",
        "deskripsi": "Merawat perangkat elektronik produksi"
      }
    ],
    "tempat": [
      "Pabrik manufaktur",
      "Integrator kontrol",
      "Pusat servis",
      "Perusahaan perawatan"
    ],
    "kuliah": [
      "Teknik Elektro",
      "Teknik Elektronika"
    ],
    "teknis": [
      "Membaca diagram",
      "Mengukur sensor",
      "Memprogram pengendali"
    ],
    "sikap": [
      "Analisis gangguan",
      "Disiplin prosedur",
      "Kerja tim teknis"
    ]
  },
  {
    "id": "tptu",
    "nama": "Teknik Pendinginan dan Tata Udara",
    "singkatan": "TPTU",
    "bidangId": "teknologi",
    "icon": "❄️",
    "fokus": "memasang dan merawat pendingin serta pengatur udara dengan memperhatikan keselamatan dan lingkungan",
    "materi": [
      "Siklus pendinginan",
      "Pemasangan AC",
      "Kelistrikan pendingin",
      "Perawatan sistem"
    ],
    "alat": [
      "Manifold gauge",
      "Pompa vakum",
      "Termometer",
      "Multimeter",
      "Unit AC latihan",
      "Alat pelindung"
    ],
    "praktik": [
      "Mengenali aliran refrigeran",
      "Membersihkan unit latihan",
      "Memeriksa suhu",
      "Menguji rangkaian pendingin"
    ],
    "karier": [
      {
        "judul": "Teknisi AC",
        "deskripsi": "Memasang dan merawat pengatur udara"
      },
      {
        "judul": "Teknisi refrigerasi",
        "deskripsi": "Memeriksa sistem ruang pendingin"
      },
      {
        "judul": "Asisten teknisi gedung",
        "deskripsi": "Membantu pemeliharaan tata udara gedung"
      }
    ],
    "tempat": [
      "Jasa servis AC",
      "Pengelola gedung",
      "Industri makanan",
      "Perusahaan refrigerasi"
    ],
    "kuliah": [
      "Teknik Mesin",
      "Teknik Refrigerasi"
    ],
    "teknis": [
      "Membaca siklus",
      "Mengukur suhu",
      "Memeriksa kelistrikan"
    ],
    "sikap": [
      "Peduli lingkungan",
      "Ketelitian pemeriksaan",
      "Layanan pelanggan"
    ]
  },
  {
    "id": "mekatronika",
    "nama": "Teknik Mekatronika",
    "singkatan": "MEKA",
    "bidangId": "teknologi",
    "icon": "🤖",
    "fokus": "menggabungkan mekanik, elektronika, dan pemrograman untuk membuat sistem gerak otomatis",
    "materi": [
      "Mekanika",
      "Elektronika",
      "Robotika",
      "Pemrograman kontrol"
    ],
    "alat": [
      "Trainer robot",
      "Sensor",
      "Motor kecil",
      "Mikrokontroler",
      "Komputer",
      "Alat ukur"
    ],
    "praktik": [
      "Merakit robot sederhana",
      "Menguji sensor jarak",
      "Memprogram gerakan",
      "Mencari gangguan penggerak"
    ],
    "karier": [
      {
        "judul": "Asisten teknisi robot",
        "deskripsi": "Membantu pengujian robot industri"
      },
      {
        "judul": "Teknisi mekatronika",
        "deskripsi": "Merawat sistem mekanik dan elektronik"
      },
      {
        "judul": "Asisten integrator",
        "deskripsi": "Membantu menghubungkan sensor dan penggerak"
      }
    ],
    "tempat": [
      "Pabrik otomotif",
      "Integrator robot",
      "Pabrik manufaktur",
      "Perusahaan otomasi"
    ],
    "kuliah": [
      "Mekatronika",
      "Teknik Elektro"
    ],
    "teknis": [
      "Merakit penggerak",
      "Memprogram robot",
      "Menghubungkan sensor"
    ],
    "sikap": [
      "Berpikir sistem",
      "Ketekunan pengujian",
      "Kolaborasi teknis"
    ]
  },
  {
    "id": "las",
    "nama": "Teknik Pengelasan",
    "singkatan": "LAS",
    "bidangId": "teknologi",
    "icon": "🥽",
    "fokus": "menyambung logam dan memeriksa hasil sambungan dengan prosedur keselamatan yang ketat",
    "materi": [
      "Proses pengelasan",
      "Gambar kerja",
      "Bahan logam",
      "Pemeriksaan sambungan"
    ],
    "alat": [
      "Mesin las",
      "Elektroda",
      "Topeng las",
      "Sarung tangan",
      "Gerinda",
      "Alat ukur"
    ],
    "praktik": [
      "Menyiapkan sambungan",
      "Mengelas benda latihan",
      "Membaca gambar fabrikasi",
      "Memeriksa hasil las"
    ],
    "karier": [
      {
        "judul": "Juru las pemula",
        "deskripsi": "Menyambung logam sesuai prosedur dan kualifikasi"
      },
      {
        "judul": "Asisten fabrikasi",
        "deskripsi": "Menyiapkan potongan logam untuk perakitan"
      },
      {
        "judul": "Asisten pemeriksa las",
        "deskripsi": "Membantu pencatatan dan pemeriksaan visual sambungan"
      }
    ],
    "tempat": [
      "Bengkel fabrikasi",
      "Kontraktor baja",
      "Galangan kapal",
      "Industri manufaktur"
    ],
    "kuliah": [
      "Teknik Mesin",
      "Teknik Material"
    ],
    "teknis": [
      "Mengatur proses las",
      "Membaca gambar fabrikasi",
      "Memeriksa sambungan"
    ],
    "sikap": [
      "Disiplin pelindung",
      "Fokus pengerjaan",
      "Tanggung jawab mutu"
    ]
  },
  {
    "id": "tmi",
    "nama": "Teknik Mekanik Industri",
    "singkatan": "TMI",
    "bidangId": "teknologi",
    "icon": "🏭",
    "fokus": "memasang dan merawat mesin produksi agar bekerja dengan baik serta mengurangi kerusakan",
    "materi": [
      "Mekanika mesin",
      "Perawatan mesin",
      "Hidrolik dan pneumatik",
      "Pengukuran presisi"
    ],
    "alat": [
      "Kunci mekanik",
      "Jangka sorong",
      "Trainer pneumatik",
      "Pompa latihan",
      "Mesin praktik",
      "Alat pelindung"
    ],
    "praktik": [
      "Memeriksa bantalan",
      "Menyetel transmisi",
      "Merakit rangkaian pneumatik",
      "Menyusun jadwal perawatan"
    ],
    "karier": [
      {
        "judul": "Teknisi mekanik",
        "deskripsi": "Merawat bagian mekanik mesin produksi"
      },
      {
        "judul": "Asisten pemeliharaan",
        "deskripsi": "Membantu inspeksi dan pencatatan kerusakan"
      },
      {
        "judul": "Asisten pemasangan mesin",
        "deskripsi": "Membantu perakitan mesin sesuai petunjuk"
      }
    ],
    "tempat": [
      "Pabrik manufaktur",
      "Perusahaan pemeliharaan",
      "Industri pengolahan",
      "Pemasok mesin"
    ],
    "kuliah": [
      "Teknik Mesin",
      "Teknik Industri"
    ],
    "teknis": [
      "Mengukur komponen",
      "Merawat transmisi",
      "Membaca sistem pneumatik"
    ],
    "sikap": [
      "Analisis kerusakan",
      "Kerapian kerja",
      "Disiplin perawatan"
    ]
  },
  {
    "id": "retail",
    "nama": "Bisnis Retail",
    "singkatan": "RETAIL",
    "bidangId": "bisnis",
    "icon": "🛍️",
    "fokus": "mengelola toko, persediaan, dan pelayanan pembeli baik secara langsung maupun melalui saluran digital",
    "materi": [
      "Pelayanan pelanggan",
      "Pengelolaan stok",
      "Penataan produk",
      "Transaksi penjualan"
    ],
    "alat": [
      "Komputer kasir",
      "Pemindai barcode",
      "Rak produk",
      "Label harga",
      "Spreadsheet",
      "Aplikasi persediaan"
    ],
    "praktik": [
      "Menata etalase",
      "Melakukan transaksi latihan",
      "Mencatat stok",
      "Menangani keluhan pembeli"
    ],
    "karier": [
      {
        "judul": "Staf toko",
        "deskripsi": "Melayani pembeli dan menata produk"
      },
      {
        "judul": "Kasir",
        "deskripsi": "Memproses pembayaran dan mencatat transaksi"
      },
      {
        "judul": "Staf persediaan",
        "deskripsi": "Memeriksa barang masuk serta jumlah stok"
      }
    ],
    "tempat": [
      "Toko ritel",
      "Supermarket",
      "Gudang distribusi",
      "Usaha dagang"
    ],
    "kuliah": [
      "Manajemen",
      "Bisnis Digital"
    ],
    "teknis": [
      "Mengelola stok",
      "Menggunakan kasir",
      "Menata produk"
    ],
    "sikap": [
      "Kejujuran transaksi",
      "Komunikasi pembeli",
      "Ketelitian stok"
    ]
  },
  {
    "id": "ulp",
    "nama": "Usaha Layanan Pariwisata",
    "singkatan": "ULP",
    "bidangId": "bisnis",
    "icon": "🧳",
    "fokus": "menyusun perjalanan, memberi informasi destinasi, dan membantu kebutuhan wisatawan",
    "materi": [
      "Rencana perjalanan",
      "Reservasi",
      "Pemanduan wisata",
      "Pelayanan pelanggan"
    ],
    "alat": [
      "Peta destinasi",
      "Komputer reservasi",
      "Brosur wisata",
      "Spreadsheet",
      "Mikrofon",
      "Aplikasi jadwal"
    ],
    "praktik": [
      "Menyusun tur Kota Padang",
      "Menghitung biaya perjalanan",
      "Berlatih memandu wisata",
      "Membuat pemesanan latihan"
    ],
    "karier": [
      {
        "judul": "Staf reservasi",
        "deskripsi": "Membantu pemesanan perjalanan sesuai kebutuhan pelanggan"
      },
      {
        "judul": "Asisten pemandu wisata",
        "deskripsi": "Mendampingi tur dengan arahan pemandu"
      },
      {
        "judul": "Staf biro perjalanan",
        "deskripsi": "Menyiapkan jadwal dan dokumen perjalanan"
      }
    ],
    "tempat": [
      "Biro perjalanan",
      "Operator tur",
      "Pengelola destinasi",
      "Penyelenggara acara"
    ],
    "kuliah": [
      "Pariwisata",
      "Manajemen Perjalanan"
    ],
    "teknis": [
      "Menyusun itinerari",
      "Mengelola reservasi",
      "Menjelaskan destinasi"
    ],
    "sikap": [
      "Keramahan layanan",
      "Komunikasi bahasa",
      "Ketepatan jadwal"
    ]
  },
  {
    "id": "animasi",
    "nama": "Animasi",
    "singkatan": "ANIM",
    "bidangId": "seni",
    "icon": "🧑‍🎨",
    "fokus": "membuat karakter dan gambar bergerak untuk menyampaikan cerita melalui animasi dua atau tiga dimensi",
    "materi": [
      "Desain karakter",
      "Storyboard",
      "Animasi 2D dan 3D",
      "Penyuntingan animasi"
    ],
    "alat": [
      "Komputer animasi",
      "Tablet gambar",
      "Perangkat lunak 2D",
      "Perangkat lunak 3D",
      "Kamera referensi",
      "Headphone"
    ],
    "praktik": [
      "Menggambar karakter",
      "Membuat storyboard",
      "Menganimasikan gerakan",
      "Menyusun film animasi pendek"
    ],
    "karier": [
      {
        "judul": "Animator pemula",
        "deskripsi": "Membuat gerakan karakter sesuai storyboard"
      },
      {
        "judul": "Asisten modeler 3D",
        "deskripsi": "Membentuk model digital untuk animasi"
      },
      {
        "judul": "Asisten storyboard",
        "deskripsi": "Menggambar urutan adegan cerita"
      }
    ],
    "tempat": [
      "Studio animasi",
      "Studio gim",
      "Agensi kreatif",
      "Rumah produksi"
    ],
    "kuliah": [
      "Animasi",
      "Desain Komunikasi Visual"
    ],
    "teknis": [
      "Menggambar karakter",
      "Mengatur gerak",
      "Memodelkan bentuk"
    ],
    "sikap": [
      "Imajinasi cerita",
      "Kesabaran revisi",
      "Kerja tim produksi"
    ]
  },
  {
    "id": "rupa",
    "nama": "Seni Rupa",
    "singkatan": "RUPA",
    "bidangId": "seni",
    "icon": "🖌️",
    "fokus": "mengekspresikan gagasan melalui gambar, lukisan, dan karya tiga dimensi dengan memahami bentuk dan warna",
    "materi": [
      "Gambar bentuk",
      "Lukis",
      "Patung",
      "Pameran karya"
    ],
    "alat": [
      "Pensil gambar",
      "Kuas",
      "Cat",
      "Kanvas",
      "Tanah liat",
      "Alat pemodelan"
    ],
    "praktik": [
      "Menggambar benda",
      "Melukis tema lingkungan",
      "Membentuk patung kecil",
      "Menata pameran kelas"
    ],
    "karier": [
      {
        "judul": "Perupa",
        "deskripsi": "Mengembangkan karya untuk pameran atau pesanan"
      },
      {
        "judul": "Asisten studio seni",
        "deskripsi": "Menyiapkan bahan dan membantu produksi karya"
      },
      {
        "judul": "Asisten penata pameran",
        "deskripsi": "Membantu penempatan serta dokumentasi karya"
      }
    ],
    "tempat": [
      "Studio seni",
      "Galeri",
      "Ruang pameran",
      "Usaha karya seni"
    ],
    "kuliah": [
      "Seni Rupa",
      "Pendidikan Seni"
    ],
    "teknis": [
      "Mengolah bentuk",
      "Memadukan warna",
      "Mengolah bahan"
    ],
    "sikap": [
      "Kepekaan visual",
      "Ekspresi gagasan",
      "Ketekunan berkarya"
    ]
  },
  {
    "id": "interior",
    "nama": "Desain Interior dan Teknik Furnitur",
    "singkatan": "DITF",
    "bidangId": "seni",
    "icon": "🪑",
    "fokus": "merancang ruang dalam dan membuat furnitur dengan memperhatikan fungsi, ukuran, dan kenyamanan",
    "materi": [
      "Desain ruang",
      "Gambar furnitur",
      "Bahan kayu",
      "Konstruksi furnitur"
    ],
    "alat": [
      "Komputer desain",
      "Meteran",
      "Alat gambar",
      "Alat potong latihan",
      "Alat sambung",
      "Alat pelindung"
    ],
    "praktik": [
      "Menggambar tata ruang",
      "Mendesain meja",
      "Membuat sambungan latihan",
      "Memilih bahan furnitur"
    ],
    "karier": [
      {
        "judul": "Asisten desainer interior",
        "deskripsi": "Membuat gambar tata ruang sesuai arahan"
      },
      {
        "judul": "Drafter furnitur",
        "deskripsi": "Menggambar ukuran dan detail perabot"
      },
      {
        "judul": "Asisten produksi furnitur",
        "deskripsi": "Membantu pembuatan serta perakitan perabot"
      }
    ],
    "tempat": [
      "Studio interior",
      "Pabrik furnitur",
      "Bengkel mebel",
      "Kontraktor interior"
    ],
    "kuliah": [
      "Desain Interior",
      "Desain Produk"
    ],
    "teknis": [
      "Membaca ukuran ruang",
      "Menggambar perabot",
      "Merakit sambungan"
    ],
    "sikap": [
      "Kepekaan fungsi",
      "Ketelitian ukuran",
      "Komunikasi desain"
    ]
  },
  {
    "id": "film",
    "nama": "Produksi Film",
    "singkatan": "FILM",
    "bidangId": "seni",
    "icon": "🎬",
    "fokus": "mengembangkan cerita, merekam adegan, dan menyunting gambar serta suara menjadi film",
    "materi": [
      "Penulisan cerita",
      "Sinematografi",
      "Tata suara",
      "Penyuntingan film"
    ],
    "alat": [
      "Kamera",
      "Tripod",
      "Mikrofon",
      "Lampu",
      "Komputer editing",
      "Headphone"
    ],
    "praktik": [
      "Menulis skenario",
      "Merekam adegan",
      "Merekam dialog",
      "Menyunting film pendek"
    ],
    "karier": [
      {
        "judul": "Asisten kamera",
        "deskripsi": "Menyiapkan kamera dan membantu pengambilan gambar"
      },
      {
        "judul": "Editor video pemula",
        "deskripsi": "Menyusun gambar serta suara sesuai cerita"
      },
      {
        "judul": "Asisten produksi",
        "deskripsi": "Membantu jadwal dan kebutuhan kru film"
      }
    ],
    "tempat": [
      "Rumah produksi",
      "Studio video",
      "Agensi kreatif",
      "Tim konten perusahaan"
    ],
    "kuliah": [
      "Film dan Televisi",
      "Komunikasi"
    ],
    "teknis": [
      "Menyusun adegan",
      "Mengatur kamera",
      "Menyunting cerita"
    ],
    "sikap": [
      "Kerja tim kru",
      "Kepekaan cerita",
      "Disiplin jadwal"
    ]
  },
  {
    "id": "batik",
    "nama": "Kriya Kreatif Batik dan Tekstil",
    "singkatan": "BATIK",
    "bidangId": "seni",
    "icon": "🧶",
    "fokus": "merancang motif serta mengolah kain menjadi karya batik dan tekstil dengan teknik pewarnaan",
    "materi": [
      "Desain motif",
      "Batik tulis",
      "Pewarnaan tekstil",
      "Finishing kain"
    ],
    "alat": [
      "Canting",
      "Malam batik",
      "Kain",
      "Kompor batik",
      "Alat pewarnaan",
      "Sarung tangan"
    ],
    "praktik": [
      "Menggambar motif",
      "Mencanting kain",
      "Mewarnai sampel",
      "Menyelesaikan karya tekstil"
    ],
    "karier": [
      {
        "judul": "Perajin batik",
        "deskripsi": "Membuat motif dan batik sesuai desain"
      },
      {
        "judul": "Asisten desainer tekstil",
        "deskripsi": "Mengembangkan pola pada kain"
      },
      {
        "judul": "Staf produksi tekstil kreatif",
        "deskripsi": "Membantu pewarnaan dan penyelesaian produk"
      }
    ],
    "tempat": [
      "Studio batik",
      "Usaha tekstil",
      "Industri kerajinan",
      "Usaha kriya sendiri"
    ],
    "kuliah": [
      "Kriya",
      "Desain Tekstil"
    ],
    "teknis": [
      "Membuat motif",
      "Mencanting",
      "Mengolah warna kain"
    ],
    "sikap": [
      "Kesabaran detail",
      "Kepekaan motif",
      "Peduli limbah"
    ]
  },
  {
    "id": "musik",
    "nama": "Seni Musik",
    "singkatan": "MUSIK",
    "bidangId": "seni",
    "icon": "🎵",
    "fokus": "mengembangkan kemampuan memainkan musik, memahami irama, dan menyajikan pertunjukan",
    "materi": [
      "Teori musik",
      "Instrumen",
      "Ansambel",
      "Rekaman dasar"
    ],
    "alat": [
      "Instrumen musik",
      "Metronom",
      "Partitur",
      "Mikrofon",
      "Komputer audio",
      "Speaker"
    ],
    "praktik": [
      "Berlatih tempo",
      "Memainkan lagu",
      "Menyusun ansambel",
      "Merekam pertunjukan"
    ],
    "karier": [
      {
        "judul": "Pemusik",
        "deskripsi": "Memainkan musik dalam pertunjukan"
      },
      {
        "judul": "Asisten studio rekaman",
        "deskripsi": "Membantu persiapan rekaman musik"
      },
      {
        "judul": "Asisten pelatih musik",
        "deskripsi": "Mendampingi latihan dasar sesuai arahan"
      }
    ],
    "tempat": [
      "Grup musik",
      "Studio rekaman",
      "Penyelenggara pertunjukan",
      "Sanggar musik"
    ],
    "kuliah": [
      "Seni Musik",
      "Pendidikan Musik"
    ],
    "teknis": [
      "Membaca notasi",
      "Menjaga tempo",
      "Memainkan instrumen"
    ],
    "sikap": [
      "Disiplin latihan",
      "Kepekaan bunyi",
      "Kolaborasi ansambel"
    ]
  },
  {
    "id": "tari",
    "nama": "Seni Tari",
    "singkatan": "TARI",
    "bidangId": "seni",
    "icon": "💃",
    "fokus": "mengolah gerak tubuh, irama, dan ekspresi untuk membawakan tari tradisi maupun kreasi",
    "materi": [
      "Teknik gerak",
      "Irama tari",
      "Koreografi",
      "Tata pentas"
    ],
    "alat": [
      "Ruang latihan",
      "Cermin",
      "Musik pengiring",
      "Kostum",
      "Properti tari",
      "Kamera dokumentasi"
    ],
    "praktik": [
      "Berlatih gerak dasar",
      "Menyusun pola lantai",
      "Menari berkelompok",
      "Menyiapkan pementasan"
    ],
    "karier": [
      {
        "judul": "Penari",
        "deskripsi": "Membawakan tari dalam pertunjukan"
      },
      {
        "judul": "Asisten koreografer",
        "deskripsi": "Membantu pencatatan dan latihan gerak"
      },
      {
        "judul": "Asisten pelatih tari",
        "deskripsi": "Mendampingi latihan dasar di sanggar"
      }
    ],
    "tempat": [
      "Sanggar tari",
      "Grup pertunjukan",
      "Penyelenggara acara",
      "Lembaga kebudayaan"
    ],
    "kuliah": [
      "Seni Tari",
      "Pendidikan Seni"
    ],
    "teknis": [
      "Menguasai gerak",
      "Menjaga irama",
      "Menyusun pola lantai"
    ],
    "sikap": [
      "Disiplin latihan",
      "Ekspresi tubuh",
      "Kekompakan kelompok"
    ]
  },
  {
    "id": "karawitan",
    "nama": "Seni Karawitan",
    "singkatan": "KAR",
    "bidangId": "seni",
    "icon": "🥁",
    "fokus": "memainkan dan mengembangkan musik tradisi, termasuk mengenal karakter musik daerah Minangkabau",
    "materi": [
      "Instrumen tradisi",
      "Pola irama",
      "Ansambel tradisi",
      "Pementasan"
    ],
    "alat": [
      "Talempong",
      "Gendang",
      "Saluang",
      "Partitur latihan",
      "Perekam audio",
      "Perangkat tata suara"
    ],
    "praktik": [
      "Mengenali bunyi instrumen",
      "Memainkan pola irama",
      "Berlatih ansambel",
      "Mendokumentasikan musik tradisi"
    ],
    "karier": [
      {
        "judul": "Pemusik tradisi",
        "deskripsi": "Memainkan musik daerah dalam pertunjukan"
      },
      {
        "judul": "Asisten sanggar",
        "deskripsi": "Membantu latihan ansambel tradisi"
      },
      {
        "judul": "Asisten dokumentasi budaya",
        "deskripsi": "Merekam dan mencatat kegiatan musik tradisi"
      }
    ],
    "tempat": [
      "Sanggar karawitan",
      "Lembaga budaya",
      "Grup pertunjukan",
      "Pengelola wisata budaya"
    ],
    "kuliah": [
      "Karawitan",
      "Etnomusikologi"
    ],
    "teknis": [
      "Memainkan instrumen tradisi",
      "Menyusun irama",
      "Mengiringi pertunjukan"
    ],
    "sikap": [
      "Menghargai tradisi",
      "Kepekaan dengar",
      "Kolaborasi ansambel"
    ]
  },
  {
    "id": "teater",
    "nama": "Seni Teater",
    "singkatan": "TEATER",
    "bidangId": "seni",
    "icon": "🎭",
    "fokus": "mempelajari akting, suara, dan tata panggung untuk menyampaikan cerita melalui pementasan",
    "materi": [
      "Akting",
      "Olah vokal",
      "Naskah drama",
      "Tata panggung"
    ],
    "alat": [
      "Naskah",
      "Ruang latihan",
      "Properti pentas",
      "Kostum",
      "Lampu panggung",
      "Perekam video"
    ],
    "praktik": [
      "Membaca dialog",
      "Berlatih ekspresi",
      "Menata adegan",
      "Mementaskan drama pendek"
    ],
    "karier": [
      {
        "judul": "Pemeran",
        "deskripsi": "Membawakan tokoh dalam pementasan"
      },
      {
        "judul": "Asisten panggung",
        "deskripsi": "Membantu properti dan pergantian adegan"
      },
      {
        "judul": "Asisten produksi teater",
        "deskripsi": "Mengatur kebutuhan latihan dan pentas"
      }
    ],
    "tempat": [
      "Kelompok teater",
      "Sanggar seni",
      "Penyelenggara acara",
      "Rumah produksi"
    ],
    "kuliah": [
      "Seni Teater",
      "Seni Pertunjukan"
    ],
    "teknis": [
      "Mengolah vokal",
      "Membangun tokoh",
      "Membaca naskah"
    ],
    "sikap": [
      "Kepercayaan diri",
      "Empati tokoh",
      "Kerja tim panggung"
    ]
  },
  {
    "id": "tv",
    "nama": "Produksi dan Siaran Program Televisi",
    "singkatan": "TV",
    "bidangId": "seni",
    "icon": "📺",
    "fokus": "merencanakan acara, merekam gambar, dan mengatur siaran audiovisual dengan kerja sama kru",
    "materi": [
      "Perencanaan program",
      "Kamera studio",
      "Tata suara",
      "Produksi siaran"
    ],
    "alat": [
      "Kamera studio",
      "Switcher",
      "Mikrofon",
      "Lampu studio",
      "Komputer editing",
      "Monitor siaran"
    ],
    "praktik": [
      "Menulis rundown",
      "Merekam wawancara",
      "Berlatih pergantian kamera",
      "Membuat program sekolah"
    ],
    "karier": [
      {
        "judul": "Asisten produksi siaran",
        "deskripsi": "Menyiapkan rundown dan kebutuhan acara"
      },
      {
        "judul": "Operator kamera pemula",
        "deskripsi": "Merekam gambar sesuai arahan pengarah"
      },
      {
        "judul": "Editor program",
        "deskripsi": "Menyusun rekaman menjadi acara siap tayang"
      }
    ],
    "tempat": [
      "Stasiun televisi",
      "Studio siaran",
      "Tim streaming",
      "Rumah produksi"
    ],
    "kuliah": [
      "Broadcasting",
      "Komunikasi"
    ],
    "teknis": [
      "Menyusun rundown",
      "Mengoperasikan kamera",
      "Mengatur alur siaran"
    ],
    "sikap": [
      "Ketepatan waktu",
      "Komunikasi kru",
      "Kesiapan situasi langsung"
    ]
  },
  {
    "id": "kayu",
    "nama": "Kriya Kreatif Kayu dan Rotan",
    "singkatan": "KAYU",
    "bidangId": "seni",
    "icon": "🪵",
    "fokus": "merancang dan membuat produk kerajinan kayu serta rotan dengan teknik pembentukan dan finishing",
    "materi": [
      "Desain kriya",
      "Pengolahan kayu",
      "Anyaman rotan",
      "Finishing"
    ],
    "alat": [
      "Alat gambar",
      "Gergaji latihan",
      "Pahat",
      "Rotan",
      "Amplas",
      "Alat pelindung"
    ],
    "praktik": [
      "Menggambar produk",
      "Membuat ukiran latihan",
      "Menganyam rotan",
      "Menghaluskan permukaan"
    ],
    "karier": [
      {
        "judul": "Perajin kayu",
        "deskripsi": "Membuat produk kayu sesuai desain"
      },
      {
        "judul": "Perajin rotan",
        "deskripsi": "Menganyam dan merakit kerajinan rotan"
      },
      {
        "judul": "Asisten finishing",
        "deskripsi": "Membantu penyelesaian permukaan produk"
      }
    ],
    "tempat": [
      "Bengkel kriya",
      "Industri kerajinan",
      "Usaha furnitur",
      "Usaha suvenir"
    ],
    "kuliah": [
      "Kriya",
      "Desain Produk"
    ],
    "teknis": [
      "Memahat bentuk",
      "Menganyam rotan",
      "Menyelesaikan permukaan"
    ],
    "sikap": [
      "Kesabaran detail",
      "Kepekaan bahan",
      "Kerapian hasil"
    ]
  },
  {
    "id": "logam",
    "nama": "Kriya Kreatif Logam dan Perhiasan",
    "singkatan": "LOGAM",
    "bidangId": "seni",
    "icon": "💍",
    "fokus": "mengolah logam menjadi kerajinan serta perhiasan dengan memperhatikan bentuk, ukuran, dan detail",
    "materi": [
      "Desain perhiasan",
      "Pembentukan logam",
      "Penyambungan",
      "Finishing"
    ],
    "alat": [
      "Tang perhiasan",
      "Palu kecil",
      "Kikir",
      "Alat ukur",
      "Lembaran logam",
      "Alat pelindung"
    ],
    "praktik": [
      "Menggambar aksesori",
      "Membentuk kawat",
      "Menyambung bagian",
      "Memoles produk"
    ],
    "karier": [
      {
        "judul": "Perajin perhiasan",
        "deskripsi": "Membuat aksesori dan perhiasan sesuai desain"
      },
      {
        "judul": "Asisten kriya logam",
        "deskripsi": "Membantu pembentukan produk dekoratif"
      },
      {
        "judul": "Staf finishing perhiasan",
        "deskripsi": "Menghaluskan dan memeriksa detail produk"
      }
    ],
    "tempat": [
      "Studio perhiasan",
      "Bengkel kriya",
      "Industri aksesori",
      "Usaha suvenir"
    ],
    "kuliah": [
      "Kriya",
      "Desain Produk"
    ],
    "teknis": [
      "Membentuk logam",
      "Merakit aksesori",
      "Memoles detail"
    ],
    "sikap": [
      "Ketelitian kecil",
      "Kepekaan estetika",
      "Disiplin keselamatan"
    ]
  },
  {
    "id": "keramik",
    "nama": "Kriya Kreatif Keramik",
    "singkatan": "KER",
    "bidangId": "seni",
    "icon": "🏺",
    "fokus": "membentuk tanah liat menjadi produk keramik dengan memahami pengeringan, pembakaran, dan dekorasi",
    "materi": [
      "Desain keramik",
      "Pembentukan tanah liat",
      "Glasir",
      "Pembakaran"
    ],
    "alat": [
      "Tanah liat",
      "Meja putar",
      "Alat pembentuk",
      "Cetakan",
      "Glasir",
      "Tungku latihan"
    ],
    "praktik": [
      "Membentuk mangkuk",
      "Membuat cetakan",
      "Mendekorasi permukaan",
      "Mengamati pembakaran"
    ],
    "karier": [
      {
        "judul": "Perajin keramik",
        "deskripsi": "Membentuk produk keramik sesuai desain"
      },
      {
        "judul": "Asisten dekorasi",
        "deskripsi": "Menerapkan motif dan glasir"
      },
      {
        "judul": "Staf produksi keramik",
        "deskripsi": "Membantu pengeringan dan pemeriksaan produk"
      }
    ],
    "tempat": [
      "Studio keramik",
      "Industri kerajinan",
      "Pabrik keramik",
      "Usaha kriya"
    ],
    "kuliah": [
      "Kriya",
      "Desain Produk"
    ],
    "teknis": [
      "Membentuk tanah liat",
      "Mendekorasi permukaan",
      "Mengontrol pengeringan"
    ],
    "sikap": [
      "Kesabaran proses",
      "Kepekaan bentuk",
      "Ketelitian mutu"
    ]
  },
  {
    "id": "nkpi",
    "nama": "Nautika Kapal Penangkap Ikan",
    "singkatan": "NKPI",
    "bidangId": "agribisnis",
    "icon": "🎣",
    "fokus": "mengenal navigasi, operasi penangkapan ikan, dan keselamatan kerja di kapal perikanan",
    "materi": [
      "Navigasi perikanan",
      "Alat tangkap",
      "Penanganan ikan",
      "Keselamatan pelayaran"
    ],
    "alat": [
      "Peta laut",
      "Kompas",
      "Simulator navigasi",
      "Model jaring",
      "Alat komunikasi",
      "Pelampung"
    ],
    "praktik": [
      "Membaca peta laut",
      "Merancang operasi tangkap",
      "Mengidentifikasi alat tangkap",
      "Berlatih prosedur keselamatan"
    ],
    "karier": [
      {
        "judul": "Awak dek kapal ikan",
        "deskripsi": "Membantu operasi dek dan penangkapan sesuai kualifikasi"
      },
      {
        "judul": "Asisten operasi perikanan",
        "deskripsi": "Mencatat hasil tangkapan dan kebutuhan perjalanan"
      },
      {
        "judul": "Petugas penanganan ikan",
        "deskripsi": "Menjaga mutu ikan setelah ditangkap"
      }
    ],
    "tempat": [
      "Perusahaan penangkapan",
      "Pelabuhan perikanan",
      "Koperasi nelayan",
      "Usaha perikanan"
    ],
    "kuliah": [
      "Perikanan",
      "Nautika"
    ],
    "teknis": [
      "Membaca navigasi",
      "Mengoperasikan alat tangkap",
      "Menangani ikan"
    ],
    "sikap": [
      "Disiplin keselamatan laut",
      "Kerja tim dek",
      "Peduli sumber daya"
    ]
  },
  {
    "id": "tekpi",
    "nama": "Teknika Kapal Penangkap Ikan",
    "singkatan": "TKPI",
    "bidangId": "agribisnis",
    "icon": "🛠️",
    "fokus": "merawat mesin penggerak dan peralatan pendukung kapal penangkap ikan",
    "materi": [
      "Mesin kapal ikan",
      "Kelistrikan kapal",
      "Sistem pendingin",
      "Perawatan mesin"
    ],
    "alat": [
      "Mesin latihan",
      "Multimeter",
      "Kunci mekanik",
      "Pompa latihan",
      "Panel listrik",
      "Alat pelindung"
    ],
    "praktik": [
      "Memeriksa mesin diesel",
      "Mencatat bahan bakar",
      "Merawat pompa",
      "Menguji kelistrikan latihan"
    ],
    "karier": [
      {
        "judul": "Awak mesin kapal ikan",
        "deskripsi": "Membantu perawatan mesin sesuai kualifikasi"
      },
      {
        "judul": "Asisten teknisi kapal",
        "deskripsi": "Membantu pemeriksaan sistem kapal"
      },
      {
        "judul": "Teknisi peralatan perikanan",
        "deskripsi": "Merawat mesin pendukung operasi ikan"
      }
    ],
    "tempat": [
      "Perusahaan perikanan",
      "Bengkel kapal",
      "Pelabuhan perikanan",
      "Galangan kapal"
    ],
    "kuliah": [
      "Teknika",
      "Teknik Mesin"
    ],
    "teknis": [
      "Memeriksa diesel",
      "Merawat pompa",
      "Membaca panel"
    ],
    "sikap": [
      "Ketelitian perawatan",
      "Disiplin keselamatan laut",
      "Kerja tim mesin"
    ]
  },
  {
    "id": "nkn",
    "nama": "Nautika Kapal Niaga",
    "singkatan": "NKN",
    "bidangId": "agribisnis",
    "icon": "🚢",
    "fokus": "mengenal navigasi kapal niaga, penanganan muatan, dan prosedur keselamatan pelayaran",
    "materi": [
      "Navigasi niaga",
      "Muatan kapal",
      "Komunikasi maritim",
      "Keselamatan pelayaran"
    ],
    "alat": [
      "Simulator anjungan",
      "Peta laut",
      "Kompas",
      "Radio latihan",
      "Model muatan",
      "Pelampung"
    ],
    "praktik": [
      "Merencanakan lintasan",
      "Membaca informasi cuaca",
      "Menyusun rencana muatan",
      "Berlatih komunikasi kapal"
    ],
    "karier": [
      {
        "judul": "Awak dek kapal niaga",
        "deskripsi": "Membantu pekerjaan dek sesuai sertifikat pelaut"
      },
      {
        "judul": "Asisten operasi pelayaran",
        "deskripsi": "Mencatat jadwal dan dokumen kapal"
      },
      {
        "judul": "Staf operasional pelabuhan",
        "deskripsi": "Membantu pencatatan kegiatan muatan"
      }
    ],
    "tempat": [
      "Perusahaan pelayaran",
      "Pelabuhan",
      "Agen kapal",
      "Perusahaan logistik"
    ],
    "kuliah": [
      "Nautika",
      "Transportasi Laut"
    ],
    "teknis": [
      "Membaca peta laut",
      "Menata muatan",
      "Komunikasi maritim"
    ],
    "sikap": [
      "Disiplin jaga",
      "Kerja tim dek",
      "Ketelitian dokumen"
    ]
  },
  {
    "id": "tekn",
    "nama": "Teknika Kapal Niaga",
    "singkatan": "TKN",
    "bidangId": "agribisnis",
    "icon": "⚓",
    "fokus": "mempelajari mesin utama, mesin bantu, dan perawatan sistem kapal niaga",
    "materi": [
      "Mesin diesel kapal",
      "Mesin bantu",
      "Kelistrikan kapal",
      "Perawatan sistem"
    ],
    "alat": [
      "Simulator mesin",
      "Kunci mekanik",
      "Multimeter",
      "Pompa latihan",
      "Panel kontrol",
      "Alat pelindung"
    ],
    "praktik": [
      "Memeriksa mesin utama",
      "Merawat sistem pelumasan",
      "Menguji mesin bantu",
      "Mencatat jam operasi"
    ],
    "karier": [
      {
        "judul": "Awak mesin kapal niaga",
        "deskripsi": "Membantu operasi mesin sesuai sertifikat pelaut"
      },
      {
        "judul": "Asisten teknisi maritim",
        "deskripsi": "Membantu perawatan sistem penggerak"
      },
      {
        "judul": "Teknisi bengkel kapal",
        "deskripsi": "Memperbaiki komponen mesin kapal"
      }
    ],
    "tempat": [
      "Perusahaan pelayaran",
      "Galangan kapal",
      "Bengkel maritim",
      "Perusahaan perawatan"
    ],
    "kuliah": [
      "Teknika",
      "Teknik Perkapalan"
    ],
    "teknis": [
      "Membaca sistem mesin",
      "Mengukur kondisi mesin",
      "Merawat pelumasan"
    ],
    "sikap": [
      "Disiplin jaga mesin",
      "Ketelitian catatan",
      "Kerja tim maritim"
    ]
  },
  {
    "id": "apat",
    "nama": "Agribisnis Perikanan Air Tawar",
    "singkatan": "APAT",
    "bidangId": "agribisnis",
    "icon": "🐟",
    "fokus": "membudidayakan ikan air tawar dengan menjaga kualitas air, pakan, dan kesehatan ikan",
    "materi": [
      "Pembenihan ikan",
      "Pembesaran ikan",
      "Kualitas air",
      "Usaha budidaya"
    ],
    "alat": [
      "Kolam latihan",
      "Akuarium",
      "Aerator",
      "Alat ukur pH",
      "Jaring",
      "Timbangan pakan"
    ],
    "praktik": [
      "Mengamati benih",
      "Mengukur kualitas air",
      "Menghitung pakan",
      "Mencatat pertumbuhan ikan"
    ],
    "karier": [
      {
        "judul": "Teknisi budidaya",
        "deskripsi": "Mengelola pakan dan kondisi kolam"
      },
      {
        "judul": "Asisten pembenihan",
        "deskripsi": "Membantu pemeliharaan induk serta benih"
      },
      {
        "judul": "Staf usaha perikanan",
        "deskripsi": "Mencatat hasil dan kebutuhan budidaya"
      }
    ],
    "tempat": [
      "Unit pembenihan",
      "Kolam budidaya",
      "Perusahaan pakan",
      "Usaha ikan air tawar"
    ],
    "kuliah": [
      "Budidaya Perairan",
      "Perikanan"
    ],
    "teknis": [
      "Mengukur kualitas air",
      "Mengelola pakan",
      "Memelihara benih"
    ],
    "sikap": [
      "Peduli makhluk hidup",
      "Ketelitian pengamatan",
      "Disiplin harian"
    ]
  },
  {
    "id": "atph",
    "nama": "Agribisnis Tanaman Pangan dan Hortikultura",
    "singkatan": "ATPH",
    "bidangId": "agribisnis",
    "icon": "🥬",
    "fokus": "membudidayakan tanaman pangan, sayur, dan buah dari penanaman hingga penanganan panen",
    "materi": [
      "Persemaian",
      "Pemeliharaan tanaman",
      "Pengendalian hama",
      "Pascapanen"
    ],
    "alat": [
      "Benih",
      "Tray semai",
      "Cangkul",
      "Alat siram",
      "Alat ukur tanah",
      "Sarung tangan"
    ],
    "praktik": [
      "Menyemai sayuran",
      "Menyiapkan media tanam",
      "Mengamati pertumbuhan",
      "Menyortir hasil panen"
    ],
    "karier": [
      {
        "judul": "Staf budidaya",
        "deskripsi": "Merawat tanaman pangan dan hortikultura"
      },
      {
        "judul": "Asisten kebun",
        "deskripsi": "Mencatat pertumbuhan serta kebutuhan tanaman"
      },
      {
        "judul": "Staf pascapanen",
        "deskripsi": "Menyortir dan mengemas hasil pertanian"
      }
    ],
    "tempat": [
      "Kebun hortikultura",
      "Usaha tani",
      "Perusahaan benih",
      "Unit pengemasan"
    ],
    "kuliah": [
      "Agroteknologi",
      "Agribisnis"
    ],
    "teknis": [
      "Menyemai tanaman",
      "Mengelola media",
      "Menilai hasil panen"
    ],
    "sikap": [
      "Ketekunan harian",
      "Peduli lingkungan",
      "Ketelitian pengamatan"
    ]
  },
  {
    "id": "atp",
    "nama": "Agribisnis Tanaman Perkebunan",
    "singkatan": "ATP",
    "bidangId": "agribisnis",
    "icon": "🌴",
    "fokus": "membudidayakan tanaman perkebunan seperti kopi dan kakao serta memahami mutu hasilnya",
    "materi": [
      "Pembibitan perkebunan",
      "Pemeliharaan kebun",
      "Panen",
      "Pengelolaan usaha"
    ],
    "alat": [
      "Bibit tanaman",
      "Cangkul",
      "Gunting pangkas",
      "Alat siram",
      "Timbangan",
      "Alat pelindung"
    ],
    "praktik": [
      "Menyiapkan bibit",
      "Memangkas tanaman latihan",
      "Mencatat pemeliharaan",
      "Mengelompokkan hasil kebun"
    ],
    "karier": [
      {
        "judul": "Staf kebun perkebunan",
        "deskripsi": "Membantu pemeliharaan tanaman kebun"
      },
      {
        "judul": "Asisten pembibitan",
        "deskripsi": "Merawat bibit sebelum penanaman"
      },
      {
        "judul": "Staf mutu hasil kebun",
        "deskripsi": "Menyortir hasil sesuai pedoman mutu"
      }
    ],
    "tempat": [
      "Perkebunan",
      "Unit pembibitan",
      "Koperasi tani",
      "Perusahaan pengolahan"
    ],
    "kuliah": [
      "Agroteknologi",
      "Agribisnis"
    ],
    "teknis": [
      "Merawat bibit kebun",
      "Melakukan pemangkasan",
      "Menyortir hasil"
    ],
    "sikap": [
      "Disiplin lapangan",
      "Ketekunan perawatan",
      "Peduli lingkungan"
    ]
  },
  {
    "id": "alp",
    "nama": "Agribisnis Lanskap dan Pertamanan",
    "singkatan": "ALP",
    "bidangId": "agribisnis",
    "icon": "🌷",
    "fokus": "merancang, menanam, dan merawat taman dengan memperhatikan kebutuhan tanaman serta fungsi ruang",
    "materi": [
      "Rancangan taman",
      "Tanaman hias",
      "Penanaman",
      "Perawatan lanskap"
    ],
    "alat": [
      "Alat gambar",
      "Meteran",
      "Bibit hias",
      "Gunting pangkas",
      "Alat siram",
      "Alat kebun"
    ],
    "praktik": [
      "Menggambar taman kecil",
      "Memilih tanaman",
      "Membuat susunan pot",
      "Menyusun jadwal perawatan"
    ],
    "karier": [
      {
        "judul": "Asisten penata taman",
        "deskripsi": "Membantu rancangan dan penanaman taman"
      },
      {
        "judul": "Teknisi taman",
        "deskripsi": "Merawat tanaman serta kebersihan taman"
      },
      {
        "judul": "Staf nursery",
        "deskripsi": "Memelihara dan menata tanaman hias"
      }
    ],
    "tempat": [
      "Jasa lanskap",
      "Nursery",
      "Pengelola hotel",
      "Pengelola kawasan"
    ],
    "kuliah": [
      "Arsitektur Lanskap",
      "Agroteknologi"
    ],
    "teknis": [
      "Merancang susunan taman",
      "Memilih tanaman",
      "Merawat lanskap"
    ],
    "sikap": [
      "Kepekaan ruang hijau",
      "Ketelitian perawatan",
      "Komunikasi kebutuhan"
    ]
  },
  {
    "id": "benih",
    "nama": "Agribisnis Perbenihan Tanaman",
    "singkatan": "BENIH",
    "bidangId": "agribisnis",
    "icon": "🌾",
    "fokus": "memproduksi, menguji, dan menyimpan benih tanaman agar kualitasnya terjaga",
    "materi": [
      "Produksi benih",
      "Seleksi tanaman",
      "Uji perkecambahan",
      "Penyimpanan benih"
    ],
    "alat": [
      "Tray uji",
      "Benih",
      "Timbangan",
      "Alat ukur kadar air",
      "Wadah simpan",
      "Label sampel"
    ],
    "praktik": [
      "Memilih tanaman induk",
      "Menghitung daya kecambah",
      "Mengeringkan benih",
      "Mencatat label lot benih"
    ],
    "karier": [
      {
        "judul": "Asisten produksi benih",
        "deskripsi": "Membantu pemeliharaan tanaman sumber benih"
      },
      {
        "judul": "Staf pengujian benih",
        "deskripsi": "Mencatat hasil pengujian sesuai prosedur"
      },
      {
        "judul": "Staf pengemasan benih",
        "deskripsi": "Mengemas dan memberi label benih"
      }
    ],
    "tempat": [
      "Perusahaan benih",
      "Unit pembibitan",
      "Laboratorium benih",
      "Koperasi pertanian"
    ],
    "kuliah": [
      "Agroteknologi",
      "Pemuliaan Tanaman"
    ],
    "teknis": [
      "Menguji kecambah",
      "Mengelola penyimpanan",
      "Mencatat lot benih"
    ],
    "sikap": [
      "Ketelitian sampel",
      "Disiplin pencatatan",
      "Tanggung jawab mutu"
    ]
  },
  {
    "id": "aphp",
    "nama": "Agribisnis Pengolahan Hasil Pertanian",
    "singkatan": "APHP",
    "bidangId": "agribisnis",
    "icon": "🍯",
    "fokus": "mengolah hasil pertanian menjadi produk pangan dengan memperhatikan kebersihan, mutu, dan kemasan",
    "materi": [
      "Pengolahan pangan",
      "Keamanan pangan",
      "Pengemasan",
      "Pengendalian mutu"
    ],
    "alat": [
      "Alat pengolah",
      "Timbangan",
      "Termometer",
      "Sealer",
      "Wadah pangan",
      "Alat sanitasi"
    ],
    "praktik": [
      "Membuat olahan buah",
      "Mengukur suhu proses",
      "Mengemas produk",
      "Mencatat mutu hasil"
    ],
    "karier": [
      {
        "judul": "Operator pengolahan pangan",
        "deskripsi": "Mengolah bahan sesuai prosedur produksi"
      },
      {
        "judul": "Asisten kontrol mutu",
        "deskripsi": "Membantu pemeriksaan produk dan pencatatan"
      },
      {
        "judul": "Staf pengemasan",
        "deskripsi": "Mengemas hasil olahan secara higienis"
      }
    ],
    "tempat": [
      "Industri pangan",
      "UMKM olahan",
      "Koperasi pertanian",
      "Unit pengemasan"
    ],
    "kuliah": [
      "Teknologi Pangan",
      "Teknologi Hasil Pertanian"
    ],
    "teknis": [
      "Mengolah bahan pangan",
      "Mengukur suhu",
      "Mengemas produk"
    ],
    "sikap": [
      "Disiplin higiene",
      "Ketelitian mutu",
      "Peduli keamanan pangan"
    ]
  },
  {
    "id": "tki",
    "nama": "Teknik Kimia Industri",
    "singkatan": "TKI",
    "bidangId": "kimia",
    "icon": "⚗️",
    "fokus": "mengenal pengolahan bahan menjadi produk industri melalui pengaturan proses dan keselamatan kerja",
    "materi": [
      "Proses kimia",
      "Operasi pengolahan",
      "Pengukuran proses",
      "Keselamatan bahan"
    ],
    "alat": [
      "Trainer proses",
      "Alat gelas",
      "Timbangan",
      "Termometer",
      "Alat ukur pH",
      "Alat pelindung"
    ],
    "praktik": [
      "Mencampur bahan latihan aman",
      "Mengukur suhu",
      "Mengamati pemisahan",
      "Mencatat alur proses"
    ],
    "karier": [
      {
        "judul": "Operator proses pemula",
        "deskripsi": "Mengoperasikan proses sesuai instruksi dan pengawasan"
      },
      {
        "judul": "Asisten teknisi proses",
        "deskripsi": "Memantau alat dan catatan pengolahan"
      },
      {
        "judul": "Asisten kontrol mutu",
        "deskripsi": "Membantu pengujian sederhana hasil proses"
      }
    ],
    "tempat": [
      "Industri kimia",
      "Industri pangan",
      "Pengolahan air",
      "Pabrik bahan industri"
    ],
    "kuliah": [
      "Teknik Kimia",
      "Teknologi Industri"
    ],
    "teknis": [
      "Membaca alur proses",
      "Mengukur parameter",
      "Menangani bahan"
    ],
    "sikap": [
      "Disiplin keselamatan",
      "Ketelitian proses",
      "Tanggung jawab lingkungan"
    ]
  },
  {
    "id": "otomasi",
    "nama": "Teknik Otomasi Industri",
    "singkatan": "TOI",
    "bidangId": "kimia",
    "icon": "🎛️",
    "fokus": "mengatur sensor, pengendali, dan penggerak agar proses produksi dapat berjalan otomatis",
    "materi": [
      "Kontrol proses",
      "PLC",
      "Sensor",
      "Pneumatik"
    ],
    "alat": [
      "Trainer PLC",
      "Sensor",
      "Panel kontrol",
      "Komputer",
      "Trainer pneumatik",
      "Multimeter"
    ],
    "praktik": [
      "Memprogram urutan mesin",
      "Menguji sensor proses",
      "Menyusun panel latihan",
      "Menganalisis gangguan kontrol"
    ],
    "karier": [
      {
        "judul": "Asisten teknisi otomasi",
        "deskripsi": "Membantu pemrograman dan pengujian kontrol"
      },
      {
        "judul": "Teknisi panel",
        "deskripsi": "Merakit panel sesuai gambar kerja"
      },
      {
        "judul": "Teknisi pemeliharaan kontrol",
        "deskripsi": "Memeriksa pengendali proses produksi"
      }
    ],
    "tempat": [
      "Integrator otomasi",
      "Pabrik pengolahan",
      "Pabrik manufaktur",
      "Pembuat panel"
    ],
    "kuliah": [
      "Teknik Elektro",
      "Teknik Otomasi"
    ],
    "teknis": [
      "Memprogram PLC",
      "Membaca diagram kontrol",
      "Menguji sensor proses"
    ],
    "sikap": [
      "Berpikir urutan",
      "Disiplin keselamatan",
      "Analisis gangguan"
    ]
  },
  {
    "id": "analisis",
    "nama": "Kimia Analisis",
    "singkatan": "KA",
    "bidangId": "kimia",
    "icon": "🔬",
    "fokus": "menguji komposisi dan mutu bahan di laboratorium dengan pengukuran serta pencatatan yang teliti",
    "materi": [
      "Analisis kimia",
      "Persiapan sampel",
      "Pengujian instrumen",
      "Mutu laboratorium"
    ],
    "alat": [
      "Alat gelas",
      "Neraca analitik",
      "pH meter",
      "Pipet",
      "Instrumen latihan",
      "Alat pelindung"
    ],
    "praktik": [
      "Menyiapkan sampel",
      "Melakukan titrasi latihan",
      "Mengukur pH",
      "Menyusun laporan pengujian"
    ],
    "karier": [
      {
        "judul": "Asisten analis laboratorium",
        "deskripsi": "Menyiapkan sampel dan membantu pengujian"
      },
      {
        "judul": "Staf kontrol mutu",
        "deskripsi": "Mencatat mutu bahan dan produk"
      },
      {
        "judul": "Teknisi laboratorium",
        "deskripsi": "Merawat alat serta menyiapkan kebutuhan analisis"
      }
    ],
    "tempat": [
      "Laboratorium uji",
      "Industri pangan",
      "Industri kimia",
      "Laboratorium lingkungan"
    ],
    "kuliah": [
      "Kimia",
      "Kimia Terapan"
    ],
    "teknis": [
      "Menyiapkan sampel",
      "Mengukur konsentrasi",
      "Mencatat hasil analisis"
    ],
    "sikap": [
      "Ketelitian pengukuran",
      "Integritas data",
      "Disiplin laboratorium"
    ]
  },
  {
    "id": "kecantikan",
    "nama": "Tata Kecantikan",
    "singkatan": "KEC",
    "bidangId": "kecantikan",
    "icon": "💇",
    "fokus": "mempelajari perawatan kulit dan rambut serta tata rias dengan menjaga higiene dan kenyamanan pelanggan",
    "materi": [
      "Perawatan rambut",
      "Perawatan kulit",
      "Tata rias",
      "Higiene salon"
    ],
    "alat": [
      "Manekin rambut",
      "Sisir",
      "Alat rias",
      "Cermin",
      "Alat sanitasi",
      "Handuk bersih"
    ],
    "praktik": [
      "Menata rambut manekin",
      "Mengenali kebutuhan kulit",
      "Berlatih rias dasar",
      "Membersihkan alat layanan"
    ],
    "karier": [
      {
        "judul": "Penata rambut pemula",
        "deskripsi": "Memberi layanan rambut sesuai kompetensi"
      },
      {
        "judul": "Asisten perias",
        "deskripsi": "Membantu persiapan dan tata rias"
      },
      {
        "judul": "Staf layanan salon",
        "deskripsi": "Menyiapkan alat serta kenyamanan pelanggan"
      }
    ],
    "tempat": [
      "Salon",
      "Studio rias",
      "Usaha kecantikan",
      "Penyelenggara acara"
    ],
    "kuliah": [
      "Tata Rias",
      "Pendidikan Kecantikan"
    ],
    "teknis": [
      "Menata rambut",
      "Menerapkan rias",
      "Menjaga sanitasi"
    ],
    "sikap": [
      "Empati pelanggan",
      "Kepekaan estetika",
      "Disiplin higiene"
    ]
  }
] as const;
export type JurusanBaruId = typeof SPESIFIKASI[number]["id"];
export const JURUSAN_BARU: Jurusan[] = SPESIFIKASI.map((s) => ({
  id: s.id, nama: s.nama, singkatan: s.singkatan,
  bidang: BIDANG.find((b) => b.id === s.bidangId)!.nama,
  icon: s.icon, deskripsi: `Mempelajari cara ${s.fokus}.`,
  dipelajari: [...s.materi],
  lamaBelajar: s.id === "analisis" ? "Umumnya 4 tahun; konfirmasi kurikulum dan PKL ke sekolah." : "Umumnya 3 tahun termasuk PKL; konfirmasi ke sekolah tujuan.",
  kuliah: [...s.kuliah],
  pekerjaan: s.karier.map((p) => ({ ...p, icon: s.icon, gaji: "Bervariasi menurut peran, kualifikasi, dan perusahaan" })),
  hardSkill: s.teknis.map((nama, i) => ({ nama, level: [90, 85, 80][i] ?? 80, detail: `${s.praktik[i]}. Keterampilan ini dilatih bertahap melalui praktik dengan pembimbing.` })),
  softSkill: s.sikap.map((nama, i) => ({ nama, level: [90, 85, 80][i] ?? 80, detail: `${nama} diperlukan saat ${s.praktik[i]?.toLowerCase()}, agar proses dan hasil kerja dapat dipertanggungjawabkan.` })),
}));
export const INFO_BARU = Object.fromEntries(SPESIFIKASI.map((s) => [s.id, {
  alatPraktik: [...s.alat], kegiatanPraktik: [...s.praktik],
  sertifikasi: [`Uji kompetensi ${s.nama} sesuai skema sekolah`, `Portofolio praktik ${s.singkatan} dan bukti pengalaman PKL`],
  tempatKerja: [...s.tempat],
  jenjangKarier: [s.karier[0]!.judul, `Tenaga berpengalaman di bidang ${s.nama}`, "Koordinator tim atau usaha mandiri sesuai kualifikasi"],
  persiapan: [`Kenali kegiatan ${s.praktik[0]?.toLowerCase()} melalui kunjungan sekolah`, `Pelajari dasar ${s.materi[0]?.toLowerCase()} dari referensi yang tepercaya`, `Latih ${s.sikap[0]?.toLowerCase()} dengan tugas sederhana`],
  latihan: [`Buat catatan pengamatan tentang ${s.materi[0]?.toLowerCase()}`, `Cari contoh hasil ${s.praktik[0]?.toLowerCase()} dan jelaskan fungsinya`, `Coba simulasi ${s.praktik[1]?.toLowerCase()} bersama guru; jangan menggunakan alat berisiko sendiri`],
} satisfies InfoJurusan]));
export const BIDANG_BARU = Object.fromEntries(SPESIFIKASI.map((s) => [s.id, s.bidangId])) as Record<JurusanBaruId, BidangId>;
