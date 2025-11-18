const { Sequelize } = require('sequelize');
require('dotenv').config({ path: '.env.local' });

async function reset() {
  const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'postgres',
    logging: console.log,
  });

  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    // Drop tables
    await sequelize.query(`DROP TABLE IF EXISTS health_screenings CASCADE;`);
    console.log('✅ Dropped health_screenings table');

    await sequelize.query(`DROP TABLE IF EXISTS users CASCADE;`);
    console.log('✅ Dropped users table');

    console.log('🎉 Database reset completed!');
    console.log('💡 Run "npm run db:migrate" to recreate tables');
  } catch (error) {
    console.error('❌ Reset failed:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

reset();
