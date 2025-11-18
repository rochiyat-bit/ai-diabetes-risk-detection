const { Sequelize } = require('sequelize');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config({ path: '.env.local' });

async function seed() {
  const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
  });

  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    // Sample users
    const users = [
      {
        id: uuidv4(),
        email: 'john.doe@example.com',
        full_name: 'John Doe',
      },
      {
        id: uuidv4(),
        email: 'jane.smith@example.com',
        full_name: 'Jane Smith',
      },
      {
        id: uuidv4(),
        email: 'ahmad.ibrahim@example.com',
        full_name: 'Ahmad Ibrahim',
      },
    ];

    // Insert users
    for (const user of users) {
      await sequelize.query(
        `INSERT INTO users (id, email, full_name, created_at, updated_at)
         VALUES (:id, :email, :full_name, NOW(), NOW())
         ON CONFLICT (email) DO NOTHING`,
        {
          replacements: user,
        }
      );
    }
    console.log(`✅ Seeded ${users.length} users`);

    // Sample health screenings
    const screenings = [
      {
        user_id: users[0].id,
        age: 45,
        gender: 'male',
        bmi: 28.5,
        waist_circumference: 95,
        has_family_history: true,
        physical_activity: 'low',
        diet_quality: 'fair',
        smoking_status: 'former',
        blood_pressure: 'elevated',
        cholesterol_level: 'borderline',
        risk_score: 65,
        risk_category: 'high',
        recommendations: JSON.stringify([
          {
            category: 'Aktivitas Fisik',
            title: 'Tingkatkan aktivitas fisik',
            description: 'Lakukan olahraga minimal 150 menit per minggu',
            priority: 'high',
          },
          {
            category: 'Diet',
            title: 'Perbaiki pola makan',
            description: 'Kurangi konsumsi gula dan karbohidrat olahan',
            priority: 'high',
          },
        ]),
      },
      {
        user_id: users[1].id,
        age: 32,
        gender: 'female',
        bmi: 22.0,
        waist_circumference: 75,
        has_family_history: false,
        physical_activity: 'high',
        diet_quality: 'excellent',
        smoking_status: 'never',
        blood_pressure: 'normal',
        cholesterol_level: 'normal',
        risk_score: 10,
        risk_category: 'low',
        recommendations: JSON.stringify([
          {
            category: 'Umum',
            title: 'Pertahankan gaya hidup sehat',
            description: 'Terus jaga pola makan dan aktivitas fisik Anda',
            priority: 'low',
          },
        ]),
      },
      {
        user_id: users[2].id,
        age: 55,
        gender: 'male',
        bmi: 31.5,
        waist_circumference: 105,
        has_family_history: true,
        physical_activity: 'low',
        diet_quality: 'poor',
        smoking_status: 'current',
        blood_pressure: 'high',
        cholesterol_level: 'high',
        risk_score: 85,
        risk_category: 'very_high',
        recommendations: JSON.stringify([
          {
            category: 'Konsultasi Medis',
            title: 'Segera konsultasi ke dokter',
            description: 'Risiko Anda sangat tinggi, perlu pemeriksaan medis menyeluruh',
            priority: 'high',
          },
          {
            category: 'Merokok',
            title: 'Berhenti merokok',
            description: 'Merokok meningkatkan risiko diabetes secara signifikan',
            priority: 'high',
          },
          {
            category: 'Berat Badan',
            title: 'Program penurunan berat badan',
            description: 'Target turunkan 5-10% dari berat badan saat ini',
            priority: 'high',
          },
        ]),
      },
    ];

    // Insert screenings
    for (const screening of screenings) {
      await sequelize.query(
        `INSERT INTO health_screenings (
          user_id, age, gender, bmi, waist_circumference, has_family_history,
          physical_activity, diet_quality, smoking_status, blood_pressure,
          cholesterol_level, risk_score, risk_category, recommendations,
          created_at, updated_at
        ) VALUES (
          :user_id, :age, :gender, :bmi, :waist_circumference, :has_family_history,
          :physical_activity, :diet_quality, :smoking_status, :blood_pressure,
          :cholesterol_level, :risk_score, :risk_category, :recommendations,
          NOW(), NOW()
        )`,
        {
          replacements: screening,
        }
      );
    }
    console.log(`✅ Seeded ${screenings.length} health screenings`);

    console.log('🎉 Seeding completed successfully!');
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

seed();
