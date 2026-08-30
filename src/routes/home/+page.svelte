<script lang="ts">
    let { data } = $props();
</script>

<div class="container mt-5">
<main>
<section>
    <h1 class="display-1">Atlas</h1>
    <h2>Professional Catering Equipment</h2>
    <p>High quality equipment for professional kitchens. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque dignissim laoreet elit, ac aliquam risus consequat vel. Fusce ornare, dolor nec hendrerit pretium, orci diam consectetur sapien, consectetur laoreet ligula sem nec dolor.</p>
    <h2>{#if data.user}
    <p>Welcome back, {data.user.name}!</p>
{:else}
    <p>You are not logged in.</p>
{/if}</h2>
</section>

<section>
    <form method="POST" action="/logout">
        <button type="submit" class="btn btn-outline-danger">
            Logout
        </button>
    </form>
    <a href="/login" class="btn btn-outline-primary">
    Login
    </a>
    <a href="/products" class="btn btn-outline-info btn-lg">Browse Products</a>
</section>

<section>
    <h2>featured products</h2>
    <p>remind me to put stuff here later</p>
</section>
</main>
</div>