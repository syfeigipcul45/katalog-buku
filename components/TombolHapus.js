"use client";
import { useActionState } from "react";
import { Trash2 } from "lucide-react";

export default function TombolHapus({ id, nama, aksiHapus }) {
  const [state, formAction, sedangProses] = useActionState(aksiHapus, {});

  function konfirmasi(event) {
    if (!confirm(`Yakin menghapus "${nama}"?`)) {
      event.preventDefault();
    }
  }

  return (
    <form
      action={formAction}
      onSubmit={konfirmasi}
      className="flex flex-col items-end"
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        disabled={sedangProses}
        aria-label={`Hapus ${nama}`}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        {sedangProses ? "Menghapus..." : "Hapus"}
      </button>
      {state.galat && (
        <p role="alert" className="mt-1 max-w-48 text-right text-xs text-red-600">
          {state.galat}
        </p>
      )}
    </form>
  );
}
