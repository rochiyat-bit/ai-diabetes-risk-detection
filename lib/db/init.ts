import { getSequelize } from './sequelize';
import { initUserModel } from './models/User';
import { initHealthScreeningModel } from './models/HealthScreening';
import User from './models/User';
import HealthScreening from './models/HealthScreening';

let isInitialized = false;

export async function initDatabase(): Promise<void> {
  if (isInitialized) {
    return;
  }

  try {
    const sequelize = getSequelize();

    // Initialize models
    initUserModel();
    initHealthScreeningModel();

    // Define associations
    User.hasMany(HealthScreening, {
      foreignKey: 'user_id',
      as: 'screenings',
    });

    HealthScreening.belongsTo(User, {
      foreignKey: 'user_id',
      as: 'user',
    });

    // Sync database (only in development)
    if (process.env.NODE_ENV === 'development') {
      await sequelize.sync({ alter: true });
      console.log('✅ Database synchronized');
    }

    isInitialized = true;
    console.log('✅ Database initialized successfully');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
    throw error;
  }
}

export { User, HealthScreening };
