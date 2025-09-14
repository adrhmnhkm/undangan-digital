<script>
    import { auth, db } from '$lib/firebase';
    import { collection, addDoc } from 'firebase/firestore';
    import { goto } from '$app/navigation';

    let groomName = '';
    let brideName = '';
    let eventDate = '';
    let eventLocation = '';
    let isSubmitting = false;

    async function createInvitation() {
        if (!groomName || !brideName || !eventDate || !eventLocation) {
            alert('Semua kolom harus diisi!');
            return;
        }

        isSubmitting = true;

        try {
            // Ambil ID pengguna yang sedang login
            const userId = auth.currentUser.uid;

            const docRef = await addDoc(collection(db, 'invitations'), {
                userId: userId,
                groomName: groomName,
                brideName: brideName,
                eventDate: eventDate,
                eventLocation: eventLocation,
                createdAt: new Date()
            });

            alert('Undangan berhasil dibuat! ID Undangan: ' + docRef.id);
            // Redirect ke halaman dashboard atau halaman undangan yang baru dibuat
            goto(`/undangan/${docRef.id}`);

        } catch (e) {
            console.error('Error adding document: ', e);
            alert('Terjadi kesalahan saat membuat undangan.');
        } finally {
            isSubmitting = false;
        }
    }
</script>

<main class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
    <div class="container mx-auto px-4 py-8">
        <!-- Header -->
        <div class="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div class="flex items-center justify-between">
                <div>
                    <h1 class="text-3xl font-bold text-gray-900 mb-2">Buat Undangan Baru</h1>
                    <p class="text-gray-600">Isi informasi undangan pernikahan Anda</p>
                </div>
                <a 
                    href="/dashboard"
                    class="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                    </svg>
                    Kembali ke Dashboard
                </a>
            </div>
        </div>

        <!-- Form -->
        <div class="bg-white rounded-xl shadow-lg p-8">
            <form on:submit|preventDefault={createInvitation} class="space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label for="groomName" class="block text-sm font-medium text-gray-700 mb-2">
                            Nama Pria *
                        </label>
                        <input 
                            id="groomName"
                            type="text" 
                            bind:value={groomName} 
                            required 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="Masukkan nama pria"
                            aria-describedby="groomName-help"
                        />
                        <p id="groomName-help" class="mt-1 text-sm text-gray-500">Nama lengkap calon mempelai pria</p>
                    </div>
                    
                    <div>
                        <label for="brideName" class="block text-sm font-medium text-gray-700 mb-2">
                            Nama Wanita *
                        </label>
                        <input 
                            id="brideName"
                            type="text" 
                            bind:value={brideName} 
                            required 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="Masukkan nama wanita"
                            aria-describedby="brideName-help"
                        />
                        <p id="brideName-help" class="mt-1 text-sm text-gray-500">Nama lengkap calon mempelai wanita</p>
                    </div>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label for="eventDate" class="block text-sm font-medium text-gray-700 mb-2">
                            Tanggal Acara *
                        </label>
                        <input 
                            id="eventDate"
                            type="date" 
                            bind:value={eventDate} 
                            required 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            aria-describedby="eventDate-help"
                        />
                        <p id="eventDate-help" class="mt-1 text-sm text-gray-500">Tanggal pernikahan akan dilaksanakan</p>
                    </div>
                    
                    <div>
                        <label for="eventLocation" class="block text-sm font-medium text-gray-700 mb-2">
                            Lokasi Acara *
                        </label>
                        <input 
                            id="eventLocation"
                            type="text" 
                            bind:value={eventLocation} 
                            required 
                            class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                            placeholder="Masukkan lokasi acara"
                            aria-describedby="eventLocation-help"
                        />
                        <p id="eventLocation-help" class="mt-1 text-sm text-gray-500">Tempat pernikahan akan dilaksanakan</p>
                    </div>
                </div>

                <div class="flex justify-end pt-6">
                    <button 
                        type="submit" 
                        disabled={isSubmitting}
                        class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold px-8 py-3 rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2 min-w-[200px] justify-center"
                        aria-describedby="submit-help"
                    >
                        {#if isSubmitting}
                            <div class="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            Membuat...
                        {:else}
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                            </svg>
                            Buat Undangan
                        {/if}
                    </button>
                </div>
                <p id="submit-help" class="text-sm text-gray-500 text-center">
                    * Wajib diisi. Undangan akan dibuat setelah semua kolom terisi.
                </p>
            </form>
        </div>
    </div>
</main>

