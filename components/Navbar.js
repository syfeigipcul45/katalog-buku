"use client";

import Link from "next/link";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
} from "flowbite-react";

export default function SiteNavbar({ nama_aplikasi }) {
  return (
    <header className="border-b border-slate-800 bg-slate-950">
      <Navbar
        fluid
        rounded={false}
        className="mx-auto max-w-7xl bg-transparent px-4 py-3 sm:px-6 lg:px-8"
      >
        <NavbarBrand as={Link} href="/" className="gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-lg font-bold text-white shadow-lg shadow-blue-950/40">
            K
          </span>
          <span className="self-center whitespace-nowrap text-lg font-semibold tracking-tight text-white">
            {nama_aplikasi}
          </span>
        </NavbarBrand>
        <NavbarToggle />
        <NavbarCollapse>
          <NavbarLink
            as={Link}
            href="/"
            className="text-slate-300 hover:text-white"
          >
            Beranda
          </NavbarLink>
          <NavbarLink
            as={Link}
            href="/buku"
            className="text-slate-300 hover:text-white"
          >
            Buku
          </NavbarLink>
          <NavbarLink
            as={Link}
            href="/kategori"
            className="text-slate-300 hover:text-white"
          >
            Kategori
          </NavbarLink>
          <NavbarLink
            as={Link}
            href="/tentang"
            className="text-slate-300 hover:text-white"
          >
            Tentang
          </NavbarLink>
        </NavbarCollapse>
      </Navbar>
    </header>
  );
}
