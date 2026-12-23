-- Isi awal website. Hanya dijalankan sekali di database kosong.

insert into public.settings (id, data) values (1, '{"hero_title":"Saatnya bisnis Anda menanjak.","hero_text":"Tanjakode adalah Software House di Batam & Pekanbaru untuk jasa pembuatan aplikasi dan website, dari company profile dan aplikasi kasir sampai ERP dan sistem custom.","whatsapp":"6285185718243","whatsapp_text":"Halo Tanjakode, saya ingin bertanya tentang ","email":"","location":"Batam & Pekanbaru","instagram":"https://www.instagram.com/tanjakode/","tiktok":"https://www.tiktok.com/@tanjakode","youtube":"https://www.youtube.com/@tanjakode","linkedin":"https://www.linkedin.com/in/tanjakode/","seo_title":"Jasa Pembuatan Aplikasi & Website Batam, Pekanbaru | Tanjakode","seo_description":"Jasa pembuatan aplikasi dan website di Batam & Pekanbaru. Company profile, toko online, aplikasi Android, kasir, ERP, dan sistem custom. Konsultasi lewat WhatsApp.","steps":[{"title":"Cerita","text":"Ceritakan alur kerja dan kendala Anda. Belum tahu butuh sistem apa juga tidak masalah."},{"title":"Rancang","text":"Kami susun ruang lingkup, tampilan, jadwal, dan biaya dalam penawaran tertulis."},{"title":"Bangun","text":"Sistem dikerjakan bertahap. Anda melihat hasilnya dan memberi masukan di setiap tahap."},{"title":"Pakai","text":"Sistem dipasang, tim Anda kami dampingi, lalu dirapikan dari pemakaian nyata."}]}'::jsonb);

insert into public.services (group_name, title, description, sort) values
  ('Website & aplikasi', 'Website Company Profile & Landing Page', 'Tampil profesional dan mudah ditemukan calon pelanggan.', 1),
  ('Website & aplikasi', 'Toko Online & Katalog Produk', 'Tampilkan produk dan terima pesanan kapan saja.', 2),
  ('Website & aplikasi', 'Aplikasi Android Custom', 'Scan QR, stock opname, dan aplikasi lapangan langsung dari HP.', 3),
  ('Sistem perusahaan', 'ERP', 'Satukan pembelian, gudang, produksi, penjualan, dan HR.', 4),
  ('Sistem perusahaan', 'Sistem Internal Perusahaan', 'Inventory, HR, approval, QC, hingga label produksi.', 5),
  ('Sistem perusahaan', 'CRM', 'Pantau pelanggan, follow-up, dan penjualan tim Anda.', 6),
  ('Sistem perusahaan', 'Absensi & Penggajian', 'Kehadiran, lembur, dan slip gaji terhitung otomatis.', 7),
  ('Sistem per bidang usaha', 'Aplikasi Kasir (POS) & Stok', 'Transaksi, stok, dan laporan penjualan dalam satu sistem.', 8),
  ('Sistem per bidang usaha', 'Restoran & Kafe', 'Pesan lewat QR meja, layar dapur, dan stok bahan.', 9),
  ('Sistem per bidang usaha', 'Laundry', 'Kelola order, status cucian, nota, dan antar-jemput.', 10),
  ('Sistem per bidang usaha', 'Bengkel & Servis', 'Antrean, sparepart, riwayat kendaraan, dan pengingat servis.', 11),
  ('Sistem per bidang usaha', 'Booking & Reservasi', 'Jadwal dan pemesanan untuk travel, rental, lapangan, dan salon.', 12),
  ('Sistem per bidang usaha', 'Kos, Kontrakan & Properti', 'Data penyewa, tagihan, dan pengingat jatuh tempo.', 13),
  ('Sistem per bidang usaha', 'Klinik', 'Antrean pasien, jadwal dokter, dan stok obat.', 14),
  ('Sistem per bidang usaha', 'Sekolah, Kursus & Organisasi', 'Kelola data anggota, jadwal, pembayaran, dan kegiatan.', 15),
  ('Sistem custom', 'Sistem Custom', 'Punya kebutuhan lain? Ceritakan, kami bangun sesuai alur bisnis Anda.', 16);

