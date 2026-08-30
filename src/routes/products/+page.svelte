<script>

    import {products} from '$lib/products';

    let searchTerm = $state('');
    let selectedCategory = $state('All');
    let sortOrder = $state('default');
let filteredProducts = $derived(
    [...products]
        .filter(product =>
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            (selectedCategory === 'All' || product.category === selectedCategory)
        )
        .sort((a, b) => {
            if (sortOrder === 'price-low') {
                return a.price - b.price;
            }

            if (sortOrder === 'price-high') {
                return b.price - a.price;
            }

            return 0;
        })
);

</script>
<div class="container mt-5">
    <main>
        <section>
            <h1>Our Products</h1>
        </section>

        <section>
            <h2>{selectedCategory} Products</h2>
        </section>
        <div>Search: <input
    type="text"
    placeholder="Search products..."
    bind:value={searchTerm}>
    <p>Searching for: {searchTerm}</p>
</div>
        <div><label for="category">Category:</label>

        <select id="category" bind:value={selectedCategory}>
            <option value="All">All</option>
            <option value="Preparation">Preparation</option>
            <option value="Cooking">Cooking</option>
            <option value="Cookware">Cookware</option>
            <option value="Beverage">Beverage</option>
        </select>
        </div>
        <label for="sort">Sort by:</label>

        <select id="sort" bind:value={sortOrder}>
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
        </select>

        <div class="d-flex flex-wrap gap-3">
        {#if filteredProducts.length > 0}
            {#each filteredProducts as product}
            <figure>
                <a href={`/products/${product.id}`}>
                    <img src={product.image} class="figure-img img-fluid rounded productimage" alt={product.image}>
                </a>
                <figcaption>{product.name}</figcaption>
            </figure>
            
            {/each}
            {:else}
            <p>No products found.</p>
            {/if}
        </div>

    </main>
</div>

<style>
    .productimage {width: 150px; height: 150px;}
</style>