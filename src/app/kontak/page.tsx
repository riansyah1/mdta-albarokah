import type { Metadata } from "next";
import { site } from "@/config/site";
import { waLink } from "@/lib/format";

export const metadata: Metadata = {
  title: "Kontak & Lokasi",
  description: `Alamat, peta, WhatsApp, dan media sosial ${site.namaPendek}.`,
};

export default function KontakPage() {
  const sosmed = Object.entries(site.sosialMedia).filter(([, url]) => url);

  return (
    <>
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h1 className="text-3xl font-bold sm:text-4xl">Kontak &amp; Lokasi</h1>
          <p className="mt-2 text-emerald-100">Kunjungi atau hubungi kami</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-bold text-emerald-800">Alamat</h2>
            <p className="mt-2 text-stone-600">{site.alamat}</p>
            <a
              href={site.linkMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block rounded-full bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              Buka di Google Maps
            </a>
          </div>

          <div className="rounded-xl border border-stone-200 bg-white p-6">
            <h2 className="text-lg font-bold text-emerald-800">Hubungi Kami</h2>
            <ul className="mt-3 space-y-3 text-stone-600">
              <li>
                <span className="font-medium text-stone-700">WhatsApp:</span>{" "}
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 underline underline-offset-2"
                >
                  {site.noWhatsApp.replace(/^62/, "+62 ")}
                </a>
              </li>
              <li>
                <span className="font-medium text-stone-700">Email:</span> {site.email}
              </li>
            </ul>
            {sosmed.length > 0 && (
              <>
                <h3 className="mt-5 font-bold text-emerald-800">Media Sosial</h3>
                <ul className="mt-2 space-y-2">
                  {sosmed.map(([nama, url]) => (
                    <li key={nama}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="capitalize text-emerald-700 underline underline-offset-2"
                      >
                        {nama}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-stone-200">
          <iframe
            src={site.mapsEmbed}
            className="h-[420px] w-full"
            loading="lazy"
            title="Peta lokasi"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </>
  );
}
