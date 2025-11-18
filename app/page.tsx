import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Activity,
  AlertCircle,
  Heart,
  TrendingUp,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { DIABETES_STATS } from '@/lib/constants';

export default async function Home() {
  // Fetch stats from API
  let stats = null;
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/stats`, {
      next: { revalidate: 60 },
    });
    if (response.ok) {
      const data = await response.json();
      stats = data.data;
    }
  } catch (error) {
    console.error('Failed to fetch stats:', error);
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
          <Activity className="h-4 w-4" />
          Deteksi Dini, Hidup Lebih Sehat
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6">
          Cek Risiko Diabetes Anda
          <br />
          <span className="text-primary">Gratis & Akurat</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Platform screening risiko diabetes yang membantu Anda mendeteksi potensi diabetes sejak
          dini. Hanya butuh 5 menit untuk mengetahui risiko Anda.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/screening">
            <Button size="lg" className="gap-2">
              Mulai Screening Sekarang
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/info">
            <Button size="lg" variant="outline">
              Pelajari Lebih Lanjut
            </Button>
          </Link>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Diabetes di Indonesia</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-primary">
                {DIABETES_STATS.prevalence}%
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Prevalensi diabetes pada dewasa di Indonesia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-orange-600">
                {DIABETES_STATS.total_cases}M
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Penderita diabetes di Indonesia</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-red-600">
                {DIABETES_STATS.undiagnosed}%
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Tidak terdiagnosis dan tidak menyadarinya</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-gray-900">
                {stats ? stats.total_screenings : '0'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Screening telah dilakukan di platform ini</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Cara Kerja Screening</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">1</span>
              </div>
              <CardTitle>Isi Formulir</CardTitle>
              <CardDescription>
                Jawab pertanyaan tentang data pribadi, kesehatan, dan gaya hidup Anda
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">2</span>
              </div>
              <CardTitle>Analisis Risiko</CardTitle>
              <CardDescription>
                Sistem kami menghitung risiko diabetes berdasarkan algoritma yang telah
                tervalidasi
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-bold text-primary">3</span>
              </div>
              <CardTitle>Dapatkan Rekomendasi</CardTitle>
              <CardDescription>
                Terima hasil screening dan rekomendasi yang dipersonalisasi untuk Anda
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* Risk Factors */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-12">Faktor Risiko Diabetes</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: TrendingUp, title: 'Usia di atas 45 tahun' },
            { icon: Heart, title: 'Kelebihan berat badan (BMI ≥25)' },
            { icon: Activity, title: 'Kurang aktivitas fisik' },
            { icon: AlertCircle, title: 'Riwayat keluarga diabetes' },
            { icon: Heart, title: 'Tekanan darah tinggi' },
            { icon: TrendingUp, title: 'Kolesterol tinggi' },
          ].map((factor, index) => (
            <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
              <div className="bg-blue-50 p-2 rounded-lg">
                <factor.icon className="h-5 w-5 text-primary" />
              </div>
              <p className="text-sm font-medium">{factor.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Jangan Tunda Lagi!</h2>
        <p className="text-lg mb-8 opacity-90">
          Deteksi dini adalah kunci untuk mencegah komplikasi diabetes. Mulai screening sekarang
          dan ketahui risiko Anda.
        </p>
        <Link href="/screening">
          <Button size="lg" variant="secondary" className="gap-2">
            Mulai Screening Gratis
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </section>
    </div>
  );
}
