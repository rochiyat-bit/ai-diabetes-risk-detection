import { DataTypes, Model, Optional } from 'sequelize';
import { getSequelize } from '../sequelize';
import type { HealthScreening as IHealthScreening } from '@/types';
import User from './User';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface HealthScreeningCreationAttributes extends Optional<IHealthScreening, 'id' | 'created_at' | 'updated_at' | 'risk_score' | 'risk_category' | 'recommendations'> {}

class HealthScreening extends Model<IHealthScreening, HealthScreeningCreationAttributes> implements IHealthScreening {
  declare id: string;
  declare user_id: string;
  declare age: number;
  declare gender: 'male' | 'female';
  declare bmi: number;
  declare waist_circumference: number;
  declare has_family_history: boolean;
  declare physical_activity: 'low' | 'medium' | 'high';
  declare diet_quality: 'poor' | 'fair' | 'good' | 'excellent';
  declare smoking_status: 'never' | 'former' | 'current';
  declare blood_pressure: 'normal' | 'elevated' | 'high';
  declare cholesterol_level: 'normal' | 'borderline' | 'high';
  declare risk_score: number;
  declare risk_category: 'low' | 'moderate' | 'high' | 'very_high';
  declare recommendations: string;
  declare created_at: Date;
  declare updated_at: Date;
  declare user?: User;
}

export function initHealthScreeningModel() {
  const sequelize = getSequelize();

  HealthScreening.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      user_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
      },
      age: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
          min: {
            args: [1],
            msg: 'Umur minimal 1 tahun',
          },
          max: {
            args: [120],
            msg: 'Umur maksimal 120 tahun',
          },
        },
      },
      gender: {
        type: DataTypes.ENUM('male', 'female'),
        allowNull: false,
      },
      bmi: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        validate: {
          min: {
            args: [10],
            msg: 'BMI minimal 10',
          },
          max: {
            args: [50],
            msg: 'BMI maksimal 50',
          },
        },
      },
      waist_circumference: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        validate: {
          min: {
            args: [40],
            msg: 'Lingkar pinggang minimal 40 cm',
          },
          max: {
            args: [200],
            msg: 'Lingkar pinggang maksimal 200 cm',
          },
        },
      },
      has_family_history: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },
      physical_activity: {
        type: DataTypes.ENUM('low', 'medium', 'high'),
        allowNull: false,
      },
      diet_quality: {
        type: DataTypes.ENUM('poor', 'fair', 'good', 'excellent'),
        allowNull: false,
      },
      smoking_status: {
        type: DataTypes.ENUM('never', 'former', 'current'),
        allowNull: false,
      },
      blood_pressure: {
        type: DataTypes.ENUM('normal', 'elevated', 'high'),
        allowNull: false,
      },
      cholesterol_level: {
        type: DataTypes.ENUM('normal', 'borderline', 'high'),
        allowNull: false,
      },
      risk_score: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        defaultValue: 0,
        validate: {
          min: {
            args: [0],
            msg: 'Risk score minimal 0',
          },
          max: {
            args: [100],
            msg: 'Risk score maksimal 100',
          },
        },
      },
      risk_category: {
        type: DataTypes.ENUM('low', 'moderate', 'high', 'very_high'),
        allowNull: false,
        defaultValue: 'low',
      },
      recommendations: {
        type: DataTypes.TEXT,
        allowNull: false,
        defaultValue: '[]',
      },
      created_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updated_at: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      tableName: 'health_screenings',
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      indexes: [
        {
          fields: ['user_id'],
        },
        {
          fields: ['risk_category'],
        },
        {
          fields: ['created_at'],
        },
      ],
    }
  );

  return HealthScreening;
}

export default HealthScreening;
