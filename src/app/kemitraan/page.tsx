import type { Metadata } from "next";
import { site } from "@/config/site";
import { getPage, getLaporan } from "@/lib/content";
import { formatTanggal, waLink } from "@/lib/format";
import Markdown from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Kemitraan & Donasi",
  description:
    "Informasi kemitraan, rekening resmi yayasan, RAB, dan laporan penggunaan dana MDTA Al-Barokah Insan Cendikia.",
};

export default function KemitraanPage() {
  const laporan = getLaporan();

  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Kemitraan &amp; Donasi</h1>
          <p className="mt-2 text-emerald-100">Transparansi dana dan cara berpartisipasi</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Markdown content={getPage("kemitraan")} />

        {/* Rekening resmi */}
        <h2 className="mt-10 text-2xl font-bold text-emerald-800">Rekening Resmi Yayasan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {site.rekening.map((r) => (
            <div key={r.nomor} className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
              <div className="text-sm text-stone-500">Bank</div>
              <div className="text-lg font-bold text-stone-900">{r.bank}</div>
              <div className="mt-2 font-mono text-2xl tracking-wider text-emerald-800">{r.nomor}</div>
              <div className="mt-1 text-sm text-stone-600">a.n. {r.atasNama}</div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-stone-500">
          ⚠️ Donasi hanya melalui rekening atas nama yayasan di atas. Kami tidak pernah meminta
          transfer ke rekening pribadi.
        </p>

        {/* RAB */}
        <h2 className="mt-10 text-2xl font-bold text-emerald-800">Rencana Anggaran Biaya (RAB)</h2>
        <Markdown content={getPage("rab")} />

        {/* Laporan dana */}
        <h2 className="mt-10 text-2xl font-bold text-emerald-800">Laporan Penggunaan Dana</h2>
        {laporan.length === 0 ? (
          <p className="mt-2 text-stone-500">
            Belum ada laporan. Tambahkan file <code>.md</code> di folder <code>content/laporan</code>.
          </p>
        ) : (
          <div className="mt-4 space-y-3">
            {laporan.map((l) => (
              <details key={l.slug} className="rounded-xl border border-stone-200 bg-white">
                <summary className="cursor-pointer px-5 py-4 font-semibold text-stone-800">
                  {l.title}{" "}
                  <span className="ml-2 text-sm font-normal text-stone-400">{formatTanggal(l.date)}</span>
                </summary>
                <div className="border-t border-stone-100 px-5 pb-5 pt-4">
                  <Markdown content={l.content} />
                </div>
              </details>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-10 rounded-2xl bg-emerald-800 p-8 text-center text-white">
          <h3 className="text-2xl font-bold">Siap menjadi mitra kebaikan?</h3>
          <p className="mt-2 text-emerald-100">
            Hubungi kami via WhatsApp untuk informasi donasi dan kemitraan.
          </p>
          <a
            href={waLink("Assalamu'alaikum, saya ingin menjadi mitra/donatur MDTA Al-Barokah.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-block rounded-full bg-amber-400 px-6 py-3 font-semibold text-emerald-950 hover:bg-amber-300"
          >
            Chat WhatsApp
          </a>
        </div>
      </div>
    </>
  );
}
