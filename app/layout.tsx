import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PAIVERSE — HIMA PAI UNINUS",
  description: "Ruang digital Himpunan Mahasiswa Pendidikan Agama Islam Universitas Islam Nusantara.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
