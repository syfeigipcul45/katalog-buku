import Link from "next/link";
import { Card } from "flowbite-react";
import { BookAIcon, ListCheck } from "lucide-react";

export default function KartuMenu({
  judul,
  keterangan,
  alamat,
  label,
  warna = "blue",
}) {
  let iconStyle = "";
  if (warna === "blue") {
    iconStyle = "bg-blue-50 text-blue-700";
  } else if (warna === "violet") {
    iconStyle = "bg-violet-50 text-violet-700";
  } else if (warna === "merah") {
    iconStyle = "bg-red-50 text-red-700";
  }
  return (
    <Link
      href={alamat}
      className="group block h-full rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
    >
      <Card className="h-full border-slate-200 bg-white shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:border-blue-200 group-hover:shadow-xl group-hover:shadow-slate-200/70">
        <div className="flex items-start justify-between gap-4">
          <span className={`inline-flex rounded-xl p-3 ${iconStyle}`}>
            {warna === "blue" ? <BookAIcon /> : <ListCheck />}
          </span>
          <span
            className="text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600"
            aria-hidden="true"
          >
            →
          </span>
        </div>
        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            {label}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            {judul}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">{keterangan}</p>
        </div>
      </Card>
    </Link>
  );
}
