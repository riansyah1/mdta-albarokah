import type { Metadata } from "next";
import { site } from "@/config/site";
import { getPage } from "@/lib/content";
import Markdown from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description: `Sejarah, visi-misi, struktur organisasi, dan legalitas ${site.namaPendek}.`,
};

export default function TentangPage() {
  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Tentang Kami</h1>
          <p className="mt-2 text-emerald-100">Sejarah, visi-misi, struktur, dan legalitas</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Markdown content={getPage("tentang")} />

        <h2 className="mt-10 text-2xl font-bold text-emerald-800">Struktur Organisasi</h2>
        <ul className="mt-4 divide-y divide-stone-200 rounded-lg border border-stone-200 bg-white">
          {site.struktur.map((s) => (
            <li key={s.jabatan} className="flex items-center justify-between gap-4 px-4 py-3">
              <span className="font-medium text-stone-700">{s.jabatan}</span>
              <span className="text-stone-500">{s.nama}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-2xl font-bold text-emerald-800">Legalitas</h2>
        <p className="mt-2 text-stone-600">
          Dokumen resmi yayasan dapat dilihat langsung. Scan dokumen disimpan di folder{" "}
          <code>public/dokumen</code>.
        </p>
        <ul className="mt-4 space-y-3">
          {site.legalitas.map((l) => (
            <li
              key={l.nama}
              className="flex items-center justify-between gap-3 rounded-lg border border-stone-200 bg-white px-4 py-3"
            >
              <div>
                <div className="font-medium text-stone-800">{l.nama}</div>
                <div className="text-sm text-stone-500">{l.nomor}</div>
              </div>
              {l.file && (
                <a
                  href={l.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
                >
                  Lihat
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
