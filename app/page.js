import KartuMenu from "@/components/KartuMenu";

export default function Beranda() {
  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-slate-50">
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-700">Mulai dari sini</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Kelola katalogmu</h2>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <KartuMenu
            judul="Koleksi Buku"
            label="Daftar bacaan"
            keterangan="Lihat, tambah, ubah, dan hapus buku yang ada di koleksimu."
            alamat="/buku"
            warna="blue"
          />
          <KartuMenu
            judul="Kategori"
            label="Organisasi koleksi"
            keterangan="Kelompokkan buku berdasarkan genre, topik, atau kategori pilihanmu."
            alamat="/kategori"
            warna="violet"
          />
        </div>
      </section>
    </div>
  );
}
