import { DataTypes, Model, Optional } from 'sequelize';
import { getSequelize } from '../sequelize';
import type { User as IUser } from '@/types';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserCreationAttributes extends Optional<IUser, 'id' | 'created_at' | 'updated_at'> {}

class User extends Model<IUser, UserCreationAttributes> implements IUser {
  declare id: string;
  declare email: string;
  declare full_name: string;
  declare created_at: Date;
  declare updated_at: Date;
}

export function initUserModel() {
  const sequelize = getSequelize();

  User.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: {
            msg: 'Format email tidak valid',
          },
        },
      },
      full_name: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: {
            args: [3, 100],
            msg: 'Nama lengkap harus antara 3-100 karakter',
          },
          notEmpty: {
            msg: 'Nama lengkap tidak boleh kosong',
          },
        },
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
      tableName: 'users',
      timestamps: true,
      underscored: true,
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      hooks: {
        beforeValidate: (user: User) => {
          // Trim whitespace
          if (user.email) user.email = user.email.trim().toLowerCase();
          if (user.full_name) user.full_name = user.full_name.trim();
        },
      },
    }
  );

  return User;
}

export default User;
