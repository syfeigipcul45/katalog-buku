import { Card } from "flowbite-react";
import { BookAIcon, Check } from "lucide-react";

const fitur = [
  "Mengelola kategori buku.",
  "Mengelola data buku beserta kategorinya.",
  "Mencari buku berdasarkan judul.",
];

export default function Tentang() {
  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-slate-50">
      <section className="relative isolate overflow-hidden bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-300 ring-1 ring-inset ring-blue-400/20" aria-hidden="true">
              <BookAIcon />
            </span>
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Tentang Aplikasi
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Katalog Buku adalah aplikasi latihan untuk mencatat buku dan
              kategorinya. Aplikasi ini dibuat dengan Next.js dan React, dan datanya
              disimpan di MySQL.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <Card className="border-slate-200 bg-white shadow-sm">
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Fitur aplikasi
          </h2>
          <ul className="mt-2 divide-y divide-slate-100">
            {fitur.map((item) => (
              <li key={item} className="flex items-center gap-4 py-4 text-sm leading-6 text-slate-700 sm:text-base">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-700" aria-hidden="true">
                  <Check className="h-4 w-4" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
