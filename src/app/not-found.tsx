import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center px-4 py-24 text-center">
      <h1 className="text-5xl font-bold text-emerald-800">404</h1>
      <p className="mt-3 text-stone-600">Halaman tidak ditemukan.</p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
