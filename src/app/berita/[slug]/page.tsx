import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBerita, getBeritaBySlug } from "@/lib/content";
import { formatTanggal } from "@/lib/format";
import Markdown from "@/components/Markdown";

// Wajib untuk static export: daftar semua slug yang dibangun.
export function generateStaticParams() {
  return getBerita().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const b = getBeritaBySlug(slug);
  return {
    title: b?.title ?? "Berita",
    description: b?.excerpt ?? "Berita dan pengumuman MDTA Al-Barokah Insan Cendikia.",
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const b = getBeritaBySlug(slug);
  if (!b) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link href="/berita/" className="text-sm font-medium text-emerald-700 hover:underline">
        ← Semua berita
      </Link>
      <div className="mt-4 text-sm text-stone-500">{formatTanggal(b.date)}</div>
      <h1 className="mt-2 text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">{b.title}</h1>
      {b.cover && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={b.cover} alt={b.title} className="mt-6 w-full rounded-xl object-cover" />
      )}
      <div className="mt-6">
        <Markdown content={b.content} />
      </div>
    </article>
  );
}
