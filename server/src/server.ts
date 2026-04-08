import sequelize from './config/database.js'
import { User } from './models/index.js'
import bcrypt from 'bcryptjs'
import { config } from './config/index.js'
import app from './app.js'

const DEFAULT_USERNAME = 'admin'
const DEFAULT_PASSWORD = '123456'

async function ensureDefaultUser() {
  const existingAdmin = await User.findOne({ where: { username: DEFAULT_USERNAME } })
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, 10)
    await User.create({
      username: DEFAULT_USERNAME,
      password: hashedPassword,
      nickname: '管理员',
    })
    console.log('[Seed] 默认管理员账号已创建:', DEFAULT_USERNAME)
  }
}

async function startServer() {
  try {
    // Connect to database and sync tables
    await sequelize.authenticate()
    console.log('[DB] 数据库连接成功')

    await sequelize.sync({ alter: true })
    console.log('[DB] 数据表同步完成')

    // Ensure default admin user exists
    await ensureDefaultUser()

    // Start HTTP server
    app.listen(config.port, () => {
      console.log(`[Server] 服务已启动: http://localhost:${config.port}`)
      console.log(`[Server] 默认账号: ${DEFAULT_USERNAME} / ${DEFAULT_PASSWORD}`)
    })
  } catch (error) {
    console.error('[Server] 启动失败:', error)
    process.exit(1)
  }
}

startServer()
