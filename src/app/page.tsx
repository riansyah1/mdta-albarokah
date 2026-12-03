import Link from "next/link";
import { site } from "@/config/site";
import { getBerita } from "@/lib/content";
import { formatTanggal, waLink } from "@/lib/format";

export default function Home() {
  const beritaTerbaru = getBerita().slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="bg-emerald-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" className="mx-auto mb-6 h-20 w-20" />
          <h1 className="text-3xl font-bold leading-tight sm:text-5xl">{site.namaLengkap}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">{site.tagline}</p>
          <p className="mt-2 text-emerald-200/80">{site.alamat}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/kemitraan/"
              className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Jadi Mitra / Donatur
            </Link>
            <Link
              href="/tentang/"
              className="rounded-full border border-emerald-300 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Kenali Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-6 text-center text-sm sm:grid-cols-3 sm:px-6">
          <div>
            <div className="font-bold text-emerald-700">Berkekuatan Hukum</div>
            <div className="text-stone-500">SK Kemenag terbit tahun 2026</div>
          </div>
          <div>
            <div className="font-bold text-emerald-700">Transparan</div>
            <div className="text-stone-500">Laporan penggunaan dana terbuka</div>
          </div>
          <div>
            <div className="font-bold text-emerald-700">Rekening Resmi</div>
            <div className="text-stone-500">Selalu atas nama yayasan</div>
          </div>
        </div>
      </section>

      {/* Sekilas */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-emerald-800 sm:text-3xl">Sekilas MDTA Al-Barokah</h2>
            <p className="mt-4 leading-relaxed text-stone-600">{site.deskripsi}</p>
            <p className="mt-3 leading-relaxed text-stone-600">
              Berawal dari kegiatan belajar di masjid, kini resmi berbadan hukum dan terus
              menumbuhkan generasi Qur&rsquo;ani di lingkungan sekitar.{" "}
              <em>(Ubah narasi ini di halaman Tentang — file <code>content/tentang.md</code>)</em>
            </p>
            <Link
              href="/tentang/"
              className="mt-6 inline-block rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              Selengkapnya
            </Link>
          </div>
          <div className="rounded-2xl bg-emerald-50 p-8">
            <h3 className="text-lg font-bold text-emerald-800">Program kami mencakup</h3>
            <ul className="mt-4 space-y-3 text-stone-700">
              <li className="flex gap-2"><span className="text-emerald-600">✓</span> Baca tulis Al-Qur&rsquo;an &amp; tahfizh</li>
              <li className="flex gap-2"><span className="text-emerald-600">✓</span> Aqidah, akhlak, dan ibadah praktis</li>
              <li className="flex gap-2"><span className="flex gap-2 text-emerald-600">✓</span> Pendidikan diniyah jenjang awaliyah</li>
            </ul>
            <Link href="/program/" className="mt-6 inline-block font-semibold text-emerald-700 underline underline-offset-2">
              Lihat program lengkap →
            </Link>
          </div>
        </div>
      </section>

      {/* Berita terbaru */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <h2 className="text-2xl font-bold text-emerald-800 sm:text-3xl">Berita &amp; Pengumuman</h2>
            <Link href="/berita/" className="font-semibold text-emerald-700 underline underline-offset-2">
              Lihat semua →
            </Link>
          </div>
          {beritaTerbaru.length === 0 ? (
            <p className="mt-6 text-stone-500">
              Belum ada berita. Tambahkan file <code>.md</code> di folder <code>content/berita</code>.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {beritaTerbaru.map((b) => (
                <Link
                  key={b.slug}
                  href={`/berita/${b.slug}/`}
                  className="overflow-hidden rounded-xl border border-stone-200 bg-white transition hover:shadow-md"
                >
                  {b.cover && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={b.cover} alt={b.title} className="h-44 w-full object-cover" loading="lazy" />
                  )}
                  <div className="p-5">
                    <div className="text-sm font-medium text-emerald-700">{formatTanggal(b.date)}</div>
                    <h3 className="mt-1 text-lg font-bold text-stone-900">{b.title}</h3>
                    {b.excerpt && <p className="mt-2 text-sm text-stone-600">{b.excerpt}</p>}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA kemitraan */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-2xl bg-emerald-800 p-8 text-center text-white sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">Mari Menjadi Bagian dari Kebaikan</h2>
          <p className="mx-auto mt-3 max-w-2xl text-emerald-100">
            Dukung pembangunan dan pengembangan MDTA melalui rekening resmi yayasan, atau hubungi
            kami langsung untuk kemitraan.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={waLink("Assalamu'alaikum, saya ingin menjadi mitra/donatur MDTA Al-Barokah.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-amber-400 px-6 py-3 font-semibold text-emerald-950 hover:bg-amber-300"
            >
              Chat WhatsApp
            </a>
            <Link
              href="/kemitraan/"
              className="rounded-full border border-emerald-300 px-6 py-3 font-semibold text-white hover:bg-emerald-700"
            >
              Info Rekening &amp; RAB
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
