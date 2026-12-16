export const BIDANG = [
  { id: "teknologi", nama: "Teknologi dan Rekayasa", icon: "⚙️", deskripsi: "Merancang bangunan, merawat mesin, dan mengembangkan teknologi komputer." },
  { id: "bisnis", nama: "Bisnis dan Manajemen", icon: "📊", deskripsi: "Mengelola keuangan, layanan kantor, penjualan, dan perjalanan wisata." },
  { id: "seni", nama: "Seni dan Industri Kreatif", icon: "🎨", deskripsi: "Menyampaikan ide melalui desain, film, kriya, musik, dan pertunjukan." },
  { id: "pariwisata", nama: "Pariwisata dan Perhotelan", icon: "🏨", deskripsi: "Mengolah makanan dan menciptakan pengalaman pelayanan yang nyaman." },
  { id: "agribisnis", nama: "Agribisnis dan Perikanan", icon: "🌱", deskripsi: "Membudidayakan tanaman dan ikan, mengolah hasil pertanian, serta mengenal pelayaran." },
  { id: "kimia", nama: "Kimia dan Industri", icon: "🧪", deskripsi: "Mengenal pengolahan bahan, pengujian laboratorium, dan kendali proses industri." },
  { id: "kecantikan", nama: "Kecantikan dan Tata Busana", icon: "🧵", deskripsi: "Mengembangkan keterampilan perawatan kecantikan serta desain dan pembuatan pakaian." },
  { id: "kesehatan", nama: "Kesehatan", icon: "🩺", deskripsi: "Belajar mendampingi orang yang membutuhkan bantuan dan menjaga kesehatan dengan bertanggung jawab." },
] as const;
export type BidangId = typeof BIDANG[number]["id"];
export const SUMBER_SPEKTRUM = "https://smk.kemendikdasmen.go.id/spektrum-keahlian";
