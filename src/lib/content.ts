import fs from "fs";
import path from "path";
import matter from "gray-matter";

// ============================================================
//  PEMBACA KONTEN MARKDOWN
//  Konten berita, kegiatan, dan laporan dana disimpan sebagai
//  file Markdown di folder `/content`. File ini membacanya
//  saat build (tidak ada database).
// ============================================================

const CONTENT_DIR = path.join(process.cwd(), "content");

export interface Doc {
  slug: string;
  title: string;
  date: string; // ISO: YYYY-MM-DD
  excerpt: string;
  cover?: string; // gambar sampul (untuk berita)
  gambar?: string[]; // daftar gambar (untuk kegiatan)
  content: string; // isi markdown (tanpa frontmatter)
}

function readDir(subdir: string): Doc[] {
  const dir = path.join(CONTENT_DIR, subdir);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(md|mdx)$/.test(f))
    .map((f) => {
      const slug = f.replace(/\.(md|mdx)$/, "");
      const raw = fs.readFileSync(path.join(dir, f), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: (data.title as string) ?? slug,
        date: (data.date as string) ?? "",
        excerpt: (data.excerpt as string) ?? "",
        cover: data.cover as string | undefined,
        gambar: (data.gambar as string[]) ?? [],
        content,
      };
    })
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

/** Semua berita/pengumuman, terbaru dulu. */
export function getBerita(): Doc[] {
  return readDir("berita");
}

/** Semua kegiatan/galeri, terbaru dulu. */
export function getKegiatan(): Doc[] {
  return readDir("kegiatan");
}

/** Semua laporan penggunaan dana, terbaru dulu. */
export function getLaporan(): Doc[] {
  return readDir("laporan");
}

export function getBeritaBySlug(slug: string): Doc | undefined {
  return getBerita().find((d) => d.slug === slug);
}

/** Ambil isi satu file markdown tunggal (mis. tentang.md, program.md). */
export function getPage(nama: string): string {
  const file = path.join(CONTENT_DIR, `${nama}.md`);
  if (!fs.existsSync(file)) return "";
  return fs.readFileSync(file, "utf8");
}
