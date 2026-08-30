<script>
    import atlasbox from '$lib/assets/atlasbox.png'
</script>

<nav class="navbar navbar-expand-lg">
    <div class="container">
    <div class="d-flex align-items-center">
        <img src={atlasbox} class="atlasbox me-2" alt="atlas box">
        <a class="navbar-brand" href="/home">ATLAS</a>
    </div>
        <div class="navbar-nav">
            <a class="nav-link" href="/home">home</a>
            <a class="nav-link" href="/products">products</a>
            <a class="nav-link" href="/signup">sign up</a>
            <a class="nav-link" href="/wishlist">view wishlist</a>
            <a class="nav-link" href="/cart">cart</a>
            <a class="nav-link" href="/login">login</a>
        </div>
    </div>
</nav>
<style>
    .atlasbox {width: 50px;}
    .navbar {background-color: gray;}
</style>