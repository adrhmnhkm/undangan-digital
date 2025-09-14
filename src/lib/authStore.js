// src/lib/authStore.js
import { writable } from 'svelte/store';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase'; // Gunakan jalur relatif yang benar

// Membuat store yang dapat ditulis (writable)
export const user = writable(null);

// Memantau perubahan status autentikasi
// Ini akan dieksekusi setiap kali status login berubah
onAuthStateChanged(auth, (authUser) => {
    // Mengupdate store dengan data pengguna atau null
    user.set(authUser);
});