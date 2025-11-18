// Database Enums
export type Gender = 'male' | 'female';
export type PhysicalActivity = 'low' | 'medium' | 'high';
export type DietQuality = 'poor' | 'fair' | 'good' | 'excellent';
export type SmokingStatus = 'never' | 'former' | 'current';
export type BloodPressure = 'normal' | 'elevated' | 'high';
export type CholesterolLevel = 'normal' | 'borderline' | 'high';
export type RiskCategory = 'low' | 'moderate' | 'high' | 'very_high';

// Database Models
export interface User {
  id: string;
  email: string;
  full_name: string;
  created_at: Date;
  updated_at: Date;
}

export interface HealthScreening {
  id: string;
  user_id: string;
  age: number;
  gender: Gender;
  bmi: number;
  waist_circumference: number;
  has_family_history: boolean;
  physical_activity: PhysicalActivity;
  diet_quality: DietQuality;
  smoking_status: SmokingStatus;
  blood_pressure: BloodPressure;
  cholesterol_level: CholesterolLevel;
  risk_score: number;
  risk_category: RiskCategory;
  recommendations: string; // JSON string
  created_at: Date;
  updated_at: Date;
  user?: User;
}

// Form Data
export interface ScreeningFormData {
  // Step 1: Personal Data
  email: string;
  full_name: string;
  age: number;
  gender: Gender;

  // Step 2: Health Data
  weight?: number; // kg (for BMI calculation)
  height?: number; // cm (for BMI calculation)
  bmi?: number;
  waist_circumference: number;
  blood_pressure: BloodPressure;
  cholesterol_level: CholesterolLevel;

  // Step 3: Lifestyle
  has_family_history: boolean;
  physical_activity: PhysicalActivity;
  diet_quality: DietQuality;
  smoking_status: SmokingStatus;
}

// Risk Calculation
export interface RiskFactor {
  category: string;
  points: number;
  description: string;
}

export interface Recommendation {
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

export interface RiskResult {
  score: number;
  category: RiskCategory;
  factors: RiskFactor[];
  recommendations: Recommendation[];
}

// API Responses
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ScreeningStats {
  total_screenings: number;
  risk_distribution: {
    low: number;
    moderate: number;
    high: number;
    very_high: number;
  };
  average_risk_score: number;
}

// UI Components
export interface StepProps {
  formData: Partial<ScreeningFormData>;
  updateFormData: (data: Partial<ScreeningFormData>) => void;
  onNext: () => void;
  onPrev?: () => void;
}
