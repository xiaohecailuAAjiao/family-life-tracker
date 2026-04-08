import { DataTypes, Model, Optional } from 'sequelize'
import sequelize from '../config/database.js'
import { ExpenseCategory } from '../types/index.js'

interface ExpenseAttributes {
  id: number
  user_id: number
  amount: number
  category: ExpenseCategory
  expense_date: Date | string
  note?: string
  created_at: Date
  updated_at: Date
}

interface ExpenseCreationAttributes extends Optional<ExpenseAttributes, 'id' | 'created_at' | 'updated_at' | 'note'> {}

class Expense extends Model<ExpenseAttributes, ExpenseCreationAttributes> implements ExpenseAttributes {
  public id!: number
  public user_id!: number
  public amount!: number
  public category!: ExpenseCategory
  public expense_date!: Date | string
  public note!: string
  public readonly created_at!: Date
  public readonly updated_at!: Date
}

Expense.init(
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
    },
    amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0,
    },
    category: {
      type: DataTypes.ENUM(...Object.values(ExpenseCategory)),
      allowNull: false,
    },
    expense_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    note: {
      type: DataTypes.TEXT,
      defaultValue: '',
    },
  } as any,
  {
    sequelize,
    tableName: 'expenses',
  }
)

export default Expense
