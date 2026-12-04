import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DeynMaareeye Somalia",
  description: "Nidaamka maaraynta deymaha ganacsiyada Soomaaliya.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="so">
      <body>{children}</body>
    </html>
  );
}
