"use client";
import { useActionState } from "react";
import Link from "next/link";
import { Button, Label, TextInput } from "flowbite-react";
import { simpanKategori } from "@/app/kategori/action";

export default function FormKategori({ kategori }) {
  // state = nilai yang dikembalikan simpanKategori, misalnya { galat: "...", nama: "..." }
  // formAction = fungsi yang dipasang di <form action={...}>
  // sedangProses = true selama data dikirim ke server
  const [state, formAction, sedangProses] = useActionState(simpanKategori, {});

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <TextInput type="hidden" name="id" value={kategori?.id || ""} />
        <Label htmlFor="nama" value="Nama Kategori" />
        <TextInput
          id="nama"
          name="nama"
          type="text"
          defaultValue={state.nama ?? kategori?.nama}
          required
        />
      </div>
      {state.galat && <p className="text-sm text-red-600">{state.galat}</p>}
      <div className="flex space-x-2">
        <Button disabled={sedangProses} type="submit">
          {sedangProses ? "Menyimpan..." : "Simpan"}
        </Button>
        <Link
          href="/kategori"
          className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Batal
        </Link>
      </div>
    </form>
  );
}
