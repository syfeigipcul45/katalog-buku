import Link from "next/link";
import { notFound } from "next/navigation";
import db from "@/lib/db";

export default async function HalamanDetailKategori({ params }) {
  const { id } = await params;
  const [hasil] = await db.query("SELECT * FROM kategori WHERE id = ?", [id]);
  const kategori = hasil[0];
  if (!kategori) {
    notFound();
  }

  const [daftarBuku] = await db.query(
    `SELECT buku.id, buku.judul, buku.penulis
    FROM buku
    WHERE buku.kategori_id = ?
    ORDER BY buku.judul ASC`,
    [id],
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-slate-900">
        Detail Kategori
      </h1>
      <h2 className="text-xl font-semibold text-slate-800">
        {kategori.nama}
      </h2>
      <ul className="list-disc pl-5">
          {daftarBuku.map((buku) => (
            <li key={buku.id} className="mb-2">
              <Link href={`/buku/${buku.id}`} className="text-blue-600 hover:underline">
                {buku.judul} - {buku.penulis}
              </Link>
            </li>
          ))}
        </ul>
    </div>
  );
}
