// ============================================================
//  KONFIGURASI UTAMA WEBSITE  (edit file INI untuk data umum)
// ============================================================
//  Ini satu-satunya file yang perlu kamu edit untuk data terstruktur:
//  identitas, kontak, rekening, legalitas, media sosial, struktur.
//
//  Konten PANJANG (sejarah, visi-misi, program, berita, kegiatan,
//  RAB, laporan dana) ada di folder `/content` sebagai file Markdown.
// ============================================================

export const site = {
  // --- Identitas ---
  namaLengkap: "MDTA Al-Barokah Insan Cendikia",
  namaPendek: "MDTA Al-Barokah",
  tagline: "Mendidik Generasi Qur'ani yang Berakhlak Mulia",
  deskripsi:
    "Madrasah Diniyah Takmiliyah Awaliyah (MDTA) Al-Barokah Insan Cendikia — " +
    "lembaga pendidikan diniyah yang membina santri sejak usia dini " +
    "dengan akhlak mulia dan ilmu agama yang kokoh.",

  // --- Domain / URL produksi (dipakai untuk SEO & sitemap) ---
  url: "https://mdta-albarokah.sch.id", // TODO: ganti dengan domain asli

  // --- Kontak ---
  alamat: "Kp. [Nama Kampung] RT/RW ..., Desa ..., Kec. ..., Kab. ...", // TODO: isi alamat lengkap
  // Nomor WhatsApp format internasional TANPA "+" dan TANPA "0" di depan.
  // Contoh nomor 0812-3456-7890  =>  "6281234567890"
  noWhatsApp: "6281234567890", // TODO: ganti nomor WhatsApp yayasan
  email: "mdta.albarokah@gmail.com", // TODO: ganti email resmi
  // Link "Buka di Google Maps" (dari Google Maps -> Bagikan -> salin link)
  linkMaps: "https://maps.google.com/?q=-6.200000,106.816666", // TODO: ganti koordinat/alamat
  // URL embed peta (Google Maps -> Bagikan -> "Sematkan peta" -> salin src iframe)
  mapsEmbed:
    "https://www.google.com/maps?q=-6.200000,106.816666&output=embed", // TODO: ganti

  // --- Media sosial (kosongkan "" jika belum ada) ---
  sosialMedia: {
    facebook: "", // TODO: contoh "https://facebook.com/mdtaalbarokah"
    instagram: "",
    youtube: "",
  },

  // --- Rekening resmi YAYASAN (WAJIB atas nama yayasan, bukan pribadi) ---
  // Boleh lebih dari satu rekening; cukup tambah baris di bawah.
  rekening: [
    {
      bank: "Bank Syariah Indonesia (BSI)",
      nomor: "0000-0000-0000", // TODO: ganti nomor rekening
      atasNama: "Yayasan Al-Barokah Insan Cendikia", // TODO: pastikan atas nama yayasan
    },
  ],

  // --- Legalitas (scan/foto jelas taruh di folder `public/dokumen/`) ---
  legalitas: [
    {
      nama: "Akta Notaris Yayasan",
      nomor: "No. .. tanggal ..", // TODO: isi nomor akta
      file: "/dokumen/akta.pdf", // TODO: taruh file scan di public/dokumen/
    },
    {
      nama: "SK Kementerian Agama",
      nomor: "No. .. tahun 2026", // TODO: isi nomor SK
      file: "/dokumen/sk-kemenag.pdf",
    },
    {
      nama: "NPWP Yayasan",
      nomor: "00.000.000.0-000.000", // TODO: isi NPWP
      file: "/dokumen/npwp.pdf",
    },
  ],

  // --- Struktur organisasi (muncul di halaman Tentang) ---
  struktur: [
    { jabatan: "Ketua Yayasan", nama: "..." }, // TODO: isi nama
    { jabatan: "Kepala Madrasah", nama: "..." },
    { jabatan: "Sekretaris", nama: "..." },
    { jabatan: "Bendahara", nama: "..." },
  ],
};

export type SiteConfig = typeof site;
