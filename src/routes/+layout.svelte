
<script>
	import favicon from '$lib/assets/favicon.svg';
	import 'bootstrap/dist/css/bootstrap.min.css';
	import Navbar from "$lib/components/navbar.svelte";
	let { children } = $props();
</script>

<Navbar />


<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

<style>
	:global(body) {background-color: slategrey;}
</style>