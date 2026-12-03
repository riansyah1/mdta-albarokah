import { site } from "@/config/site";

/** Bangun link WhatsApp dengan pesan opsional (default: sapaan umum). */
export function waLink(
  pesan = "Assalamu'alaikum, saya ingin bertanya tentang MDTA Al-Barokah Insan Cendikia."
): string {
  return `https://wa.me/${site.noWhatsApp}?text=${encodeURIComponent(pesan)}`;
}

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/** Format tanggal ISO (YYYY-MM-DD) -> "1 Desember 2026". Aman dari masalah zona waktu. */
export function formatTanggal(iso: string): string {
  if (!iso) return "";
  const [tahun, bulan, hari] = iso.split("-").map(Number);
  if (!tahun || !bulan || !hari) return iso;
  return `${hari} ${BULAN[bulan - 1]} ${tahun}`;
}
