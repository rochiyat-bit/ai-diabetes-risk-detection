import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, User, HealthScreening } from '@/lib/db/init';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Initialize database
    await initDatabase();

    // Find screening with user data
    const screening = await HealthScreening.findByPk(id, {
      include: [{ model: User, as: 'user' }],
    });

    if (!screening) {
      return NextResponse.json(
        {
          success: false,
          error: 'Screening not found',
        },
        { status: 404 }
      );
    }

    // Parse recommendations from JSON string
    const screeningData = screening.toJSON();
    const recommendations = JSON.parse(screeningData.recommendations);

    return NextResponse.json({
      success: true,
      data: {
        ...screeningData,
        recommendations,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch screening',
      },
      { status: 500 }
    );
  }
}
