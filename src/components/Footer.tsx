import Link from "next/link";
import { site } from "@/config/site";
import { waLink } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="mt-16 bg-emerald-950 text-emerald-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
        {/* Identitas */}
        <div>
          <div className="mb-3 flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" className="h-9 w-9" />
            <div className="text-lg font-bold leading-tight">{site.namaLengkap}</div>
          </div>
          <p className="text-sm text-emerald-200/80">{site.deskripsi}</p>
          <p className="mt-3 text-sm text-emerald-200/70">{site.alamat}</p>
        </div>

        {/* Legalitas */}
        <div>
          <h3 className="mb-3 font-semibold text-white">Legalitas</h3>
          <ul className="space-y-2 text-sm">
            {site.legalitas.map((l) => (
              <li key={l.nama}>
                {l.file ? (
                  <a
                    href={l.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-emerald-400/60 underline-offset-2 hover:text-white"
                  >
                    {l.nama}
                  </a>
                ) : (
                  <span>{l.nama}</span>
                )}
                <span className="text-emerald-200/60"> — {l.nomor}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontak & rekening */}
        <div>
          <h3 className="mb-3 font-semibold text-white">Kontak &amp; Rekening Resmi</h3>
          <ul className="space-y-2 text-sm">
            <li>
              WhatsApp:{" "}
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-emerald-400/60 underline-offset-2 hover:text-white"
              >
                {site.noWhatsApp.replace(/^62/, "+62 ")}
              </a>
            </li>
            <li>Email: {site.email}</li>
            {site.rekening.map((r) => (
              <li key={r.nomor} className="text-emerald-200/80">
                {r.bank} · {r.nomor}
                <br />
                <span className="text-emerald-200/60">a.n. {r.atasNama}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-900 py-4 text-center text-xs text-emerald-200/60">
        © {new Date().getFullYear()} {site.namaLengkap}. Dibangun dengan niat baik untuk umat.
      </div>
    </footer>
  );
}
