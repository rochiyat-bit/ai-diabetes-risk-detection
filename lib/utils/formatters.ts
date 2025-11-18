import { format } from 'date-fns';
import { id } from 'date-fns/locale';

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd MMMM yyyy', { locale: id });
}

export function formatDateTime(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd MMMM yyyy HH:mm', { locale: id });
}

export function calculateBMI(weight: number, heightCm: number): number {
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);
  return Math.round(bmi * 10) / 10; // Round to 1 decimal
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Kurus';
  if (bmi < 23) return 'Normal';
  if (bmi < 25) return 'Kelebihan Berat Badan';
  if (bmi < 30) return 'Pra-Obesitas';
  return 'Obesitas';
}

export function getRiskColor(category: string): string {
  switch (category) {
    case 'low':
      return 'text-green-600 bg-green-50';
    case 'moderate':
      return 'text-yellow-600 bg-yellow-50';
    case 'high':
      return 'text-orange-600 bg-orange-50';
    case 'very_high':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
}

export function getRiskLabel(category: string): string {
  switch (category) {
    case 'low':
      return 'Risiko Rendah';
    case 'moderate':
      return 'Risiko Sedang';
    case 'high':
      return 'Risiko Tinggi';
    case 'very_high':
      return 'Risiko Sangat Tinggi';
    default:
      return 'Tidak Diketahui';
  }
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/<[^>]*>/g, '');
}
