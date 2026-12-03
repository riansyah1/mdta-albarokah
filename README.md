# MDTA Al-Barokah Insan Cendikia — Website

Website statis (Next.js) untuk company profile & portal kemitraan MDTA.
**Fase 1** dari PRD — tanpa WordPress, tanpa database, tanpa server.

---

## Struktur — di mana saya mengisi konten?

| Apa yang diisi | File |
|---|---|
| Identitas, alamat, WA, email, sosmed | `src/config/site.ts` |
| Rekening yayasan | `src/config/site.ts` |
| Legalitas (akta, SK, NPWP) | `src/config/site.ts` + scan di `public/dokumen/` |
| Struktur organisasi | `src/config/site.ts` |
| Sejarah, visi-misi | `content/tentang.md` |
| Program, mapel, jadwal | `content/program.md` |
| Profil guru & pengurus | `content/pengajar.md` |
| Ajakan kemitraan | `content/kemitraan.md` |
| RAB | `content/rab.md` |
| Berita / pengumuman | `content/berita/*.md` |
| Galeri / kegiatan | `content/kegiatan/*.md` |
| Laporan penggunaan dana | `content/laporan/*.md` |
| Foto & scan dokumen | `public/galeri/`, `public/dokumen/` |

Semua file `.md` ditulis dalam **Markdown** (teks biasa dengan tanda `#`, `-`, tabel `| |`).
Tidak perlu paham coding — cukup edit teks.

---

## Menjalankan di komputer sendiri

```bash
npm install     # sekali saja
npm run dev     # buka http://localhost:3000
```

Setiap perubahan file `.md` atau `site.ts` langsung terlihat (auto-refresh).

---

## Membangun versi produksi (siap deploy)

```bash
npm run build
```

Hasilnya ada di folder **`out/`** — berisi HTML murni. Folder ini yang di-upload ke hosting.

---

## Deploy (pilih satu)

### Opsi A — Netlify (paling mudah, gratis)
1. Buat akun di [netlify.com](https://netlify.com).
2. Drag & drop folder `out/` ke Netlify → langsung live + HTTPS otomatis.
   *(atau hubungkan repo GitHub untuk deploy otomatis tiap push)*

### Opsi B — Vercel (gratis)
1. Push project ini ke GitHub.
2. Import repo di [vercel.com](https://vercel.com) → framework "Next.js".
   Build command otomatis terdeteksi → live + HTTPS otomatis.

### Opsi C — Cloudflare Pages (gratis)
1. Push ke GitHub, import di Cloudflare Pages.
2. Build command: `npm run build` · Output dir: `out`.

### Opsi D — Hosting statis mana pun
Upload isi folder `out/` ke hosting (bisa shared hosting biasa via cPanel/File Manager).

---

## Menambah berita / kegiatan / laporan

Cukup **salin file contoh** yang sudah ada di folder `content/`, ganti nama & isinya.
Detail langkahnya sudah tertulis di dalam masing-masing file contoh.

---

## Mengganti logo & favicon

- Ganti `public/logo.svg` dengan logo asli (SVG/PNG — jika PNG, ubah nama di `Header.tsx` & `Footer.tsx`).
- Ganti `src/app/icon.svg` untuk favicon (ikon tab browser).

---

## Kebutuhan teknis

- Node.js ≥ 18 (dipakai hanya saat build/edit; hasil akhir berupa HTML murni).
- Tidak butuh database, tidak butuh server Node, tidak ada yang bisa "di-hack" lewat backend.
