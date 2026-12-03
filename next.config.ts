import type { NextConfig } from "next";

// Konfigurasi untuk SITUS STATIS (static export):
// - `output: "export"` => build menghasilkan folder /out berisi HTML murni,
//   bisa di-hosting ke mana saja (Netlify, Vercel, Cloudflare Pages, GitHub Pages,
//   atau hosting statis apa pun). Tidak butuh server Node.
// - `images.unoptimized` => gambar dipakai apa adanya (tidak dioptimasi Next),
//   cocok untuk static hosting yang tidak punya image optimizer.
// - `trailingSlash` => URL selalu berakhiran "/", agar file index.html dibaca
//   oleh semua static host.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
