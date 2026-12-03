import type { Metadata } from "next";
import { getKegiatan } from "@/lib/content";
import { formatTanggal } from "@/lib/format";
import Markdown from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Galeri & Kegiatan",
  description: "Dokumentasi foto dan aktivitas rutin MDTA Al-Barokah Insan Cendikia.",
};

export default function GaleriPage() {
  const kegiatan = getKegiatan();

  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Galeri &amp; Kegiatan</h1>
          <p className="mt-2 text-emerald-100">Dokumentasi aktivitas santri dan madrasah</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        {kegiatan.length === 0 ? (
          <p className="text-stone-500">
            Belum ada dokumentasi kegiatan. Tambahkan file <code>.md</code> di folder{" "}
            <code>content/kegiatan</code>.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            {kegiatan.map((k) => (
              <article key={k.slug} className="overflow-hidden rounded-xl border border-stone-200 bg-white">
                {k.gambar?.[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={k.gambar[0]} alt={k.title} className="h-56 w-full object-cover" loading="lazy" />
                )}
                <div className="p-5">
                  <div className="text-sm font-medium text-emerald-700">{formatTanggal(k.date)}</div>
                  <h2 className="mt-1 text-xl font-bold text-stone-900">{k.title}</h2>
                  {k.excerpt && <p className="mt-2 text-sm text-stone-600">{k.excerpt}</p>}
                  <Markdown content={k.content} />
                  {k.gambar && k.gambar.length > 1 && (
                    <div className="mt-4 grid grid-cols-3 gap-2">
                      {k.gambar.slice(1).map((g) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={g} src={g} alt="" className="h-24 w-full rounded object-cover" loading="lazy" />
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
