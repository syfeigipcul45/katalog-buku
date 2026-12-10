"use client";
// components/FormBuku.js — form tambah/ubah buku, dengan combobox kategori
import { useActionState } from "react";
import Link from "next/link";
import { simpanBuku } from "@/app/buku/actions";
import { Button, Label, TextInput, Select } from "flowbite-react";
// daftarKategori dikirim dari halaman (Server Component) ke FormBuku (Client Component) melalui props
// buku kosong = form tambah; buku berisi = form ubah

export default function FormBuku({ daftarKategori = [], buku }) {
  const [state, formAction, sedangProses] = useActionState(simpanBuku, {});

  const awal = state.nilai ?? buku ?? {};
  const galat = state.galat ?? {};

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-5">
        <TextInput type="hidden" name="id" defaultValue={buku?.id} />
        <div className="space-y-2">
          <Label htmlFor="judul" value="Judul Buku">Judul</Label>
          <TextInput
            id="judul"
            name="judul"
            type="text"
            defaultValue={awal.judul}
            required
          />
          {galat.judul && <p className="text-sm text-red-600">{galat.judul}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="penulis" value="Penulis">Penulis</Label>
          <TextInput
            id="penulis"
            name="penulis"
            type="text"
            defaultValue={awal.penulis}
            required
          />
          {galat.penulis && <p className="text-sm text-red-600">{galat.penulis}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="tahun" value="Tahun Terbit">Tahun Terbit</Label>
          <TextInput
            id="tahun"
            name="tahun"
            type="number"
            defaultValue={awal.tahun}
            required
          />
          {galat.tahun && <p className="text-sm text-red-600">{galat.tahun}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="harga" value="Harga (Rp)">Harga</Label>
          <TextInput
            id="harga"
            name="harga"
            type="text"
            inputMode="decimal"
            defaultValue={awal.harga}
            required
          />
          {galat.harga && <p className="text-sm text-red-600">{galat.harga}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="kategori_id" value="Kategori">Kategori</Label>
          <Select
            id="kategori_id"
            name="kategori_id"
            key={awal.kategori_id}
            defaultValue={awal.kategori_id ?? ""}
          >
            <option value="">-- Pilih Kategori --</option>
            {daftarKategori.map((kategori) => (
              <option key={kategori.id} value={kategori.id}>
                {kategori.nama}
              </option>
            ))}
          </Select>
          {galat.kategori_id && <p className="text-sm text-red-600">{galat.kategori_id}</p>}
        </div>
      </div>
      <div className="flex space-x-2">
        <Button disabled={sedangProses} type="submit">
          {sedangProses ? "Menyimpan..." : "Simpan"}
        </Button>
        <Link
          href="/buku"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
