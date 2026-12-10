import Link from "next/link";
import { Card } from "flowbite-react";
import { ListCheck } from "lucide-react";
import { notFound } from "next/navigation";
import db from "@/lib/db";
import { formatRupiah } from "@/lib/format";
import { Suspense } from "react";

async function DetailBuku({ params }) {
  const { id } = await params;
  const [hasil] = await db.query(
    `SELECT buku.*, kategori.nama AS nama_kategori
        FROM buku
        JOIN kategori ON kategori.id = buku.kategori_id
        WHERE buku.id = ?`,
    [id],
  );

  const buku = hasil[0];
  if (!buku) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
          Detail Buku
        </h1>
        <Card>
          <h2 className="mb-2 text-xl font-semibold tracking-tight text-slate-900">
            {buku.judul}
          </h2>
          <p className="mb-1 text-sm text-slate-600">Penulis: {buku.penulis}</p>
          <p className="mb-1 text-sm text-slate-600">
            Tahun Terbit: {buku.tahun}
          </p>
          <p className="mb-1 text-sm text-slate-600">
            Harga: {formatRupiah(buku.harga)}
          </p>
          <p className="mb-1 text-sm text-slate-600">
            Kategori: {buku.nama_kategori}
          </p>
          <p className="mt-4 text-sm text-slate-700">
            <Link href="/buku" className="text-blue-600 hover:underline">
              <ListCheck className="mr-1 inline h-4 w-4" />
              Kembali ke Daftar Buku
            </Link>
          </p>
        </Card>
    </div>
  );
}

export default function HalamanDetailBuku({ params }) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="h-40 animate-pulse rounded-lg border border-slate-200 bg-white" aria-label="Memuat detail buku" />
        </div>
      }
    >
      <DetailBuku params={params} />
    </Suspense>
  );
}
