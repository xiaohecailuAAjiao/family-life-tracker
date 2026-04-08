import { DataTypes, Model, Optional } from 'sequelize'
import sequelize from '../config/database.js'

interface UserAttributes {
  id: number
  username: string
  password: string
  nickname?: string
  avatar?: string
  created_at: Date
  updated_at: Date
}

interface UserCreationAttributes extends Optional<UserAttributes, 'id' | 'created_at' | 'updated_at' | 'nickname' | 'avatar'> {}

class User extends Model<UserAttributes, UserCreationAttributes> implements UserAttributes {
  public id!: number
  public username!: string
  public password!: string
  public nickname!: string
  public avatar!: string
  public readonly created_at!: Date
  public readonly updated_at!: Date

  public toJSON() {
    const values = { ...this.get() }
    delete values.password
    return values
  }
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    username: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    nickname: {
      type: DataTypes.STRING(50),
      defaultValue: '',
    },
    avatar: {
      type: DataTypes.STRING(255),
      defaultValue: '',
    },
  } as any,
  {
    sequelize,
    tableName: 'users',
  }
)

export default User
