<script>
    import { auth } from '$lib/firebase';
    import { createUserWithEmailAndPassword } from "firebase/auth";

    let email = '';
    let password = '';
    let error = '';

    async function handleRegister() {
        try {
            // Mereset error saat mulai mendaftar
            error = ''; 

            // Membuat user baru dengan email dan password
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);

            // Arahkan user ke halaman utama atau dashboard setelah berhasil
            console.log("Pendaftaran berhasil!", userCredential.user);
            window.location.href = '/dashboard'; // Kita akan buat halaman ini nanti
        } catch (err) {
            // Tangani kesalahan
            error = err.message;
            console.error(err);
        }
    }
</script>

<div class="flex flex-col gap-4 w-80 p-8 border border-gray-300 rounded-lg shadow-lg">
    <h1>Daftar Akun</h1>
    <form on:submit|preventDefault={handleRegister}>
        <input type="email" bind:value={email} placeholder="Email" required />
        <input type="password" bind:value={password} placeholder="Kata Sandi" required />
        <button type="submit">Daftar</button>

        {#if error}
            <p class="error">{error}</p>
        {/if}

        <p>Sudah punya akun? <a href="/login">Masuk di sini</a></p>
    </form>
</div>

<style>
    .auth-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        text-align: center;
    }
    form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 300px;
        padding: 2rem;
        border: 1px solid #ddd;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    input {
        padding: 0.75rem;
        border: 1px solid #ccc;
        border-radius: 4px;
    }
    button {
        padding: 0.75rem;
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
    .error {
        color: red;
    }
</style>