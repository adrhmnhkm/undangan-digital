<script>
    import { auth } from '$lib/firebase';
    import { signInWithEmailAndPassword } from "firebase/auth";

    let email = '';
    let password = '';
    let error = '';

    async function handleLogin() {
        try {
            error = '';
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            console.log("Login berhasil!", userCredential.user);
            window.location.href = '/dashboard'; // Kita akan buat halaman ini nanti
        } catch (err) {
            error = err.message;
            console.error(err);
        }
    }
</script>

<div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="max-w-md w-full bg-white rounded-lg shadow-md p-6">
        <h1 class="text-2xl font-bold text-center mb-6">Masuk Akun</h1>
        <form on:submit|preventDefault={handleLogin} class="space-y-4">
            <input 
                type="email" 
                bind:value={email} 
                placeholder="Email" 
                required 
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input 
                type="password" 
                bind:value={password} 
                placeholder="Kata Sandi" 
                required 
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button 
                type="submit" 
                class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-200"
            >
                Masuk
            </button>

            {#if error}
                <p class="text-red-600 text-sm text-center">{error}</p>
            {/if}

            <p class="text-center text-sm text-gray-600">
                Belum punya akun? 
                <a href="/register" class="text-blue-600 hover:text-blue-800 font-medium">Daftar di sini</a>
            </p>
        </form>
    </div>
</div>

