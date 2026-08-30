import {fail, redirect} from '@sveltejs/kit';
import {db} from '$lib/db';
import {wishlist} from '$lib/db/schema';
import {eq, and} from 'drizzle-orm';
import type {RequestEvent} from '@sveltejs/kit';

export const load = async ({ locals }) => {
    if (!locals.user) {
        throw redirect(303, '/login');
    }

    const items = await db
        .select()
        .from(wishlist)
        .where(eq(wishlist.userId, locals.user.id));

    return {
        wishlist: items
    };
};

export const actions = {
    add: async ({ request, locals }: RequestEvent) => {
        if (!locals.user) {
            throw redirect(303, '/login');
        }

        const formData = await request.formData();
        const productId = formData.get('productId')?.toString();

        if (!productId) {
            return fail(400, {
                error: 'Invalid product.'
            });
        }

        const existing = await db
            .select()
            .from(wishlist)
            .where(
                and(
                    eq(wishlist.userId, locals.user.id),
                    eq(wishlist.productId, productId)
                )
            )
            .get();

        if (!existing) {
            await db.insert(wishlist).values({
                userId: locals.user.id,
                productId
            });
        }

        return { success: true };
    },

    remove: async ({ request, locals }: RequestEvent) => {
        if (!locals.user) {
            throw redirect(303, '/login');
        }

        const formData = await request.formData();
        const productId = formData.get('productId')?.toString();

        if (!productId) {
            return fail(400, {
                error: 'Invalid product.'
            });
        }

        await db
            .delete(wishlist)
            .where(
                and(
                    eq(wishlist.userId, locals.user.id),
                    eq(wishlist.productId, productId)
                )
            );

        return { success: true };
    }
};