
import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(3000),
  CORS_ORIGIN: z.string().default('*'),
  //JWT_SECRET: z.string().min(32, 'JWT_SECRET deve ter pelo menos 32 chars'),
  //JWT_EXPIRES_IN: z.string().default('15m'),
  //REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
  DATABASE_URL: z.url(),
  //AWS_REGION: z.string(),
  //AWS_ACCESS_KEY_ID: z.string(),
  //AWS_SECRET_ACCESS_KEY: z.string(),
  //S3_BUCKET: z.string(),
  //S3_PUBLIC_BASE: z.string().url()
});

export const env = envSchema.parse(process.env);
