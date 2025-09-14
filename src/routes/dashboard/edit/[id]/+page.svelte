<!-- src/routes/dashboard/edit/[id]/+page.svelte -->
<script>
    import { auth, db } from '$lib/firebase';
    import { getDoc, doc, updateDoc } from 'firebase/firestore';
    import { goto } from '$app/navigation';
    import { page } from '$app/stores';
    import { onMount } from 'svelte';
    // Import Template untuk Preview (opsional)
    import Template1 from '$lib/components/Template1.svelte';

    let groomName = '';
    let brideName = '';
    let eventDate = '';
    let eventLocation = '';
    let isSubmitting = false;
    let invitationId = $page.params.id;
    let invitationData = null; // Tambahkan variabel ini untuk data undangan

    onMount(async () => {
        try {
            const docRef = doc(db, 'invitations', invitationId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists() && docSnap.data().userId === auth.currentUser.uid) {
                const data = docSnap.data();
                groomName = data.groomName;
                brideName = data.brideName;
                eventDate = data.eventDate;
                eventLocation = data.eventLocation;
                invitationData = data; // Simpan data untuk preview
            } else {
                goto('/dashboard');
            }
        } catch (e) {
            console.error("Error fetching document:", e);
            goto('/dashboard');
        }
    });

    async function updateInvitation() {
        if (!groomName || !brideName || !eventDate || !eventLocation) {
            alert('Semua kolom harus diisi!');
            return;
        }

        isSubmitting = true;
        try {
            const docRef = doc(db, 'invitations', invitationId);
            await updateDoc(docRef, {
                groomName,
                brideName,
                eventDate,
                eventLocation
            });
            alert('Undangan berhasil diperbarui!');
            goto('/dashboard');
        } catch (e) {
            console.error('Error updating document:', e);
            alert('Terjadi kesalahan saat memperbarui undangan.');
        } finally {
            isSubmitting = false;
        }
    }
</script>

<!-- Background dengan gradient yang elegan -->
<div class="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
    <!-- Header dengan breadcrumb -->
    <div class="bg-white/80 backdrop-blur-sm border-b border-rose-200/50 sticky top-0 z-10">
        <div class="max-w-7xl mx-auto px-6 py-4">
            <div class="flex items-center gap-3 text-sm text-gray-600">
                <a href="/dashboard" class="hover:text-rose-600 transition-colors">Dashboard</a>
                <span class="text-gray-400">›</span>
                <span class="text-rose-600 font-medium">Edit Undangan</span>
            </div>
        </div>
    </div>

    <div class="max-w-7xl mx-auto px-6 py-8">
        <div class="flex flex-col xl:flex-row gap-8">
            <!-- Bagian Kiri: Formulir Edit -->
            <main class="w-full xl:w-1/2">
                <div class="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 overflow-hidden">
                    <!-- Header Form -->
                    <div class="bg-gradient-to-r from-rose-500 to-pink-500 px-8 py-6">
                        <h1 class="text-2xl font-bold text-white flex items-center gap-3">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                            </svg>
                            Edit Undangan Pernikahan
                        </h1>
                        <p class="text-rose-100 mt-2">Ubah detail undangan pernikahan Anda</p>
                    </div>

                    <!-- Form Content -->
                    <form on:submit|preventDefault={updateInvitation} class="p-8 space-y-6">
                        <!-- Nama Pria -->
                        <div class="space-y-2">
                            <label for="groomName" class="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <svg class="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Nama Pria
                            </label>
                            <input 
                                type="text" 
                                id="groomName" 
                                bind:value={groomName} 
                                required 
                                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm" 
                                placeholder="Masukkan nama pria"
                            />
                        </div>
                        
                        <!-- Nama Wanita -->
                        <div class="space-y-2">
                            <label for="brideName" class="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <svg class="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                                </svg>
                                Nama Wanita
                            </label>
                            <input 
                                type="text" 
                                id="brideName" 
                                bind:value={brideName} 
                                required 
                                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm" 
                                placeholder="Masukkan nama wanita"
                            />
                        </div>
                        
                        <!-- Tanggal Acara -->
                        <div class="space-y-2">
                            <label for="eventDate" class="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <svg class="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                </svg>
                                Tanggal Acara
                            </label>
                            <input 
                                type="date" 
                                id="eventDate" 
                                bind:value={eventDate} 
                                required 
                                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm" 
                            />
                        </div>
                        
                        <!-- Lokasi Acara -->
                        <div class="space-y-2">
                            <label for="eventLocation" class="text-sm font-semibold text-gray-700 flex items-center gap-2">
                                <svg class="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                </svg>
                                Lokasi Acara
                            </label>
                            <input 
                                type="text" 
                                id="eventLocation" 
                                bind:value={eventLocation} 
                                required 
                                class="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200 bg-white/80 backdrop-blur-sm" 
                                placeholder="Masukkan lokasi acara"
                            />
                        </div>

                        <!-- Submit Button -->
                        <div class="pt-4">
                            <button 
                                type="submit" 
                                disabled={isSubmitting} 
                                class="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 disabled:from-gray-400 disabled:to-gray-500 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                            >
                                {#if isSubmitting}
                                    <svg class="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Memperbarui...
                                {:else}
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    Perbarui Undangan
                                {/if}
                            </button>
                        </div>
                    </form>
                </div>
            </main>

            <!-- Bagian Kanan: Preview Undangan -->
            <aside class="w-full xl:w-1/2">
                <div class="sticky top-24">
                    <div class="bg-white/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/50 p-6">
                        <div class="flex items-center gap-3 mb-6">
                            <svg class="w-6 h-6 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                            </svg>
                            <h2 class="text-xl font-bold text-gray-800">Preview Undangan</h2>
                        </div>
                        
                        <div class="bg-white rounded-xl shadow-lg overflow-hidden">
                            {#if invitationData}
                                <Template1 undangan={{ ...invitationData, groomName, brideName, eventDate, eventLocation }} />
                            {:else}
                                <div class="p-8 text-center">
                                    <svg class="w-12 h-12 text-gray-400 mx-auto mb-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path>
                                    </svg>
                                    <p class="text-gray-500">Memuat preview...</p>
                                </div>
                            {/if}
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    </div>
</div>