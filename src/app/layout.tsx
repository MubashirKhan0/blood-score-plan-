import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "BloodScore",
  description: "Intelligent blood allocation and emergency response system",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/"><span>+</span> BloodScore</Link>
          <nav>
            <Link href="/request">Emergency request</Link>
            <Link href="/track">Track</Link>
            <Link href="/login" className="nav-login">Sign in</Link>
          </nav>
        </header>
        {children}
        <footer><b>BloodScore</b><span>Human-supervised decision support for emergency blood response.</span></footer>
      </body>
    </html>
  );
}
