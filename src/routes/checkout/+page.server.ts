import {fail} from '@sveltejs/kit';
import type {RequestEvent} from '@sveltejs/kit';
import {redirect} from '@sveltejs/kit';
import {products} from '$lib/products';
import {db} from '$lib/db';
import {orders, orderItems} from '$lib/db/schema';
import Stripe from 'stripe';
import { STRIPE_SECRET_KEY } from '$env/static/private';

const stripe = new Stripe(STRIPE_SECRET_KEY);

export const load = async ({ locals }: RequestEvent) => {
    if (!locals.user) {
        throw redirect(303, '/login');
    }
};
export const actions = {
    default: async ({ request, locals }: RequestEvent) => {
        if (!locals.user) {
    return fail(401, {
        error: 'You must be logged in to checkout.'
    });
}
        const formData = await request.formData();

        const fullName = formData.get('fullName')?.toString().trim() ?? '';
        const address = formData.get('address')?.toString().trim() ?? '';
        const city = formData.get('city')?.toString().trim() ?? '';
        const county = formData.get('county')?.toString().trim() ?? '';
        const eircode = formData.get('eircode')?.toString().trim() ?? '';
        const phone = formData.get('phone')?.toString().trim() ?? '';

        const cartData = formData.get('cart')?.toString() ?? '[]';

let cartItems;

try {
    cartItems = JSON.parse(cartData);
} catch {
    return fail(400, {
        error: 'Invalid cart data.'
    });
}

if (!Array.isArray(cartItems) || cartItems.length === 0) {
    return fail(400, {
        error: 'Your cart is empty.'
    });
}
for (const item of cartItems) {
    if (
        typeof item.id !== 'string' ||
        typeof item.name !== 'string' ||
        typeof item.price !== 'number' ||
        typeof item.quantity !== 'number' ||
        item.quantity < 1
    ) {
        return fail(400, {
            error: 'Invalid cart item.'
        });
    }
}
for (const item of cartItems) {
    const product = products.find(product => product.id === item.id);

    if (!product) {
        return fail(400, {
            error: 'One or more products in your cart are invalid.'
        });
    }
}
let total = 0;

for (const item of cartItems) {
    const product = products.find(product => product.id === item.id);

    if (!product) {
        return fail(400, {
            error: 'One or more products in your cart are invalid.'
        });
    }

    total += Math.round(product.price * 100) * item.quantity;
}
const order = await db
    .insert(orders)
    .values({
        userId: locals.user.id,
        total,
        shippingName: fullName,
        shippingAddress: address,
        shippingCity: city,
        shippingCounty: county,
        shippingEircode: eircode,
        shippingPhone: phone,
        status: 'pending',
        createdAt: Date.now()
    })
    .returning()
    .get();

    for (const item of cartItems) {
    const product = products.find(product => product.id === item.id);

    if (!product) {
        continue;
    }

    await db.insert(orderItems).values({
        orderId: order.id,
        productName: product.name,
        price: Math.round(product.price * 100),
        quantity: item.quantity
    });
}

        if (!fullName) {
    return fail(400, {
        error: 'Full name is required.'
    });
}

if (!address) {
    return fail(400, {
        error: 'Address is required.'
    });
}

if (!city) {
    return fail(400, {
        error: 'City is required.'
    });
}

if (!county) {
    return fail(400, {
        error: 'County is required.'
    });
}

if (!eircode) {
    return fail(400, {
        error: 'Eircode is required.'
    });
}

if (!phone) {
    return fail(400, {
        error: 'Phone number is required.'
    });
}
// Format checks
const eircodePattern = /^[A-Z0-9]{3}\s?[A-Z0-9]{4}$/i;

if (!eircodePattern.test(eircode)) {
    return fail(400, {
        error: 'Please enter a valid Eircode.'
    });
}

const phonePattern = /^[0-9+\s()-]{7,20}$/;

if (!phonePattern.test(phone)) {
    return fail(400, {
        error: 'Please enter a valid phone number.'
    });
}
// Everything passed
const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    client_reference_id: order.id.toString(),
    line_items: cartItems.map((item) => {
        const product = products.find(
            product => product.id === item.id
        );

        if (!product) {
            throw new Error('Product not found');
        }

        return {
            price_data: {
                currency: 'eur',
                product_data: {
                    name: product.name
                },
                unit_amount: Math.round(product.price * 100)
            },
            quantity: item.quantity
        };
    }),

    success_url: 'http://localhost:5173/checkout/success',
    cancel_url: 'http://localhost:5173/checkout'
});

throw redirect(303, session.url!);
    }
};