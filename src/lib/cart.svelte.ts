export type CartItem = {
    id: string;
    name: string;
    price: number;
    quantity: number;
};

export const cart = $state<CartItem[]>([]);

export function removeFromCart(name: string) {
    const index = cart.findIndex(item => item.name === name);

    if (index !== -1) {
        cart.splice(index, 1);
    }
}

export function increaseQuantity(name: string) {
    const item = cart.find(item => item.name === name);

    if (item) {
        item.quantity += 1;
    }
}

export function decreaseQuantity(name: string) {
    const item = cart.find(item => item.name === name);

    if (item && item.quantity > 1) {
        item.quantity -= 1;
    }
}