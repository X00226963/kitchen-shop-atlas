<script lang="ts">
    import {products} from '$lib/products';
    import {enhance} from '$app/forms';
    import {cart} from '$lib/cart.svelte'

    let {data} = $props();

    let wishlistProducts = $derived(
        products.filter(product =>
            data.wishlist.some(item => item.productId === product.id)
        )
    );
    function addToCart(product: typeof products[number]) {
    const existingProduct = cart.find(item => item.name === product.name);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        });
    }
}
</script>

<div class="container mt-5">
    <h1>My Wishlist</h1>

    {#if wishlistProducts.length > 0}
        <div class="d-flex flex-wrap gap-3">
            {#each wishlistProducts as product}
                <figure>
                    <img
                        src={product.image}
                        class="figure-img img-fluid rounded productimage"
                        alt={product.name}>
                    
                    <p>€{product.price.toFixed(2)}</p>

                    <form method="POST" action="?/remove" use:enhance>
    <input type="hidden" name="productId" value={product.id}>

    <button type="submit" class="btn btn-danger">
        Remove
    </button>
</form>

    <button
    type="button"
    class="btn btn-outline-info btn-lg"
    onclick={() => addToCart(product)}
>
    Add to Cart
    </button>
                    <figcaption>{product.name}</figcaption>
                </figure>
            {/each}
        </div>
    {:else}
        <p>Your wishlist is currently empty.</p>
    {/if}
</div>

<style>
    .productimage {
        width: 150px;
        height: 150px;
    }
</style>