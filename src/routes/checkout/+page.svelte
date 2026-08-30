<script lang="ts">
    import {cart} from '$lib/cart.svelte';
    import type {ActionData} from './$types';
    import {enhance} from '$app/forms';
    let {data, form}: {data: any; form: ActionData} = $props();
</script>

<h1>Checkout</h1>
{#if form?.error}
    <div class="alert alert-danger">
        {form.error}
    </div>
{/if}
{#if cart.length === 0}
    <p>Your cart is empty.</p>
{:else}
    {#each cart as item}
        <div class="mb-3">
            <h5>{item.name}</h5>
            <p>Price: €{item.price.toFixed(2)}</p>
            <p>Quantity: {item.quantity}</p>
        </div>
    {/each}
{/if}
{#if cart.length > 0}
    <h2>Shipping Information</h2>

    <form method="POST" use:enhance>
        <div class="mb-3">
            <label for="fullName" class="form-label">Full name</label>
            <input
                id="fullName"
                name="fullName"
                type="text"
                class="form-control"
            >
        </div>

        <div class="mb-3">
            <label for="address" class="form-label">Address</label>
            <input
                id="address"
                name="address"
                type="text"
                class="form-control"
            >
        </div>

        <div class="mb-3">
            <label for="city" class="form-label">City</label>
            <input
                id="city"
                name="city"
                type="text"
                class="form-control"
            >
        </div>

        <div class="mb-3">
            <label for="county" class="form-label">County</label>
            <input
                id="county"
                name="county"
                type="text"
                class="form-control"
            >
        </div>

        <div class="mb-3">
            <label for="eircode" class="form-label">Eircode</label>
            <input
                id="eircode"
                name="eircode"
                type="text"
                class="form-control"
            >
        </div>

        <div class="mb-3">
            <label for="phone" class="form-label">Phone number</label>
            <input
                id="phone"
                name="phone"
                type="tel"
                class="form-control"
            >
        </div>
        <input
            type="hidden"
            name="cart"
            value={JSON.stringify(cart)}>
        <button type="submit" class="btn btn-primary">
            Continue to payment
        </button>
    </form>
{/if}