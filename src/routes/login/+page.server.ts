import { fail, redirect } from '@sveltejs/kit';
import type { RequestEvent } from '@sveltejs/kit';
import argon2 from 'argon2';
import { eq } from 'drizzle-orm';

import { db } from '$lib/db';
import { users } from '$lib/db/schema';
import { createSession } from '$lib/server/session';

export const actions = {
    default: async ({ request, cookies }: RequestEvent) => {
        const formData = await request.formData();

        const email = formData.get('email')?.toString() ?? '';
        const password = formData.get('password')?.toString() ?? '';

        if (!email || !password) {
            return fail(400, {
                error: 'Email and password are required.'
            });
        }

        const user = await db
            .select()
            .from(users)
            .where(eq(users.email, email))
            .get();

        if (!user) {
            return fail(400, {
                error: 'Invalid email or password.'
            });
        }

        const validPassword = await argon2.verify(
            user.password,
            password
        );

        if (!validPassword) {
            return fail(400, {
                error: 'Invalid email or password.'
            });
        }

        const session = await createSession(user.id);

        cookies.set('session', session.id, {
            path: '/',
            expires: session.expiresAt,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax'
        });

        throw redirect(303, '/home');
    }
};