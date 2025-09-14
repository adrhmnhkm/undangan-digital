<script>
    import { getDoc, doc } from 'firebase/firestore';
    import { db } from '$lib/firebase';
    import { page } from '$app/stores';
    import { onMount } from 'svelte';

    let undangan = null;
    let error = null;
    let loading = true;

    // Mengambil ID dari URL menggunakan page store
    const undanganId = $page.params.id;

    onMount(async () => {
        try {
            const docRef = doc(db, 'invitations', undanganId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                undangan = docSnap.data();
            } else {
                error = 'Undangan tidak ditemukan.';
            }
        } catch (err) {
            console.error("Error getting document:", err);
            error = 'Terjadi kesalahan saat memuat undangan.';
        } finally {
            loading = false;
        }
    });
</script>

<main>
    {#if loading}
        <p>Memuat undangan...</p>
    {:else if error}
        <p>{error}</p>
    {:else if undangan}
        <h1>{undangan.groomName} & {undangan.brideName}</h1>
        <p>Dengan hormat, kami mengundang Anda untuk hadir di hari bahagia kami.</p>
        <p><strong>Tanggal:</strong> {undangan.eventDate}</p>
        <p><strong>Lokasi:</strong> {undangan.eventLocation}</p>
    {:else}
        <p>Undangan tidak ditemukan.</p>
    {/if}
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        text-align: center;
        padding: 2rem;
        background-color: #f0f0f0;
    }
</style>