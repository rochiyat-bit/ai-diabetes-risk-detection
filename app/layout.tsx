import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "DiabetesCheck - Screening Risiko Diabetes",
  description: "Platform screening risiko diabetes yang membantu Anda mendeteksi potensi diabetes sejak dini. Gratis, cepat, dan akurat.",
  keywords: ["diabetes", "screening", "kesehatan", "indonesia", "tes diabetes"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
