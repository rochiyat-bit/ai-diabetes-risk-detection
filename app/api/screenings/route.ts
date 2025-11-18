import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, User, HealthScreening } from '@/lib/db/init';
import { screeningFormSchema } from '@/lib/validations/screening';
import { calculateRiskScore } from '@/lib/utils/risk-calculator';
import { z } from 'zod';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = screeningFormSchema.parse(body);

    // Initialize database
    await initDatabase();

    // Find or create user
    const [user] = await User.findOrCreate({
      where: { email: validatedData.email },
      defaults: {
        email: validatedData.email,
        full_name: validatedData.full_name,
      },
    });

    // Calculate risk score
    const riskResult = calculateRiskScore(validatedData);

    // Create health screening
    const screening = await HealthScreening.create({
      user_id: user.id,
      age: validatedData.age,
      gender: validatedData.gender,
      bmi: validatedData.bmi,
      waist_circumference: validatedData.waist_circumference,
      has_family_history: validatedData.has_family_history,
      physical_activity: validatedData.physical_activity,
      diet_quality: validatedData.diet_quality,
      smoking_status: validatedData.smoking_status,
      blood_pressure: validatedData.blood_pressure,
      cholesterol_level: validatedData.cholesterol_level,
      risk_score: riskResult.score,
      risk_category: riskResult.category,
      recommendations: JSON.stringify(riskResult.recommendations),
    });

    // Fetch the created screening with user data
    const screeningWithUser = await HealthScreening.findByPk(screening.id, {
      include: [{ model: User, as: 'user' }],
    });

    return NextResponse.json({
      success: true,
      data: {
        ...screeningWithUser?.toJSON(),
        risk_result: riskResult,
      },
      message: 'Screening completed successfully',
    });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: 'Validation error',
          details: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to create screening',
      },
      { status: 500 }
    );
  }
}
