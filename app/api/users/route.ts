import { NextRequest, NextResponse } from 'next/server';
import { initDatabase, User } from '@/lib/db/init';
import { z } from 'zod';

const createUserSchema = z.object({
  email: z.string().email('Format email tidak valid'),
  full_name: z.string().min(3, 'Nama lengkap minimal 3 karakter'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = createUserSchema.parse(body);

    // Initialize database
    await initDatabase();

    // Find or create user
    const [user, created] = await User.findOrCreate({
      where: { email: validatedData.email },
      defaults: {
        email: validatedData.email,
        full_name: validatedData.full_name,
      },
    });

    return NextResponse.json({
      success: true,
      data: user,
      message: created ? 'User created successfully' : 'User already exists',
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
        error: error.message || 'Failed to create user',
      },
      { status: 500 }
    );
  }
}
