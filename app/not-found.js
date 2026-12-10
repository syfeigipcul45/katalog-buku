import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 text-center">
      <h1 className="text-6xl font-bold text-slate-900">404</h1>
      <p className="text-lg text-slate-700">
        Maaf, halaman yang Anda cari tidak ditemukan.
      </p>
      <Link
        href="/"
        className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
