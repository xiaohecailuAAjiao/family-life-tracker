import User from './User.model.js'
import Expense from './Expense.model.js'

// Define associations
User.hasMany(Expense, { foreignKey: 'user_id', as: 'expenses' })
Expense.belongsTo(User, { foreignKey: 'user_id', as: 'user' })

export { User, Expense }
