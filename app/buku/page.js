import db from "@/lib/db";
import Link from "next/link";
import { Suspense } from "react";
import { BookOpen, Plus } from "lucide-react";
import TableBuku from "@/components/TableBuku";

async function TabelBuku() {
  const [daftarBuku] = await db.query(
    `SELECT buku.id, buku.judul, buku.penulis, buku.tahun, buku.harga, kategori.nama AS nama_kategori
    FROM buku
    LEFT JOIN kategori ON buku.kategori_id = kategori.id
    ORDER BY buku.judul ASC`,
  );

  return <TableBuku daftarBuku={daftarBuku} />;
}

function TabelBukuFallback() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Memuat daftar buku">
      <div className="h-12 animate-pulse bg-slate-50" />
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-16 animate-pulse border-t border-slate-100 bg-white" />
      ))}
    </div>
  );
}

export default function BukuPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Koleksi buku
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Daftar Buku
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Jelajahi dan cari buku di dalam koleksimu.
          </p>
        </div>
        <Link
          href="/buku/tambah"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Tambah Buku
        </Link>
      </div>
      <Suspense fallback={<TabelBukuFallback />}>
        {/* @ts-expect-error Server Component */}
        <TabelBuku />
      </Suspense>
    </div>
  );
}
