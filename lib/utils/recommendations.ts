import type { Recommendation, RiskCategory, RiskFactor } from '@/types';
import type { ScreeningFormData } from '@/lib/validations/screening';

export function generateRecommendations(
  data: ScreeningFormData,
  factors: RiskFactor[],
  category: RiskCategory
): Recommendation[] {
  const recommendations: Recommendation[] = [];

  // Critical - Medical consultation for very high risk
  if (category === 'very_high') {
    recommendations.push({
      category: 'Konsultasi Medis',
      title: 'Segera konsultasi ke dokter',
      description:
        'Risiko Anda sangat tinggi. Sangat disarankan untuk melakukan pemeriksaan gula darah dan konsultasi dengan dokter atau ahli endokrinologi.',
      priority: 'high',
    });
  } else if (category === 'high') {
    recommendations.push({
      category: 'Konsultasi Medis',
      title: 'Periksa gula darah Anda',
      description:
        'Risiko Anda tinggi. Lakukan pemeriksaan gula darah puasa dan HbA1c, konsultasikan hasilnya dengan dokter.',
      priority: 'high',
    });
  }

  // BMI and Weight Management
  if (data.bmi >= 25) {
    recommendations.push({
      category: 'Berat Badan',
      title: 'Program penurunan berat badan',
      description:
        'Target menurunkan 5-10% dari berat badan saat ini dalam 6 bulan. Penurunan berat badan dapat secara signifikan mengurangi risiko diabetes.',
      priority: data.bmi >= 30 ? 'high' : 'medium',
    });
  }

  // Waist Circumference
  const waistLimit = data.gender === 'male' ? 90 : 80;
  if (data.waist_circumference >= waistLimit) {
    recommendations.push({
      category: 'Lingkar Pinggang',
      title: 'Kurangi lemak perut',
      description:
        'Lemak perut meningkatkan risiko diabetes. Fokus pada olahraga kardio dan latihan kekuatan untuk mengurangi lingkar pinggang.',
      priority: 'high',
    });
  }

  // Physical Activity
  if (data.physical_activity === 'low') {
    recommendations.push({
      category: 'Aktivitas Fisik',
      title: 'Tingkatkan aktivitas fisik',
      description:
        'Lakukan minimal 150 menit olahraga intensitas sedang per minggu (30 menit per hari, 5 hari per minggu). Mulai dengan jalan cepat, bersepeda, atau berenang.',
      priority: 'high',
    });
  } else if (data.physical_activity === 'medium') {
    recommendations.push({
      category: 'Aktivitas Fisik',
      title: 'Pertahankan dan tingkatkan aktivitas',
      description:
        'Tambahkan latihan kekuatan 2x seminggu dan tingkatkan intensitas olahraga kardio Anda.',
      priority: 'medium',
    });
  }

  // Diet Quality
  if (data.diet_quality === 'poor' || data.diet_quality === 'fair') {
    recommendations.push({
      category: 'Pola Makan',
      title: 'Perbaiki pola makan',
      description:
        'Kurangi konsumsi gula, karbohidrat olahan, dan makanan olahan. Perbanyak sayuran, buah, protein tanpa lemak, dan biji-bijian utuh. Batasi minuman manis.',
      priority: data.diet_quality === 'poor' ? 'high' : 'medium',
    });
  }

  // Smoking
  if (data.smoking_status === 'current') {
    recommendations.push({
      category: 'Merokok',
      title: 'Berhenti merokok',
      description:
        'Merokok meningkatkan risiko diabetes tipe 2 hingga 30-40%. Konsultasikan program berhenti merokok dengan dokter atau gunakan terapi pengganti nikotin.',
      priority: 'high',
    });
  } else if (data.smoking_status === 'former') {
    recommendations.push({
      category: 'Merokok',
      title: 'Pertahankan bebas rokok',
      description:
        'Selamat telah berhenti merokok! Terus hindari paparan asap rokok dan pertahankan gaya hidup bebas rokok.',
      priority: 'low',
    });
  }

  // Blood Pressure
  if (data.blood_pressure === 'high' || data.blood_pressure === 'elevated') {
    recommendations.push({
      category: 'Tekanan Darah',
      title: 'Kontrol tekanan darah',
      description:
        'Tekanan darah tinggi dan diabetes sering terjadi bersamaan. Kurangi konsumsi garam, tingkatkan aktivitas fisik, dan konsultasikan dengan dokter tentang pengobatan jika diperlukan.',
      priority: data.blood_pressure === 'high' ? 'high' : 'medium',
    });
  }

  // Cholesterol
  if (data.cholesterol_level === 'high' || data.cholesterol_level === 'borderline') {
    recommendations.push({
      category: 'Kolesterol',
      title: 'Kelola kadar kolesterol',
      description:
        'Batasi lemak jenuh dan trans, perbanyak makanan kaya omega-3 (ikan, kacang-kacangan). Pertimbangkan untuk melakukan tes lipid lengkap.',
      priority: data.cholesterol_level === 'high' ? 'high' : 'medium',
    });
  }

  // Family History
  if (data.has_family_history) {
    recommendations.push({
      category: 'Riwayat Keluarga',
      title: 'Pemeriksaan rutin',
      description:
        'Dengan riwayat keluarga diabetes, lakukan pemeriksaan gula darah minimal setahun sekali, atau lebih sering jika ada faktor risiko lain.',
      priority: 'medium',
    });
  }

  // General recommendations based on risk category
  if (category === 'low') {
    recommendations.push({
      category: 'Umum',
      title: 'Pertahankan gaya hidup sehat',
      description:
        'Risiko Anda rendah. Terus jaga pola makan sehat, aktivitas fisik teratur, dan berat badan ideal. Lakukan screening ulang setiap 1-2 tahun.',
      priority: 'low',
    });
  } else if (category === 'moderate') {
    recommendations.push({
      category: 'Umum',
      title: 'Lakukan perubahan gaya hidup',
      description:
        'Risiko Anda sedang. Fokus pada perbaikan pola makan dan peningkatan aktivitas fisik. Lakukan screening ulang dalam 6-12 bulan.',
      priority: 'medium',
    });
  }

  // Stress Management (general)
  recommendations.push({
    category: 'Kesehatan Mental',
    title: 'Kelola stres',
    description:
      'Stres kronis dapat mempengaruhi kadar gula darah. Praktikkan teknik relaksasi seperti meditasi, yoga, atau hobi yang menyenangkan.',
    priority: 'medium',
  });

  // Sleep
  recommendations.push({
    category: 'Tidur',
    title: 'Tidur yang cukup',
    description:
      'Tidur 7-9 jam per malam. Kurang tidur dapat mempengaruhi metabolisme dan meningkatkan risiko diabetes.',
    priority: 'medium',
  });

  // Sort by priority
  const priorityOrder = { high: 1, medium: 2, low: 3 };
  recommendations.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);

  return recommendations;
}
