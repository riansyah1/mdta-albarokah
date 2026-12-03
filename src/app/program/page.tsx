import type { Metadata } from "next";
import { getPage } from "@/lib/content";
import Markdown from "@/components/Markdown";

export const metadata: Metadata = {
  title: "Program & Kurikulum",
  description: "Jenjang, mata pelajaran diniyah, dan jadwal kegiatan belajar mengajar.",
};

export default function ProgramPage() {
  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Program &amp; Kurikulum</h1>
          <p className="mt-2 text-emerald-100">Jenjang, mata pelajaran diniyah, dan jadwal KBM</p>
        </div>
      </section>
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Markdown content={getPage("program")} />
      </div>
    </>
  );
}
