import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getBerita } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statis = [
    "",
    "/tentang/",
    "/program/",
    "/pengajar/",
    "/galeri/",
    "/berita/",
    "/kemitraan/",
    "/kontak/",
  ].map((p) => ({ url: `${site.url}${p}`, lastModified: now }));

  const berita = getBerita().map((b) => ({
    url: `${site.url}/berita/${b.slug}/`,
    lastModified: b.date ? new Date(`${b.date}T00:00:00`) : now,
  }));

  return [...statis, ...berita];
}
