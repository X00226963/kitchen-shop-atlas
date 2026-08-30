import {db} from '$lib/db';
import {sessions} from '$lib/db/schema';
import {eq} from 'drizzle-orm';
import {randomUUID} from 'node:crypto';

export async function createSession(userId: number) {
    const sessionId = randomUUID();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await db.insert(sessions).values({
        id: sessionId,
        userId,
        expiresAt: expiresAt.getTime()
    });

    return {
        id: sessionId,
        expiresAt
    };
}

export async function deleteSession(sessionId: string) {
    await db.delete(sessions).where(eq(sessions.id, sessionId));
}

export async function getSession(sessionId: string) {
    return await db
        .select()
        .from(sessions)
        .where(eq(sessions.id, sessionId))
        .get();
}