import type { Metadata } from "next";
import Link from "next/link";
import { getBerita } from "@/lib/content";
import { formatTanggal } from "@/lib/format";

export const metadata: Metadata = {
  title: "Berita & Pengumuman",
  description: "Berita, kabar, dan pengumuman terbaru dari MDTA Al-Barokah Insan Cendikia.",
};

export default function BeritaPage() {
  const berita = getBerita();

  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Berita &amp; Pengumuman</h1>
          <p className="mt-2 text-emerald-100">Kabar dan pengumuman terbaru dari madrasah</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {berita.length === 0 ? (
          <p className="text-stone-500">
            Belum ada berita. Tambahkan file <code>.md</code> di folder <code>content/berita</code>.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {berita.map((b) => (
              <Link
                key={b.slug}
                href={`/berita/${b.slug}/`}
                className="overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:shadow-md"
              >
                {b.cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.cover} alt={b.title} className="h-44 w-full object-cover" loading="lazy" />
                )}
                <div className="p-5">
                  <div className="text-sm font-medium text-emerald-700">{formatTanggal(b.date)}</div>
                  <h2 className="mt-1 text-lg font-bold text-stone-900">{b.title}</h2>
                  {b.excerpt && <p className="mt-2 text-sm text-stone-600">{b.excerpt}</p>}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
