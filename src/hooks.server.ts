import type {Handle} from '@sveltejs/kit';
import {eq} from 'drizzle-orm';

import {getSession} from '$lib/server/session';
import {db} from '$lib/db';
import {users} from '$lib/db/schema';

export const handle: Handle = async ({ event, resolve }) => {
    const sessionId = event.cookies.get('session');

    if (sessionId) {
        const session = await getSession(sessionId);

        if (session) {
    const user = await db
        .select({
            id: users.id,
            name: users.name,
            email: users.email
        })
        .from(users)
        .where(eq(users.id, session.userId))
        .get();

    if (user) {
        event.locals.user = user;
    }
}
    }

    return resolve(event);
};