import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormBuku from "@/components/FormBuku";
import db from "@/lib/db";

async function FormUbahBuku({ params }) {
  const { id } = await params;
  const [hasil] = await db.query("SELECT * FROM buku WHERE id = ?", [id]);
  const buku = hasil[0];
  if (!buku) notFound();
  const [daftarKategori] = await db.query(
    "SELECT id, nama FROM kategori ORDER BY nama",
  );

  return <FormBuku daftarKategori={daftarKategori} buku={buku} />;
}

export default function HalamanUbahBuku({ params }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
        Ubah Buku
      </h1>
      <Suspense
        fallback={
          <div
            className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            aria-label="Memuat form buku"
          />
        }
      >
        <FormUbahBuku params={params} />
      </Suspense>
    </div>
  );
}
