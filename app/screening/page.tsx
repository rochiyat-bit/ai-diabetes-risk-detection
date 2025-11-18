'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft, ArrowRight, Loader2 } from 'lucide-react';
import { calculateBMI } from '@/lib/utils/formatters';
import type { ScreeningFormData } from '@/types';

const STEPS = [
  { id: 1, title: 'Data Pribadi', description: 'Informasi dasar Anda' },
  { id: 2, title: 'Data Kesehatan', description: 'Kondisi kesehatan Anda' },
  { id: 3, title: 'Gaya Hidup', description: 'Kebiasaan sehari-hari' },
];

export default function ScreeningPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<ScreeningFormData>>({
    gender: 'male',
    has_family_history: false,
  });

  const updateFormData = (data: Partial<ScreeningFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const handleNext = () => {
    // Basic validation
    if (currentStep === 1) {
      if (!formData.email || !formData.full_name || !formData.age || !formData.gender) {
        toast({
          title: 'Error',
          description: 'Mohon lengkapi semua data pribadi',
          variant: 'destructive',
        });
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.bmi || !formData.waist_circumference || !formData.blood_pressure || !formData.cholesterol_level) {
        toast({
          title: 'Error',
          description: 'Mohon lengkapi semua data kesehatan',
          variant: 'destructive',
        });
        return;
      }
    }

    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    // Validate step 3
    if (!formData.physical_activity || !formData.diet_quality || !formData.smoking_status) {
      toast({
        title: 'Error',
        description: 'Mohon lengkapi semua data gaya hidup',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/screenings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        toast({
          title: 'Berhasil!',
          description: 'Screening telah selesai',
        });
        router.push(`/result/${data.data.id}`);
      } else {
        throw new Error(data.error || 'Gagal menyimpan screening');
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

  const progress = (currentStep / 3) * 100;

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Screening Risiko Diabetes</h1>
        <p className="text-gray-600">Ikuti langkah-langkah berikut untuk mengetahui risiko diabetes Anda</p>
      </div>

      {/* Progress */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {STEPS.map((step) => (
            <div key={step.id} className="text-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-1 ${
                  currentStep >= step.id
                    ? 'bg-primary text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step.id}
              </div>
              <p className="text-xs font-medium hidden md:block">{step.title}</p>
            </div>
          ))}
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{STEPS[currentStep - 1].title}</CardTitle>
          <CardDescription>{STEPS[currentStep - 1].description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email || ''}
                  onChange={(e) => updateFormData({ email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="full_name">Nama Lengkap *</Label>
                <Input
                  id="full_name"
                  placeholder="Nama lengkap Anda"
                  value={formData.full_name || ''}
                  onChange={(e) => updateFormData({ full_name: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="age">Umur (tahun) *</Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="30"
                    value={formData.age || ''}
                    onChange={(e) => updateFormData({ age: parseInt(e.target.value) })}
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Jenis Kelamin *</Label>
                  <select
                    id="gender"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={formData.gender || 'male'}
                    onChange={(e) => updateFormData({ gender: e.target.value as 'male' | 'female' })}
                  >
                    <option value="male">Pria</option>
                    <option value="female">Wanita</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weight">Berat Badan (kg) *</Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="70"
                    value={formData.weight || ''}
                    onChange={(e) => {
                      const weight = parseFloat(e.target.value);
                      updateFormData({ weight });
                      if (weight > 0 && formData.height && formData.height > 0) {
                        const bmi = calculateBMI(weight, formData.height);
                        updateFormData({ bmi });
                      }
                    }}
                  />
                </div>
                <div>
                  <Label htmlFor="height">Tinggi Badan (cm) *</Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="170"
                    value={formData.height || ''}
                    onChange={(e) => {
                      const height = parseFloat(e.target.value);
                      updateFormData({ height });
                      if (height > 0 && formData.weight && formData.weight > 0) {
                        const bmi = calculateBMI(formData.weight, height);
                        updateFormData({ bmi });
                      }
                    }}
                  />
                </div>
              </div>
              {formData.bmi && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm text-gray-600">BMI Anda:</p>
                  <p className="text-2xl font-bold text-primary">{formData.bmi.toFixed(1)}</p>
                </div>
              )}
              <div>
                <Label htmlFor="waist">Lingkar Pinggang (cm) *</Label>
                <Input
                  id="waist"
                  type="number"
                  placeholder="90"
                  value={formData.waist_circumference || ''}
                  onChange={(e) => updateFormData({ waist_circumference: parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <Label htmlFor="blood_pressure">Tekanan Darah *</Label>
                <select
                  id="blood_pressure"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.blood_pressure || ''}
                  onChange={(e) => updateFormData({ blood_pressure: e.target.value as any })}
                >
                  <option value="">Pilih status</option>
                  <option value="normal">Normal (&lt;120/80)</option>
                  <option value="elevated">Sedikit Tinggi (120-139/80-89)</option>
                  <option value="high">Tinggi (≥140/90)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="cholesterol">Kolesterol *</Label>
                <select
                  id="cholesterol"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.cholesterol_level || ''}
                  onChange={(e) => updateFormData({ cholesterol_level: e.target.value as any })}
                >
                  <option value="">Pilih tingkat</option>
                  <option value="normal">Normal (&lt;200 mg/dL)</option>
                  <option value="borderline">Borderline (200-239 mg/dL)</option>
                  <option value="high">Tinggi (≥240 mg/dL)</option>
                </select>
              </div>
            </>
          )}

          {currentStep === 3 && (
            <>
              <div>
                <Label>Riwayat Diabetes dalam Keluarga *</Label>
                <div className="flex gap-4 mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="family_history"
                      checked={formData.has_family_history === true}
                      onChange={() => updateFormData({ has_family_history: true })}
                    />
                    <span>Ya</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="family_history"
                      checked={formData.has_family_history === false}
                      onChange={() => updateFormData({ has_family_history: false })}
                    />
                    <span>Tidak</span>
                  </label>
                </div>
              </div>
              <div>
                <Label htmlFor="physical_activity">Aktivitas Fisik *</Label>
                <select
                  id="physical_activity"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.physical_activity || ''}
                  onChange={(e) => updateFormData({ physical_activity: e.target.value as any })}
                >
                  <option value="">Pilih tingkat</option>
                  <option value="low">Rendah (jarang olahraga)</option>
                  <option value="medium">Sedang (1-3x per minggu)</option>
                  <option value="high">Tinggi (4-7x per minggu)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="diet">Kualitas Diet *</Label>
                <select
                  id="diet"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.diet_quality || ''}
                  onChange={(e) => updateFormData({ diet_quality: e.target.value as any })}
                >
                  <option value="">Pilih kualitas</option>
                  <option value="poor">Buruk (sering fast food, minim sayur)</option>
                  <option value="fair">Cukup (kadang makan sehat)</option>
                  <option value="good">Baik (sering makan sehat)</option>
                  <option value="excellent">Sangat Baik (selalu makan sehat)</option>
                </select>
              </div>
              <div>
                <Label htmlFor="smoking">Status Merokok *</Label>
                <select
                  id="smoking"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  value={formData.smoking_status || ''}
                  onChange={(e) => updateFormData({ smoking_status: e.target.value as any })}
                >
                  <option value="">Pilih status</option>
                  <option value="never">Tidak Pernah</option>
                  <option value="former">Mantan Perokok</option>
                  <option value="current">Perokok Aktif</option>
                </select>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={() => setCurrentStep((prev) => prev - 1)}
          disabled={currentStep === 1 || loading}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
        <Button onClick={handleNext} disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Memproses...
            </>
          ) : currentStep === 3 ? (
            'Lihat Hasil'
          ) : (
            <>
              Lanjut
              <ArrowRight className="h-4 w-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
