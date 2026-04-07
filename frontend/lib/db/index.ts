import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg'; // Local TCP
import { Pool as NeonPool } from '@neondatabase/serverless'; // Neon WebSockets
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;

// The "Architect" Switch: 
// If the URL contains 'neon.tech', use the Serverless Driver.
// Otherwise, use the standard PG driver for local Docker.
const isNeon = connectionString.includes('neon.tech');

const pool = isNeon
    ? new NeonPool({ connectionString })
    : new Pool({ connectionString });

export const db = drizzle(pool, { schema });