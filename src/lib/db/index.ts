import { drizzle } from 'drizzle-orm/libsql';
import { createClient } from '@libsql/client';
import { env } from '$env/dynamic/private';

const client = createClient({
    url: env.DB_FILE_NAME!
});

export const db = drizzle(client);