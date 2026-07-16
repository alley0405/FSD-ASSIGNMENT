import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { config } from 'dotenv';
import { z } from 'zod';

const findEnvFile = () => {
  let currentDir = process.cwd();

  for (let i = 0; i < 6; i += 1) {
    const candidate = resolve(currentDir, '.env');
    if (existsSync(candidate)) {
      return candidate;
    }
    currentDir = resolve(currentDir, '..');
  }

  return resolve(process.cwd(), '.env');
};

config({ path: findEnvFile() });

const schema = z.object({
  MONGO_URI: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  ACCESS_TOKEN_TTL: z.string().default('15m'),
  REFRESH_TOKEN_TTL: z.string().default('7d'),
  API_PORT: z.coerce.number().default(4000),
});

export const env = schema.parse(process.env);
