<script lang="ts">
    import { page } from '$app/state';

    let name = $state('');
    let email = $state('');
    let password = $state('');
    let confirmPassword = $state('');

    let nameError = $state('');
    let emailError = $state('');
    let passwordError = $state('');
    let confirmPasswordError = $state('');

    let signupSuccess = $state(false);


    function signup(event: SubmitEvent) {
        event.preventDefault();
        nameError = '';
        emailError = '';
        passwordError = '';
        confirmPasswordError = '';
        if (name === '') {
            nameError = 'Name is required.'
            return;
        }
        if (email === '') {
            emailError = 'Email is required.'
            return;
        }
        if (password === '') {
            passwordError = 'Password is required.'
            return;
        }
        if (password.length < 8) {
            passwordError = 'Password must be at least 8 characters.';
            return;
        }
        if (password !== confirmPassword) {
            confirmPasswordError = 'Passwords do not match.'
            return;
        }

        signupSuccess = true;
    }
    
</script>

<div class="container mt-5">
    <main>
        <h1>Sign Up</h1>
        {#if signupSuccess}
            <p class="textsuccess">Account created successfully!</p>
        {/if}
        {#if page.form?.error}
            <p class="text-danger">{page.form.error}</p>
        {/if}
        <form method="POST">
            <div class="mb-3">
                <label for="name" class="form-label">Name</label>
                <input
                    id="name"
                    name="name"
                    type="text"
                    class="form-control"
                    bind:value={name}
                >
            </div>
            {#if nameError}
                <p class="text-danger">{nameError}</p>
            {/if}

            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input
                    id="email"
                    name="email"
                    type="email"
                    class="form-control"
                    bind:value={email}
                >
            </div>
            {#if emailError}
                <p class="text-danger">{emailError}</p>
            {/if}

            <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input
                    id="password"
                    name="password"
                    type="password"
                    class="form-control"
                    bind:value={password}
                >
            </div>
            {#if passwordError}
                <p class="text-danger">{passwordError}</p>
            {/if}

            <div class="mb-3">
                <label for="confirmPassword" class="form-label">
                    Confirm Password
                </label>
                <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    class="form-control"
                    bind:value={confirmPassword}
                >
            </div>
            {#if confirmPasswordError}
                <p class="text-danger">{confirmPasswordError}</p>
            {/if}

            <button type="submit" class="btn btn-outline-info">
                Create Account
            </button>
        </form>
    </main>
</div>