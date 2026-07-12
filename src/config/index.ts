import bcrypt from "dotenv";
import path from "path";

bcrypt.config({ path: path.join(process.cwd(), ".env"), quiet: true });

export default {
  database_url: process.env.DATABASE_URL,
  port: process.env.PORT || 8000,
  app_url: process.env.APP_URL,
};
