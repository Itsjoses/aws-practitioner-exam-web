import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "AWS Cloud Practitioner Practice Exams",
  description: "Latihan soal AWS Certified Cloud Practitioner",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <header className="top">
          <Link href="/" className="brand">☁️ CLF Practice</Link>
          <nav className="navs">
            <Link href="/domains" className="navlink">Per Domain</Link>
            <Link href="/c02-topics" className="navlink">Topik Baru C02</Link>
            <Link href="/mock" className="navlink">Mock Exam (65)</Link>
          </nav>
        </header>
        <main className="wrap">{children}</main>
        <footer className="foot">Soal dari kananinirav/AWS-Certified-Cloud-Practitioner-Notes. Tidak berafiliasi dengan Amazon.</footer>
      </body>
    </html>
  );
}
