'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { formatDate, getRiskColor, getRiskLabel } from '@/lib/utils/formatters';
import { Search, Loader2, FileText } from 'lucide-react';

export default function HistoryContent() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email');
  const { toast } = useToast();
  const [email, setEmail] = useState(emailParam || '');
  const [screenings, setScreenings] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async (searchEmail: string) => {
    if (!searchEmail) {
      toast({
        title: 'Error',
        description: 'Mohon masukkan email',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/screenings/user/${encodeURIComponent(searchEmail)}`);
      const data = await response.json();

      if (data.success) {
        setScreenings(data.data);
        if (data.data.length === 0) {
          toast({
            title: 'Info',
            description: 'Tidak ada riwayat screening untuk email ini',
          });
        }
      } else {
        throw new Error(data.error);
      }
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (emailParam) {
      fetchHistory(emailParam);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [emailParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHistory(email);
  };

  return (
    <>
      {/* Search Form */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Cari Riwayat</CardTitle>
          <CardDescription>Masukkan email yang Anda gunakan saat screening</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex gap-4">
            <div className="flex-1">
              <Input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <Button type="submit" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Mencari...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Cari
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      {screenings.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Ditemukan {screenings.length} screening untuk {screenings[0]?.user?.email}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {screenings.map((screening) => {
              const riskColor = getRiskColor(screening.risk_category);
              const riskLabel = getRiskLabel(screening.risk_category);

              return (
                <Card key={screening.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          Screening {formatDate(screening.created_at)}
                        </CardTitle>
                        <CardDescription className="mt-1">
                          Skor Risiko: {screening.risk_score}
                        </CardDescription>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-semibold ${riskColor}`}>
                        {riskLabel}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 text-sm mb-4">
                      <div>
                        <p className="text-gray-600">Usia</p>
                        <p className="font-semibold">{screening.age} tahun</p>
                      </div>
                      <div>
                        <p className="text-gray-600">BMI</p>
                        <p className="font-semibold">{parseFloat(screening.bmi).toFixed(1)}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Aktivitas Fisik</p>
                        <p className="font-semibold capitalize">{screening.physical_activity}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Riwayat Keluarga</p>
                        <p className="font-semibold">
                          {screening.has_family_history ? 'Ya' : 'Tidak'}
                        </p>
                      </div>
                    </div>
                    <Link href={`/result/${screening.id}`}>
                      <Button variant="outline" className="w-full gap-2">
                        <FileText className="h-4 w-4" />
                        Lihat Detail
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {screenings.length === 0 && !loading && email && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 mb-4">Belum ada riwayat screening</p>
            <Link href="/screening">
              <Button>Mulai Screening Sekarang</Button>
            </Link>
          </CardContent>
        </Card>
      )}
    </>
  );
}
