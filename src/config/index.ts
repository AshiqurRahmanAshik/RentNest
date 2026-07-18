import bcrypt from 'dotenv';
import path from 'path';

bcrypt.config({ path: path.join(process.cwd(), '.env'), quiet: true });

export default {
  database_url: process.env.DATABASE_URL,
  port: process.env.PORT || 8000,
  app_url: process.env.APP_URL,
  bcrypt_salt_round: process.env.BCRYPT_SALT_ROUND || 12,
  jwt_access_secret: process.env.JWT_ACCESS_SECRET!,
  jwt_refresh_secret: process.env.JWT_REFRESH_SECRET!,
  jwt_access_expires_in: process.env.JWT_ACCESS_EXPIRES_IN!,
  jwt_refresh_expires_in: process.env.JWT_REFRESH_EXPIRES_IN!,
};
