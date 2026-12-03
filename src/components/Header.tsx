"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/config/site";
import { waLink } from "@/lib/format";

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/tentang/", label: "Tentang" },
  { href: "/program/", label: "Program" },
  { href: "/pengajar/", label: "Santri & Pengajar" },
  { href: "/galeri/", label: "Galeri" },
  { href: "/berita/", label: "Berita" },
  { href: "/kemitraan/", label: "Kemitraan" },
  { href: "/kontak/", label: "Kontak" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="Logo" className="h-10 w-10" />
          <div className="leading-tight">
            <div className="font-bold text-emerald-800">{site.namaPendek}</div>
            <div className="hidden text-[11px] text-stone-500 sm:block">{site.tagline}</div>
          </div>
        </Link>

        {/* Navigasi desktop */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-full bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Jadi Mitra
          </a>
        </nav>

        {/* Tombol menu (mobile) */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-stone-700 hover:bg-stone-100 lg:hidden"
          aria-label="Buka menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Navigasi mobile */}
      {open && (
        <nav className="flex flex-col gap-1 border-t border-stone-200 bg-white px-4 py-3 lg:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-emerald-50 hover:text-emerald-700"
            >
              {n.label}
            </Link>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full bg-emerald-700 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Jadi Mitra
          </a>
        </nav>
      )}
    </header>
  );
}
