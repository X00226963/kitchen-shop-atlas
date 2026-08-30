<script lang="ts">
    import {page} from '$app/state';
    import {products} from '$lib/products';
    import {cart} from '$lib/cart.svelte'
    import {enhance} from '$app/forms';

let quantity = $state(1);

    const productId = page.params.product;
    const product = products.find(item => item.id === productId);

    function increaseQuantity() {
    quantity += 1;
}

    function decreaseQuantity() {
    if (quantity > 1) {
        quantity -= 1;
    }
}
    function addToCart() {
        if (!product) {
            return;
        }
        const existingProduct = cart.find(item => item.name === product.name)
        if (existingProduct) {
            existingProduct.quantity += quantity;
        } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity
});
    }
}
</script>

{#if product}
    <div class="container mt-5">
        <main>
            <section class="d-flex gap-3">
                <div>
                    <img
                        src={product.image}
                        class="figure-img img-fluid rounded productimage"
                        alt={product.name}
                    >
                </div>

                <div>
                    <h1>{product.name}</h1>
                    <p>{product.description}</p>
                    <p>€{product.price.toFixed(2)}</p>

                    <div>
                        <button
                            type="button"
                            class="btn btn-outline-info"
                            onclick={decreaseQuantity}
                        >
                            −
                        </button>

                        <span class="mx-2">{quantity}</span>

                        <button
                            type="button"
                            class="btn btn-outline-info"
                            onclick={increaseQuantity}
                        >
                            +
                        </button>
                    </div>

                    <button type="button" class="btn btn-outline-info btn-lg" onclick={addToCart}>
                        Add to Cart
                    </button>

                    <form method="POST" action="/wishlist?/add" use:enhance>
                        <input type="hidden" name="productId" value={product.id}>

                        <button type="submit" class="btn btn-outline-info">
                            Add to Wishlist
                        </button>
                    </form>
                </div>
            </section>
        </main>
    </div>
{:else}
    <h1>Product not found</h1>
{/if}
