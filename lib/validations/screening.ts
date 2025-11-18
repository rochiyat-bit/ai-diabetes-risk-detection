import { z } from 'zod';

// Step 1: Personal Data Validation
export const step1Schema = z.object({
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid')
    .toLowerCase(),
  full_name: z
    .string()
    .min(3, 'Nama lengkap minimal 3 karakter')
    .max(100, 'Nama lengkap maksimal 100 karakter')
    .trim(),
  age: z
    .number()
    .min(1, 'Umur minimal 1 tahun')
    .max(120, 'Umur maksimal 120 tahun')
    .int('Umur harus berupa angka bulat'),
  gender: z.enum(['male', 'female'], {
    errorMap: () => ({ message: 'Pilih jenis kelamin' }),
  }),
});

// Step 2: Health Data Validation
export const step2Schema = z.object({
  weight: z
    .number()
    .min(20, 'Berat badan minimal 20 kg')
    .max(300, 'Berat badan maksimal 300 kg')
    .optional(),
  height: z
    .number()
    .min(100, 'Tinggi badan minimal 100 cm')
    .max(250, 'Tinggi badan maksimal 250 cm')
    .optional(),
  bmi: z
    .number()
    .min(10, 'BMI minimal 10')
    .max(50, 'BMI maksimal 50'),
  waist_circumference: z
    .number()
    .min(40, 'Lingkar pinggang minimal 40 cm')
    .max(200, 'Lingkar pinggang maksimal 200 cm'),
  blood_pressure: z.enum(['normal', 'elevated', 'high'], {
    errorMap: () => ({ message: 'Pilih status tekanan darah' }),
  }),
  cholesterol_level: z.enum(['normal', 'borderline', 'high'], {
    errorMap: () => ({ message: 'Pilih tingkat kolesterol' }),
  }),
});

// Step 3: Lifestyle Validation
export const step3Schema = z.object({
  has_family_history: z.boolean({
    errorMap: () => ({ message: 'Pilih riwayat keluarga' }),
  }),
  physical_activity: z.enum(['low', 'medium', 'high'], {
    errorMap: () => ({ message: 'Pilih tingkat aktivitas fisik' }),
  }),
  diet_quality: z.enum(['poor', 'fair', 'good', 'excellent'], {
    errorMap: () => ({ message: 'Pilih kualitas diet' }),
  }),
  smoking_status: z.enum(['never', 'former', 'current'], {
    errorMap: () => ({ message: 'Pilih status merokok' }),
  }),
});

// Complete form validation
export const screeningFormSchema = z.object({
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid')
    .toLowerCase(),
  full_name: z
    .string()
    .min(3, 'Nama lengkap minimal 3 karakter')
    .max(100, 'Nama lengkap maksimal 100 karakter')
    .trim(),
  age: z
    .number()
    .min(1, 'Umur minimal 1 tahun')
    .max(120, 'Umur maksimal 120 tahun')
    .int('Umur harus berupa angka bulat'),
  gender: z.enum(['male', 'female']),
  bmi: z
    .number()
    .min(10, 'BMI minimal 10')
    .max(50, 'BMI maksimal 50'),
  waist_circumference: z
    .number()
    .min(40, 'Lingkar pinggang minimal 40 cm')
    .max(200, 'Lingkar pinggang maksimal 200 cm'),
  has_family_history: z.boolean(),
  physical_activity: z.enum(['low', 'medium', 'high']),
  diet_quality: z.enum(['poor', 'fair', 'good', 'excellent']),
  smoking_status: z.enum(['never', 'former', 'current']),
  blood_pressure: z.enum(['normal', 'elevated', 'high']),
  cholesterol_level: z.enum(['normal', 'borderline', 'high']),
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
export type ScreeningFormData = z.infer<typeof screeningFormSchema>;
