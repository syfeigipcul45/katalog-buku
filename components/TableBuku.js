"use client";
import { useState } from "react";
import Link from "next/link";
import { BookOpen, Search, PencilLine } from "lucide-react";
import { formatRupiah } from "@/lib/format";
import { hapusBuku } from "@/app/buku/actions";
import TombolHapus from "./TombolHapus"

export default function TableBuku({ daftarBuku }) {
  const [kata, setKata] = useState("");
  const hasil = daftarBuku.filter((buku) =>
    buku.judul.toLowerCase().includes(kata.toLowerCase()),
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-slate-500" aria-live="polite">
          Menampilkan <span className="font-semibold text-slate-900">{hasil.length}</span> dari {daftarBuku.length} buku
        </p>
        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Cari judul buku</span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            placeholder="Cari judul buku..."
            value={kata}
            onChange={(e) => setKata(e.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </label>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-205 text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="w-20 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">No.</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Judul Buku</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Penulis</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Tahun</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Harga</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Kategori</th>
              <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {hasil.map((buku, urutan) => (
              <tr key={buku.id} className="transition hover:bg-slate-50/80">
                <td className="px-6 py-4 text-sm tabular-nums text-slate-400">
                  {String(urutan + 1).padStart(2, "0")}
                </td>
                <td className="max-w-xs px-6 py-4">
                  <Link
                    href={`/buku/${buku.id}`}
                    className="font-medium text-slate-900 transition hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    {buku.judul}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{buku.penulis}</td>
                <td className="px-6 py-4 text-sm tabular-nums text-slate-600">{buku.tahun}</td>
                <td className="whitespace-nowrap px-6 py-4 text-sm font-medium tabular-nums text-slate-700">
                  {formatRupiah(buku.harga)}
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                    {buku.nama_kategori || "Belum dikategorikan"}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/buku/${buku.id}/ubah`}
                      className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <PencilLine className="h-4 w-4" aria-hidden="true" />
                      Ubah
                    </Link>
                    <TombolHapus
                      id={buku.id}
                      nama={buku.judul}
                      aksiHapus={hapusBuku}
                    />
                  </div>
                </td>
              </tr>
            ))}
            {hasil.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-16 text-center">
                  <span className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                    <BookOpen className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="font-semibold text-slate-900">
                    {daftarBuku.length === 0 ? "Belum ada buku" : "Buku tidak ditemukan"}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {daftarBuku.length === 0
                      ? "Buku yang ditambahkan akan muncul di sini."
                      : `Tidak ada buku yang cocok dengan kata kunci “${kata}”.`}
                  </p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
