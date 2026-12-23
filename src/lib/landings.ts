import { LAYANAN } from "./landings-layanan";

export type Landing = {
  slug: string; name: string; title: string; description: string; heading: string; intro: string; wa: string;
  /** Judul layanan di dashboard yang diarahkan ke halaman ini. */
  service?: string;
  /** Judul portofolio yang relevan. */
  work: string[]; pains?: string[];
  offerTitle: string; offers: [string, string][]; prepTitle: string; prep: string[]; faqs: [string, string][];
};

/** Halaman khusus untuk kata yang sering dicari orang di Google. */
const UMUM: Landing[] = [
  {
    slug: "jasa-pembuatan-website", name: "Jasa pembuatan website", work: ["Pengaduan Fasilitas Gedung", "Sistem Internal Perusahaan"], wa: "jasa pembuatan website.",
    title: "Jasa Pembuatan Website Batam & Pekanbaru | Tanjakode",
    description: "Jasa pembuatan website di Batam & Pekanbaru: company profile, landing page, toko online, dan sistem berbasis web. Isi website bisa Anda ubah sendiri.",
    heading: "Jasa pembuatan website di Batam & Pekanbaru",
    intro: "Website yang rapi di HP, cepat dibuka, dan isinya bisa Anda ubah sendiri. Cocok untuk perusahaan, toko, sekolah, sampai sistem kerja internal.",
    offerTitle: "Website yang bisa kami buat",
    offers: [
      ["Company profile", "Memperkenalkan perusahaan, layanan, dan kontak Anda kepada calon pelanggan."],
      ["Landing page", "Satu halaman untuk satu penawaran, dengan tombol langsung ke WhatsApp."],
      ["Toko online dan katalog", "Produk tertata per kategori dan pesanan bisa masuk kapan saja."],
      ["Booking dan reservasi", "Pelanggan memilih jadwal sendiri, Anda melihatnya di satu tempat."],
      ["Sistem berbasis web", "Pengajuan, approval, stok, dan laporan yang dibuka dari browser."],
      ["Dashboard admin", "Mengganti teks, gambar, dan daftar layanan tanpa menyentuh kode."],
    ],
    prepTitle: "Yang perlu disiapkan",
    prep: ["Logo dan foto usaha, kalau sudah ada", "Daftar produk atau layanan", "Contoh website yang Anda suka", "Nama domain yang diinginkan"],
    faqs: [
      ["Berapa biaya pembuatan website?", "Tergantung jumlah halaman dan fiturnya. Setelah kebutuhannya jelas, Anda menerima penawaran tertulis sebelum pekerjaan dimulai."],
      ["Apakah saya bisa mengubah isinya sendiri?", "Bisa. Kami bisa menyertakan dashboard admin untuk mengganti teks, gambar, dan daftar produk atau layanan."],
      ["Apakah melayani di luar Batam dan Pekanbaru?", "Bisa dibicarakan. Sebagian besar pekerjaan website dapat dilakukan jarak jauh lewat WhatsApp dan panggilan video."],
    ],
  },
  {
    slug: "jasa-pembuatan-aplikasi", name: "Jasa pembuatan aplikasi", work: ["Aplikasi Stok Gudang", "Aplikasi Hitung Fisik Stok", "Pencatatan & Prediksi Panen"], wa: "jasa pembuatan aplikasi.",
    title: "Jasa Pembuatan Aplikasi Batam & Pekanbaru | Tanjakode",
    description: "Jasa pembuatan aplikasi di Batam & Pekanbaru: aplikasi Android, kasir (POS), stok gudang, absensi, CRM, dan ERP yang mengikuti alur kerja usaha Anda.",
    heading: "Jasa pembuatan aplikasi di Batam & Pekanbaru",
    intro: "Aplikasi yang mengikuti cara kerja tim Anda, dari kasir di toko sampai scan QR di gudang. Kami mulai dari alur kerja Anda, bukan dari daftar fitur.",
    offerTitle: "Aplikasi yang bisa kami buat",
    offers: [
      ["Aplikasi Android custom", "Scan QR, stock opname, dan pencatatan lapangan langsung dari HP."],
      ["Aplikasi kasir (POS)", "Transaksi, stok, dan laporan penjualan dalam satu sistem."],
      ["Aplikasi stok dan gudang", "Barang masuk, keluar, dan pindah lokasi tercatat di tempatnya."],
      ["Absensi dan penggajian", "Kehadiran, lembur, dan slip gaji terhitung otomatis."],
      ["CRM", "Data pelanggan, follow-up, dan penjualan tim di satu tempat."],
      ["ERP dan sistem internal", "Pembelian, produksi, HR, dan approval saling terhubung."],
    ],
    prepTitle: "Yang perlu disiapkan",
    prep: ["Gambaran alur kerja sekarang", "Contoh form atau file Excel yang dipakai", "Siapa saja yang akan memakai aplikasinya", "Laporan yang Anda butuhkan"],
    faqs: [
      ["Berapa biaya pembuatan aplikasi?", "Tergantung fitur dan jumlah penggunanya. Anda menerima penawaran tertulis berisi rincian pekerjaan dan biaya sebelum apa pun dikerjakan."],
      ["Bisa mulai dari yang kecil dulu?", "Bisa. Mulai dari bagian yang paling merepotkan, lalu tambahkan fitur lain setelah dipakai."],
      ["Apakah aplikasinya bisa terhubung dengan sistem yang sudah ada?", "Sering kali bisa, tergantung sistemnya. Kami periksa dulu sebelum memberi penawaran."],
    ],
  },
];

export const LANDINGS: Landing[] = [...UMUM, ...LAYANAN];
/** Yang ditampilkan sebagai tombol di beranda dan footer. */
export const MAIN_LANDINGS = [...UMUM, LAYANAN[0]];
export const landingFor = (service: string) => LANDINGS.find((l) => l.service === service);
