import {fail} from '@sveltejs/kit';
import {db} from '$lib/db';
import {users} from '$lib/db/schema';
import argon2 from 'argon2';

export const actions = {
    default: async ({ request }) => {
        const formData = await request.formData();

        const name = formData.get('name')?.toString() ?? '';
        const email = formData.get('email')?.toString() ?? '';
        const password = formData.get('password')?.toString() ?? '';
        const confirmPassword = formData.get('confirmPassword')?.toString() ?? '';

        if (!name) {
            return fail(400, {
                error: 'Name is required.'
            });
        }

        if (!email) {
            return fail(400, {
                error: 'Email is required.'
            });
        }

        if (!password) {
            return fail(400, {
                error: 'Password is required.'
            });
        }

        if (password.length < 8) {
            return fail(400, {
                error: 'Password must be at least 8 characters.'
            });
        }

        if (password !== confirmPassword) {
            return fail(400, {
                error: 'Passwords do not match.'
            });
        }
        const passwordHash = await argon2.hash(password);
        try {
    await db.insert(users).values({
        name,
        email,
        password: passwordHash
    });
} catch (error) {
    return fail(400, {
        error: 'An account with that email already exists.'
    });
}
        return { success: true };
    }
};