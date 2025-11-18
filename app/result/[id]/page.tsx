import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, CheckCircle, Download, Home, Share2, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { formatDate, getRiskColor, getRiskLabel } from '@/lib/utils/formatters';

async function getScreening(id: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/api/screenings/${id}`,
    { cache: 'no-store' }
  );
  if (!res.ok) throw new Error('Failed to fetch screening');
  return res.json();
}

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: screening } = await getScreening(id);

  const riskColor = getRiskColor(screening.risk_category);
  const riskLabel = getRiskLabel(screening.risk_category);

  const riskColorClasses = {
    low: 'from-green-500 to-green-600',
    moderate: 'from-yellow-500 to-yellow-600',
    high: 'from-orange-500 to-orange-600',
    very_high: 'from-red-500 to-red-600',
  };

  const gradientClass = riskColorClasses[screening.risk_category as keyof typeof riskColorClasses] || 'from-gray-500 to-gray-600';

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold mb-2">Hasil Screening Anda</h1>
        <p className="text-gray-600">
          Screening dilakukan pada {formatDate(screening.created_at)}
        </p>
      </div>

      {/* Risk Score Card */}
      <Card className="mb-8">
        <CardContent className="pt-6">
          <div className={`bg-gradient-to-r ${gradientClass} rounded-xl p-8 text-white text-center`}>
            <p className="text-lg mb-2 opacity-90">Skor Risiko Diabetes Anda</p>
            <p className="text-6xl font-bold mb-4">{screening.risk_score}</p>
            <div className={`inline-block px-6 py-2 rounded-full ${riskColor} border-2 border-white/30`}>
              <p className="font-semibold text-lg">{riskLabel}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Rekomendasi untuk Anda
              </CardTitle>
              <CardDescription>
                Langkah-langkah yang dapat Anda lakukan untuk mengurangi risiko
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {screening.recommendations.map((rec: any, index: number) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    rec.priority === 'high'
                      ? 'border-red-500 bg-red-50'
                      : rec.priority === 'medium'
                      ? 'border-yellow-500 bg-yellow-50'
                      : 'border-blue-500 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      {rec.priority === 'high' ? (
                        <AlertCircle className="h-5 w-5 text-red-600" />
                      ) : (
                        <CheckCircle className="h-5 w-5 text-blue-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-gray-600 mb-1">
                        {rec.category}
                      </p>
                      <p className="font-bold mb-2">{rec.title}</p>
                      <p className="text-sm text-gray-700">{rec.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* What's Next */}
          <Card>
            <CardHeader>
              <CardTitle>Langkah Selanjutnya</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {screening.risk_category === 'very_high' || screening.risk_category === 'high' ? (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <p className="font-semibold text-red-800 mb-2">
                    ⚠️ Segera Konsultasi dengan Dokter
                  </p>
                  <p className="text-sm text-red-700">
                    Risiko Anda tinggi. Sangat disarankan untuk melakukan pemeriksaan gula darah dan
                    berkonsultasi dengan dokter atau ahli endokrinologi sesegera mungkin.
                  </p>
                </div>
              ) : (
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                  <p className="font-semibold text-blue-800 mb-2">
                    ✓ Tetap Waspada dan Jaga Kesehatan
                  </p>
                  <p className="text-sm text-blue-700">
                    Meskipun risiko Anda tidak terlalu tinggi, tetap penting untuk menjaga gaya hidup
                    sehat dan melakukan screening rutin.
                  </p>
                </div>
              )}

              <div className="pt-4 space-y-2">
                <p className="font-semibold">Pemeriksaan yang Disarankan:</p>
                <ul className="space-y-1 text-sm text-gray-700">
                  <li>• Tes Gula Darah Puasa (GDP)</li>
                  <li>• Tes HbA1c (Hemoglobin A1c)</li>
                  <li>• Tes Gula Darah 2 Jam Post Prandial</li>
                  <li>• Konsultasi dengan Dokter Umum atau Sp.PD</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* User Info */}
          <Card>
            <CardHeader>
              <CardTitle>Informasi Anda</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div>
                <p className="text-gray-600">Nama</p>
                <p className="font-semibold">{screening.user.full_name}</p>
              </div>
              <div>
                <p className="text-gray-600">Usia</p>
                <p className="font-semibold">{screening.age} tahun</p>
              </div>
              <div>
                <p className="text-gray-600">Jenis Kelamin</p>
                <p className="font-semibold">
                  {screening.gender === 'male' ? 'Pria' : 'Wanita'}
                </p>
              </div>
              <div>
                <p className="text-gray-600">BMI</p>
                <p className="font-semibold">{parseFloat(screening.bmi).toFixed(1)}</p>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Aksi</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href={`/history?email=${screening.user.email}`}>
                <Button variant="outline" className="w-full justify-start gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Lihat Riwayat
                </Button>
              </Link>
              <Button variant="outline" className="w-full justify-start gap-2" disabled>
                <Download className="h-4 w-4" />
                Download PDF
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2" disabled>
                <Share2 className="h-4 w-4" />
                Bagikan Hasil
              </Button>
              <Link href="/">
                <Button variant="default" className="w-full justify-start gap-2">
                  <Home className="h-4 w-4" />
                  Kembali ke Beranda
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Disclaimer */}
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-sm">Disclaimer</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-xs text-gray-600">
                Hasil screening ini hanya untuk tujuan edukasi dan bukan merupakan diagnosis medis.
                Selalu konsultasikan dengan tenaga medis profesional untuk diagnosis yang akurat.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
