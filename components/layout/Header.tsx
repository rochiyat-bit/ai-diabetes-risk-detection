import Link from 'next/link';
import { Activity } from 'lucide-react';

export default function Header() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Activity className="h-6 w-6" />
            <span>DiabetesCheck</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Beranda
            </Link>
            <Link
              href="/screening"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Mulai Screening
            </Link>
            <Link
              href="/history"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Riwayat
            </Link>
            <Link
              href="/info"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Informasi
            </Link>
          </div>

          <Link
            href="/screening"
            className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Mulai Tes
          </Link>
        </nav>
      </div>
    </header>
  );
}
