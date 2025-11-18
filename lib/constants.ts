// Risk Score Thresholds
export const RISK_THRESHOLDS = {
  LOW: { min: 0, max: 24, color: 'green' },
  MODERATE: { min: 25, max: 49, color: 'yellow' },
  HIGH: { min: 50, max: 74, color: 'orange' },
  VERY_HIGH: { min: 75, max: 100, color: 'red' },
} as const;

// Risk Score Weights
export const RISK_WEIGHTS = {
  AGE: { max: 15 },
  BMI: { max: 20 },
  WAIST_CIRCUMFERENCE: { max: 15 },
  FAMILY_HISTORY: { max: 20 },
  PHYSICAL_ACTIVITY: { max: 10 },
  DIET_QUALITY: { max: 10 },
  SMOKING: { max: 5 },
  BLOOD_PRESSURE: { max: 10 },
  CHOLESTEROL: { max: 10 },
} as const;

// BMI Categories (Asian Standard)
export const BMI_CATEGORIES = {
  UNDERWEIGHT: { max: 18.5 },
  NORMAL: { min: 18.5, max: 22.9 },
  OVERWEIGHT: { min: 23, max: 24.9 },
  PRE_OBESE: { min: 25, max: 29.9 },
  OBESE: { min: 30 },
} as const;

// Waist Circumference Thresholds (cm)
export const WAIST_THRESHOLDS = {
  MALE: 90,
  FEMALE: 80,
} as const;

// Form Step Labels
export const FORM_STEPS = [
  { id: 1, label: 'Data Pribadi', description: 'Informasi dasar Anda' },
  { id: 2, label: 'Data Kesehatan', description: 'Kondisi kesehatan Anda' },
  { id: 3, label: 'Gaya Hidup', description: 'Kebiasaan sehari-hari' },
] as const;

// Indonesia Diabetes Statistics (for landing page)
export const DIABETES_STATS = {
  prevalence: 10.7, // percentage
  undiagnosed: 73, // percentage
  deaths_per_year: 236000,
  total_cases: 19.5, // million
} as const;
