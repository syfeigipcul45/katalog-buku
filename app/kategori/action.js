"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import db from "@/lib/db";

export async function simpanKategori(stateSebelumnya, formData) {
  const id = formData.get("id");
  const nama = formData.get("nama").trim();

  // 1. Periksa isian. Bila salah, kembalikan pesan galat (form akan menampilkannya).
  if (nama === "") {
    return { galat: "Nama kategori tidak boleh kosong.", nama };
  }

  if (nama.length > 50) {
    return { galat: "Nama kategori tidak boleh lebih dari 50 karakter.", nama };
  }

  // 2. Simpan ke database. Tanda ? diisi nilai dari array secara aman.
  try {
    if (id) {
      await db.query("UPDATE kategori SET nama = ? WHERE id = ?", [nama, id]);
    } else {
      await db.query("INSERT INTO kategori (nama) VALUES (?)", [nama]);
    }
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return { galat: "Nama kategori sudah ada.", nama };
    }
    throw error;
  }

  // 3. Berhasil. Bersihkan cache halaman daftar kategori, lalu arahkan ke sana.
  revalidatePath("/kategori");
  redirect("/kategori");
}

export async function hapusKategori(stateSebelumnya, formData) {
  const id = formData.get("id");

  try {
    await db.query("DELETE FROM kategori WHERE id = ?", [id]);
  } catch (error) {
    // Foreign key menolak menghapus kategori yang masih dipakai buku
    if (error.code === "ER_ROW_IS_REFERENCED_2") {
      return {
        galat: "Kategori ini masih memiliki buku terkait, tidak bisa dihapus.",
      };
    }
    throw error;
  }

  revalidatePath("/kategori");
  return { galat: ""}
}
