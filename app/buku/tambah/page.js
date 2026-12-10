import { Suspense } from "react";
import FormBuku from "@/components/FormBuku";
import db from "@/lib/db";

async function FormTambahBuku() {
  const [daftarKategori] = await db.query(
    "SELECT id, nama FROM kategori ORDER BY nama ASC",
  );

  return <FormBuku daftarKategori={daftarKategori} />;
}

export default function HalamanTambahBuku() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
        Tambah Buku
      </h1>
      <Suspense
        fallback={
          <div
            className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
            aria-label="Memuat form buku"
          />
        }
      >
        <FormTambahBuku />
      </Suspense>
    </div>
  );
}
