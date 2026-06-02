import dotenv from 'dotenv';
dotenv.config();

export const env = {
  port: process.env.PORT || 5000,
  dbHost: process.env.DB_HOST?.trim() || 'localhost',
  dbUser: process.env.DB_USER?.trim() || 'root',
  dbPassword: process.env.DB_PASSWORD || '',
  dbName: process.env.DB_NAME?.trim() || 'sfms',
  jwtSecret: process.env.JWT_SECRET?.trim() || 'sfms-dev-secret-key-12345',
};