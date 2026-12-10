// app/kategori/[id]/ubah/page.js — form ubah kategori (UPDATE). Alamat: /kategori/3/ubah
import { notFound } from "next/navigation";
import db from "@/lib/db";
import FormKategori from "@/components/FormKategori";
export default async function HalamanUbahKategori({ params }) {
  const { id } = await params;
  const [hasil] = await db.query("SELECT * FROM kategori WHERE id = ?", [id]);
  const kategori = hasil[0];
  if (!kategori) notFound();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
        Ubah Kategori
      </h1>
      <FormKategori kategori={kategori} />
    </div>
  );
}
