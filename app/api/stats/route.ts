import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, HealthScreening } from '@/lib/db/init';
import { Op } from 'sequelize';

export async function GET(request: NextRequest) {
  try {
    // Initialize database
    await initDatabase();

    // Get total screenings
    const totalScreenings = await HealthScreening.count();

    // Get risk distribution
    const lowCount = await HealthScreening.count({
      where: { risk_category: 'low' },
    });
    const moderateCount = await HealthScreening.count({
      where: { risk_category: 'moderate' },
    });
    const highCount = await HealthScreening.count({
      where: { risk_category: 'high' },
    });
    const veryHighCount = await HealthScreening.count({
      where: { risk_category: 'very_high' },
    });

    // Calculate average risk score
    const screenings = await HealthScreening.findAll({
      attributes: ['risk_score'],
    });

    const averageRiskScore =
      screenings.length > 0
        ? screenings.reduce((sum, s) => sum + parseFloat(s.risk_score.toString()), 0) /
          screenings.length
        : 0;

    return NextResponse.json({
      success: true,
      data: {
        total_screenings: totalScreenings,
        risk_distribution: {
          low: lowCount,
          moderate: moderateCount,
          high: highCount,
          very_high: veryHighCount,
        },
        average_risk_score: Math.round(averageRiskScore * 10) / 10,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch statistics',
      },
      { status: 500 }
    );
  }
}
