import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const users = sqliteTable('users', {
    id: integer('id').primaryKey({ autoIncrement: true }),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    password: text('password').notNull()
});

export const sessions = sqliteTable('sessions', {
    id: text('id').primaryKey(),
    userId: integer('user_id').notNull(),
    expiresAt: integer('expires_at').notNull()
});

export const orders = sqliteTable('orders', {
    id: integer('id').primaryKey({ autoIncrement: true }),

    userId: integer('user_id').notNull(),

    total: integer('total').notNull(),

    shippingName: text('shipping_name').notNull(),
    shippingAddress: text('shipping_address').notNull(),
    shippingCity: text('shipping_city').notNull(),
    shippingCounty: text('shipping_county').notNull(),
    shippingEircode: text('shipping_eircode').notNull(),
    shippingPhone: text('shipping_phone').notNull(),

    status: text('status').notNull().default('pending'),

    createdAt: integer('created_at').notNull()
});

export const orderItems = sqliteTable('order_items', {
    id: integer('id').primaryKey({ autoIncrement: true }),

    orderId: integer('order_id').notNull(),

    productName: text('product_name').notNull(),
    price: integer('price').notNull(),
    quantity: integer('quantity').notNull()
});

export const wishlist = sqliteTable('wishlist', {
    id: integer('id').primaryKey({ autoIncrement: true }),

    userId: integer('user_id').notNull(),

    productId: text('product_id').notNull()
});