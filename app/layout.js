import "./globals.css";
import SiteNavbar from "@/components/Navbar";

export const metadata = {
  title: "Katalog Buku",
  description: "Katalog Buku",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        <SiteNavbar nama_aplikasi="Katalog Buku" />
        <main>{children}</main>
      </body>
    </html>
  );
}
