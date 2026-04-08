export const config = {
  port: parseInt(process.env.PORT || '3000', 10),
  jwt: {
    secret: (process.env.JWT_SECRET || 'family-life-tracker-default-secret-key') as string,
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    name: process.env.DB_NAME || 'family_life_tracker',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
  },
}
