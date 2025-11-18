import type { RiskResult, RiskFactor, RiskCategory } from '@/types';
import type { ScreeningFormData } from '@/lib/validations/screening';
import { RISK_WEIGHTS, WAIST_THRESHOLDS } from '@/lib/constants';
import { generateRecommendations as generateRecs } from './recommendations';

export function calculateRiskScore(data: ScreeningFormData): RiskResult {
  let score = 0;
  const factors: RiskFactor[] = [];

  // Age (max 15 points)
  if (data.age >= 45) {
    score += 15;
    factors.push({
      category: 'Usia',
      points: 15,
      description: 'Usia ≥45 tahun meningkatkan risiko diabetes',
    });
  } else if (data.age >= 35) {
    score += 10;
    factors.push({
      category: 'Usia',
      points: 10,
      description: 'Usia 35-44 tahun memiliki risiko sedang',
    });
  } else if (data.age >= 25) {
    score += 5;
    factors.push({
      category: 'Usia',
      points: 5,
      description: 'Usia 25-34 tahun mulai perlu waspada',
    });
  }

  // BMI (max 20 points)
  if (data.bmi >= 30) {
    score += 20;
    factors.push({
      category: 'BMI',
      points: 20,
      description: `BMI ${data.bmi.toFixed(1)} - Obesitas (risiko sangat tinggi)`,
    });
  } else if (data.bmi >= 25) {
    score += 15;
    factors.push({
      category: 'BMI',
      points: 15,
      description: `BMI ${data.bmi.toFixed(1)} - Kelebihan berat badan`,
    });
  } else if (data.bmi >= 23) {
    score += 10;
    factors.push({
      category: 'BMI',
      points: 10,
      description: `BMI ${data.bmi.toFixed(1)} - Berat badan tinggi (standar Asia)`,
    });
  }

  // Waist Circumference (max 15 points)
  const waistLimit = data.gender === 'male' ? WAIST_THRESHOLDS.MALE : WAIST_THRESHOLDS.FEMALE;
  if (data.waist_circumference >= waistLimit) {
    score += 15;
    factors.push({
      category: 'Lingkar Pinggang',
      points: 15,
      description: `${data.waist_circumference} cm - Melebihi batas normal (${waistLimit} cm untuk ${data.gender === 'male' ? 'pria' : 'wanita'})`,
    });
  }

  // Family History (max 20 points)
  if (data.has_family_history) {
    score += 20;
    factors.push({
      category: 'Riwayat Keluarga',
      points: 20,
      description: 'Ada riwayat diabetes dalam keluarga',
    });
  }

  // Physical Activity (max 10 points)
  if (data.physical_activity === 'low') {
    score += 10;
    factors.push({
      category: 'Aktivitas Fisik',
      points: 10,
      description: 'Aktivitas fisik rendah',
    });
  } else if (data.physical_activity === 'medium') {
    score += 5;
    factors.push({
      category: 'Aktivitas Fisik',
      points: 5,
      description: 'Aktivitas fisik sedang',
    });
  }

  // Diet Quality (max 10 points)
  if (data.diet_quality === 'poor') {
    score += 10;
    factors.push({
      category: 'Kualitas Diet',
      points: 10,
      description: 'Kualitas diet buruk',
    });
  } else if (data.diet_quality === 'fair') {
    score += 6;
    factors.push({
      category: 'Kualitas Diet',
      points: 6,
      description: 'Kualitas diet cukup',
    });
  } else if (data.diet_quality === 'good') {
    score += 3;
    factors.push({
      category: 'Kualitas Diet',
      points: 3,
      description: 'Kualitas diet baik',
    });
  }

  // Smoking (max 5 points)
  if (data.smoking_status === 'current') {
    score += 5;
    factors.push({
      category: 'Merokok',
      points: 5,
      description: 'Perokok aktif',
    });
  } else if (data.smoking_status === 'former') {
    score += 2;
    factors.push({
      category: 'Merokok',
      points: 2,
      description: 'Mantan perokok',
    });
  }

  // Blood Pressure (max 10 points)
  if (data.blood_pressure === 'high') {
    score += 10;
    factors.push({
      category: 'Tekanan Darah',
      points: 10,
      description: 'Tekanan darah tinggi',
    });
  } else if (data.blood_pressure === 'elevated') {
    score += 6;
    factors.push({
      category: 'Tekanan Darah',
      points: 6,
      description: 'Tekanan darah sedikit tinggi',
    });
  }

  // Cholesterol (max 10 points)
  if (data.cholesterol_level === 'high') {
    score += 10;
    factors.push({
      category: 'Kolesterol',
      points: 10,
      description: 'Kolesterol tinggi',
    });
  } else if (data.cholesterol_level === 'borderline') {
    score += 6;
    factors.push({
      category: 'Kolesterol',
      points: 6,
      description: 'Kolesterol borderline',
    });
  }

  // Determine category
  const category = determineRiskCategory(score);

  // Generate recommendations
  const recommendations = generateRecs(data, factors, category);

  return {
    score: Math.round(score),
    category,
    factors,
    recommendations,
  };
}

function determineRiskCategory(score: number): RiskCategory {
  if (score >= 75) return 'very_high';
  if (score >= 50) return 'high';
  if (score >= 25) return 'moderate';
  return 'low';
}
