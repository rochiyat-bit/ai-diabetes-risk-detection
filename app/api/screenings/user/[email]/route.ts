import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, User, HealthScreening } from '@/lib/db/init';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ email: string }> }
) {
  try {
    const { email } = await params;

    // Initialize database
    await initDatabase();

    // Find user by email
    const user = await User.findOne({
      where: { email: decodeURIComponent(email) },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          error: 'User not found',
        },
        { status: 404 }
      );
    }

    // Find all screenings for this user
    const screenings = await HealthScreening.findAll({
      where: { user_id: user.id },
      include: [{ model: User, as: 'user' }],
      order: [['created_at', 'DESC']],
    });

    // Parse recommendations for each screening
    const screeningsData = screenings.map((screening) => {
      const data = screening.toJSON();
      return {
        ...data,
        recommendations: JSON.parse(data.recommendations),
      };
    });

    return NextResponse.json({
      success: true,
      data: screeningsData,
    });
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch screenings',
      },
      { status: 500 }
    );
  }
}
