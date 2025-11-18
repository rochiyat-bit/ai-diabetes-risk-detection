import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AlertCircle, Heart, Activity, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';

export default function InfoPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Informasi Tentang Diabetes</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Pelajari lebih lanjut tentang diabetes, faktor risiko, dan cara pencegahannya
        </p>
      </div>

      {/* Apa itu Diabetes */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Apa itu Diabetes?</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 leading-relaxed mb-4">
              Diabetes mellitus adalah penyakit kronis yang terjadi ketika pankreas tidak dapat
              memproduksi insulin yang cukup, atau ketika tubuh tidak dapat menggunakan insulin yang
              diproduksi secara efektif. Insulin adalah hormon yang mengatur kadar gula darah.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Tanpa insulin yang cukup atau efektif, glukosa (gula) dalam darah akan meningkat ke
              tingkat yang tidak sehat, yang dapat menyebabkan berbagai komplikasi kesehatan serius.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Tipe Diabetes */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Tipe-Tipe Diabetes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Diabetes Tipe 1</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                Terjadi ketika sistem kekebalan tubuh menyerang dan menghancurkan sel-sel pankreas
                yang memproduksi insulin. Biasanya didiagnosis pada anak-anak dan remaja, tetapi
                dapat terjadi pada usia berapa pun.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Diabetes Tipe 2</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                Bentuk diabetes yang paling umum (90-95% kasus). Terjadi ketika tubuh menjadi
                resisten terhadap insulin atau tidak memproduksi insulin yang cukup. Sering
                dikaitkan dengan obesitas dan gaya hidup tidak sehat.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Diabetes Gestasional</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-700">
                Diabetes yang berkembang selama kehamilan. Biasanya hilang setelah melahirkan, tetapi
                meningkatkan risiko diabetes tipe 2 di kemudian hari.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Faktor Risiko */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Faktor Risiko Diabetes Tipe 2</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: TrendingUp,
              title: 'Usia',
              description: 'Risiko meningkat seiring bertambahnya usia, terutama di atas 45 tahun',
            },
            {
              icon: Heart,
              title: 'Berat Badan',
              description:
                'Kelebihan berat badan atau obesitas (BMI ≥25) meningkatkan risiko secara signifikan',
            },
            {
              icon: Activity,
              title: 'Aktivitas Fisik',
              description:
                'Kurang aktivitas fisik membuat tubuh lebih sulit menggunakan insulin secara efektif',
            },
            {
              icon: AlertCircle,
              title: 'Riwayat Keluarga',
              description:
                'Memiliki orang tua atau saudara kandung dengan diabetes meningkatkan risiko',
            },
            {
              icon: Heart,
              title: 'Tekanan Darah Tinggi',
              description:
                'Hipertensi (≥140/90 mmHg) sering terkait dengan resistensi insulin',
            },
            {
              icon: TrendingUp,
              title: 'Kolesterol Abnormal',
              description:
                'Kadar kolesterol HDL rendah dan trigliserida tinggi meningkatkan risiko',
            },
          ].map((factor, index) => (
            <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
              <div className="bg-blue-50 p-3 rounded-lg">
                <factor.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{factor.title}</h3>
                <p className="text-sm text-gray-700">{factor.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gejala Diabetes */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Gejala Diabetes yang Perlu Diwaspadai</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                'Sering merasa haus (polidipsia)',
                'Sering buang air kecil (poliuria)',
                'Sering merasa lapar (polifagia)',
                'Penurunan berat badan tanpa sebab',
                'Kelelahan ekstrem',
                'Penglihatan kabur',
                'Luka yang lambat sembuh',
                'Infeksi yang sering kambuh',
              ].map((symptom, index) => (
                <div key={index} className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <p className="text-sm">{symptom}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-500 rounded">
              <p className="text-sm text-yellow-800">
                <strong>Penting:</strong> Tidak semua orang dengan diabetes mengalami gejala, terutama
                pada tahap awal. Pemeriksaan rutin sangat penting untuk deteksi dini.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Pencegahan */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Cara Mencegah Diabetes Tipe 2</h2>
        <div className="space-y-4">
          {[
            {
              title: 'Jaga Berat Badan Ideal',
              description:
                'Menurunkan 5-10% dari berat badan saat ini dapat mengurangi risiko diabetes hingga 58%',
            },
            {
              title: 'Aktif Bergerak',
              description:
                'Lakukan aktivitas fisik minimal 150 menit per minggu (30 menit per hari, 5 hari per minggu)',
            },
            {
              title: 'Pola Makan Sehat',
              description:
                'Konsumsi lebih banyak sayuran, buah, biji-bijian utuh, dan protein tanpa lemak. Kurangi gula dan karbohidrat olahan',
            },
            {
              title: 'Berhenti Merokok',
              description:
                'Merokok meningkatkan risiko diabetes tipe 2 hingga 30-40%',
            },
            {
              title: 'Kontrol Tekanan Darah dan Kolesterol',
              description:
                'Jaga tekanan darah <120/80 mmHg dan kolesterol dalam batas normal',
            },
            {
              title: 'Pemeriksaan Rutin',
              description:
                'Lakukan screening gula darah secara berkala, terutama jika memiliki faktor risiko',
            },
          ].map((tip, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                  {tip.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{tip.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-6">Pertanyaan yang Sering Diajukan (FAQ)</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Apakah diabetes bisa disembuhkan?',
              a: 'Diabetes tipe 1 tidak dapat disembuhkan, tetapi dapat dikelola dengan baik. Diabetes tipe 2 dapat dikontrol dan bahkan "diremisi" melalui perubahan gaya hidup yang signifikan, meskipun kecenderungan genetiknya tetap ada.',
            },
            {
              q: 'Apakah diabetes menular?',
              a: 'Tidak, diabetes tidak menular. Namun, ada faktor genetik yang membuat seseorang lebih rentan terhadap diabetes.',
            },
            {
              q: 'Berapa kadar gula darah normal?',
              a: 'Gula darah puasa normal: <100 mg/dL. Prediabetes: 100-125 mg/dL. Diabetes: ≥126 mg/dL pada dua kali pemeriksaan terpisah.',
            },
            {
              q: 'Apakah penderita diabetes tidak boleh makan gula sama sekali?',
              a: 'Tidak benar. Penderita diabetes boleh mengonsumsi gula dalam jumlah terbatas sebagai bagian dari pola makan seimbang. Yang penting adalah mengontrol asupan karbohidrat total dan memantau kadar gula darah.',
            },
          ].map((faq, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-lg">{faq.q}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700">{faq.a}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Cek Risiko Diabetes Anda Sekarang</h2>
        <p className="text-lg mb-8 opacity-90">
          Deteksi dini adalah kunci untuk mencegah komplikasi diabetes. Lakukan screening gratis hanya
          dalam 5 menit.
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
