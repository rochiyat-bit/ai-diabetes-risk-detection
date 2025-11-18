const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config({ path: '.env.local' });

async function migrate() {
  const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: console.log,
  });

  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    // Create users table
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(255) NOT NULL UNIQUE,
        full_name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
    console.log('✅ Created users table');

    // Create health_screenings table
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS health_screenings (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
        age INTEGER NOT NULL CHECK (age >= 1 AND age <= 120),
        gender VARCHAR(10) NOT NULL CHECK (gender IN ('male', 'female')),
        bmi DECIMAL(5,2) NOT NULL CHECK (bmi >= 10 AND bmi <= 50),
        waist_circumference DECIMAL(5,2) NOT NULL CHECK (waist_circumference >= 40 AND waist_circumference <= 200),
        has_family_history BOOLEAN NOT NULL DEFAULT FALSE,
        physical_activity VARCHAR(10) NOT NULL CHECK (physical_activity IN ('low', 'medium', 'high')),
        diet_quality VARCHAR(15) NOT NULL CHECK (diet_quality IN ('poor', 'fair', 'good', 'excellent')),
        smoking_status VARCHAR(15) NOT NULL CHECK (smoking_status IN ('never', 'former', 'current')),
        blood_pressure VARCHAR(15) NOT NULL CHECK (blood_pressure IN ('normal', 'elevated', 'high')),
        cholesterol_level VARCHAR(15) NOT NULL CHECK (cholesterol_level IN ('normal', 'borderline', 'high')),
        risk_score DECIMAL(5,2) NOT NULL DEFAULT 0 CHECK (risk_score >= 0 AND risk_score <= 100),
        risk_category VARCHAR(15) NOT NULL DEFAULT 'low' CHECK (risk_category IN ('low', 'moderate', 'high', 'very_high')),
        recommendations TEXT NOT NULL DEFAULT '[]',
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );
    `);
    console.log('✅ Created health_screenings table');

    // Create indexes
    await sequelize.query(`
      CREATE INDEX IF NOT EXISTS idx_health_screenings_user_id ON health_screenings(user_id);
      CREATE INDEX IF NOT EXISTS idx_health_screenings_risk_category ON health_screenings(risk_category);
      CREATE INDEX IF NOT EXISTS idx_health_screenings_created_at ON health_screenings(created_at);
    `);
    console.log('✅ Created indexes');

    console.log('🎉 Migration completed successfully!');
  } catch (error) {
    console.error('❌ Migration failed:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

migrate();
