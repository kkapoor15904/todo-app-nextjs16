import { config } from 'dotenv';
import { defineConfig } from 'drizzle-kit';

// Load environment variables
config();

export default defineConfig({
    schema: './db/schema.ts',
    out: './db/migrations',
    verbose: true,
    strict: true,
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL!,
    },
});