insert into public.projects (title, platform, client_label, need, points, images, sort) values
  ('Sistem Internal Perusahaan', 'Web', 'Salah satu PT manufaktur di Batam', 'Pengajuan, data karyawan, stok, dan data produksi tersebar di banyak bagian.', array['Pengajuan dan approval digital lewat email', 'Manajemen HR dan karyawan', 'Manajemen store dan stok material', 'Stock take / inventory tahunan', 'Quality control produk', 'Label produksi produk']::text[], array['/portofolio/sistem-internal-inventory.webp', '/portofolio/sistem-internal-ecr.webp']::text[], 1),
  ('Aplikasi Stok Gudang', 'Android', 'Salah satu PT manufaktur di Batam', 'Petugas gudang perlu mencatat barang langsung di rak, bukan kembali ke komputer.', array['Barang masuk, keluar, dan pindah lokasi', 'Cek stok cukup dengan scan QR', 'Notifikasi saat ada permintaan barang']::text[], array['/portofolio/stok-gudang-beranda.webp', '/portofolio/stok-gudang-cek-stok.webp']::text[], 2),
  ('Aplikasi Hitung Fisik Stok', 'Android', 'Salah satu PT manufaktur di Batam', 'Stock take tahunan butuh pembagian tugas yang jelas dan pemeriksaan ulang.', array['Untuk stock take / inventory tahunan', 'Tugas hitung terbagi per orang dan lokasi', 'Selisih dengan sistem langsung terlihat', 'Hasil diperiksa dan disetujui auditor']::text[], array['/portofolio/hitung-fisik-tugas.webp', '/portofolio/hitung-fisik-input.webp']::text[], 3),
  ('Pengaduan Fasilitas Gedung', 'Web', 'Salah satu instansi di Batam', 'Laporan kerusakan lewat chat dan telepon sulit dilacak.', array['Lapor kerusakan lengkap dengan foto', 'Status tiket terpantau sampai selesai', 'Rekap dan penilaian untuk pengelola']::text[], array['/portofolio/pengaduan-admin.webp', '/portofolio/pengaduan-pegawai.webp']::text[], 4),
  ('Pencatatan & Prediksi Panen', 'Android', 'Petani dan toke sawit', 'Hasil timbang di lapangan perlu tercatat dan dirangkum supaya hasil berikutnya bisa diperkirakan.', array['Terkoneksi dengan alat IoT di lapangan', 'Riwayat timbang dan ringkasan produksi', 'Grafik panen bulanan dan tahunan', 'Prediksi dari riwayat, curah hujan, dan musim']::text[], array['/portofolio/sawit-analitik.webp', '/portofolio/sawit-prediksi.webp']::text[], 5);

insert into public.clients (name, logo, background, url, sort) values
  ('PT. Amber Karya', '/klien/amber-karya.png', 'light', '', 1),
  ('Sweet Stockroom', '/klien/sweet-stockroom.webp', 'dark', '', 2);

insert into public.faqs (question, answer, sort) values
  ('Saya belum tahu butuh sistem apa. Harus mulai dari mana?', 'Ceritakan saja alur kerja Anda sekarang dan bagian yang paling merepotkan. Dari situ kami bantu pilihkan sistem yang cocok.', 1),
  ('Berapa biayanya?', 'Tergantung fitur dan ruang lingkupnya. Setelah kebutuhannya jelas, Anda menerima penawaran tertulis berisi rincian pekerjaan dan biaya sebelum apa pun dikerjakan.', 2),
  ('Berapa lama pengerjaannya?', 'Tergantung ukuran sistemnya. Jadwal tiap tahap dicantumkan di penawaran, jadi Anda tahu kapan bisa mulai melihat hasilnya.', 3),
  ('Bisakah sistemnya mengikuti cara kerja kami yang sekarang?', 'Bisa. Sistem custom kami bangun dari alur kerja Anda, termasuk istilah, tahapan approval, dan laporan yang biasa dipakai.', 4),
  ('Kenapa portofolionya tidak menyebut nama perusahaan?', 'Data dan nama di balik setiap sistem milik klien kami. Tampilannya asli, tetapi angka, kode, dan nama orang di gambar adalah data contoh.', 5);
