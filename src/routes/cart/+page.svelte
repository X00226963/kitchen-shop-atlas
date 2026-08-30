<script lang="ts">
    import {cart, removeFromCart, increaseQuantity, decreaseQuantity} from '$lib/cart.svelte'


    let total = $derived(
        cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
    )
</script>

<div class="container mt-5">
    {#each cart as item}
    <div>
        <h3>{item.name}</h3>
        <p>Price: €{item.price}</p>
        <p>Quantity: {item.quantity}</p>
        <p>Subtotal: €{(item.price * item.quantity).toFixed(2)}</p>
        <button
    type="button"
    class="btn btn-outline-info"
    onclick={() => decreaseQuantity(item.name)}
>
    −
</button>

<span class="mx-2">{item.quantity}</span>

<button
    type="button"
    class="btn btn-outline-info"
    onclick={() => increaseQuantity(item.name)}
>
    +
</button>
        <button
    type="button"
    class="btn btn-outline-danger"
    onclick={() => removeFromCart(item.name)}
>
    Remove
</button>
    </div>
{/each}
<h2>Total: €{total.toFixed(2)}</h2>
</div>
{#if cart.length > 0}
    <a href="/checkout" class="btn btn-primary">
        Checkout
    </a>
{/if}