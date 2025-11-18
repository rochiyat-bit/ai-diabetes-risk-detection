import Link from 'next/link';
import { Activity, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold text-white mb-4">
              <Activity className="h-6 w-6" />
              <span>DiabetesCheck</span>
            </Link>
            <p className="text-sm mb-4">
              Platform screening risiko diabetes yang membantu Anda mendeteksi potensi diabetes
              sejak dini. Gratis, cepat, dan akurat.
            </p>
            <p className="text-xs text-gray-400">
              ⚠️ Disclaimer: Hasil screening ini hanya untuk tujuan edukasi dan bukan diagnosis
              medis. Konsultasikan dengan dokter untuk diagnosis yang akurat.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/screening" className="hover:text-white transition-colors">
                  Mulai Screening
                </Link>
              </li>
              <li>
                <Link href="/history" className="hover:text-white transition-colors">
                  Riwayat Screening
                </Link>
              </li>
              <li>
                <Link href="/info" className="hover:text-white transition-colors">
                  Informasi Diabetes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Kontak</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>info@diabetescheck.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-500" /> by DiabetesCheck Team •{' '}
            {currentYear}
          </p>
        </div>
      </div>
    </footer>
  );
}
