import {json} from '@sveltejs/kit';
import Stripe from 'stripe';
import {env} from '$env/dynamic/private';

import {db} from '$lib/db';
import {orders} from '$lib/db/schema';
import {eq} from 'drizzle-orm';

const stripe = new Stripe(env.STRIPE_SECRET_KEY);

export const POST = async ({ request }) => {
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
        return new Response('Missing Stripe signature', { status: 400 });
    }

    let event: Stripe.Event;

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            env.STRIPE_WEBHOOK_SECRET
        );
    } catch (error) {
        console.error('Stripe webhook verification failed:', error);

        return new Response('Webhook signature verification failed', {
            status: 400
        });
    }

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object;

        const orderId = Number(session.client_reference_id);

        if (Number.isInteger(orderId)) {
            await db
                .update(orders)
                .set({
                    status: 'paid'
                })
                .where(eq(orders.id, orderId));
        }
    }

    return json({ received: true });
};