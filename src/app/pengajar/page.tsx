import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import Markdown from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Santri & Pengajar",
  description: "Profil singkat pengurus dan para guru MDTA Al-Barokah Insan Cendikia.",
};

export default function PengajarPage() {
  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Santri &amp; Pengajar</h1>
          <p className="mt-2 text-emerald-100">Profil pengurus dan para guru</p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Markdown content={getPage("pengajar")} />
      </div>
    </>
  );
}
