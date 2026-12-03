import { Link } from "next-view-transitions";

export default function NotFound() {
  return (
    <main id="konten" className="mx-auto max-w-3xl px-5 py-24 md:px-8">
      <p className="font-mono text-sm text-accent">{"// 404"}</p>
      <h1 className="mt-3 font-display text-4xl font-bold">Halaman tidak ditemukan</h1>
      <Link href="/" className="mt-8 inline-flex min-h-11 items-center font-semibold text-accent hover:underline">
        ← Kembali ke beranda
      </Link>
    </main>
  );
}
