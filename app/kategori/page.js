import db from "@/lib/db";
import Link from "next/link";
import { Suspense } from "react";
import { Plus, PencilLine, Tags } from "lucide-react";
import TombolHapus from "@/components/TombolHapus";
import { hapusKategori } from "./action";

async function TabelKategori() {
  const [daftarKategori] =
    await db.query(`SELECT kategori.id, kategori.nama, COUNT(buku.id) AS jumlah_buku
    FROM kategori
    LEFT JOIN buku ON kategori.id = buku.kategori_id
    GROUP BY kategori.id, kategori.nama
    ORDER BY kategori.nama ASC`);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-160 text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="w-20 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                No.
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Nama Kategori
              </th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Jumlah Buku
              </th>
              <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {daftarKategori.map((kategori, urutan) => (
              <tr key={kategori.id} className="transition hover:bg-slate-50/80">
                <td className="px-6 py-4 text-sm tabular-nums text-slate-400">
                  {String(urutan + 1).padStart(2, "0")}
                </td>
                <td className="px-6 py-4">
                  <Link
                    href={`/kategori/${kategori.id}`}
                    className="font-medium text-slate-900 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {kategori.nama}
                  </Link>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex min-w-10 items-center justify-center rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold tabular-nums text-blue-700">
                    {kategori.jumlah_buku}
                  </span>
                  <span className="ml-2 text-sm text-slate-500">buku</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/kategori/${kategori.id}/ubah`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <PencilLine className="h-4 w-4" aria-hidden="true" />
                      Ubah
                    </Link>
                    <TombolHapus
                      id={kategori.id}
                      nama={kategori.nama}
                      aksiHapus={hapusKategori}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {daftarKategori.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-16 text-center">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                    <Tags className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="font-semibold text-slate-900">Belum ada kategori</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Tambahkan kategori untuk mulai mengelompokkan buku.
                  </p>
                  <Link
                    href="/kategori/tambah"
                    className="mt-5 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Tambah kategori
                  </Link>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TabelKategoriFallback() {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm" aria-label="Memuat kategori">
      <div className="h-12 animate-pulse bg-slate-50" />
      {[1, 2, 3].map((item) => (
        <div key={item} className="h-16 animate-pulse border-t border-slate-100 bg-white" />
      ))}
    </div>
  );
}

export default function KategoriPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-violet-700">
            <Tags className="h-3.5 w-3.5" aria-hidden="true" />
            Koleksi buku
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Daftar Kategori
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
            Atur buku berdasarkan genre, topik, atau kategori pilihanmu.
          </p>
        </div>
        <Link
          href="/kategori/tambah"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Tambah Kategori
        </Link>
      </div>
      <Suspense fallback={<TabelKategoriFallback />}>
        <TabelKategori />
      </Suspense>
    </div>
  );
}
