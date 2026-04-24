import dotenv from "dotenv";
dotenv.config();

export const envConfig = {
  PORT: process.env.PORT || 5000,
  AWS_ACCESS_KEY: process.env.AWS_ACCESS_KEY,
  AWS_SECRET_KEY: process.env.AWS_SECRET_KEY,
  AWS_REGION: process.env.AWS_REGION,
  S3_BUCKET_NAME: process.env.S3_BUCKET_NAME,
  databaseUrl: process.env.DATABASE_URL,
};