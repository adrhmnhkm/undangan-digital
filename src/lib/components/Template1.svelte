<script>
    export let undangan;

    const eventDate = new Date(undangan.eventDate);
    const hari = eventDate.toLocaleDateString('id-ID', { weekday: 'long' });
    const bulan = eventDate.toLocaleDateString('id-ID', { month: 'long' }).toUpperCase();
    const tanggal = eventDate.getDate();
    const tahun = eventDate.getFullYear();
</script>

<div class="flex flex-col items-center justify-center w-full max-w-sm mx-auto p-6 text-center text-brown-900 font-serif">
    <div class="relative z-10 pt-8">
        <h2 class="text-3xl font-normal">{hari}</h2>
        <h3 class="text-xl font-normal mt-1 mb-2">{bulan}</h3>
        <p class="text-6xl font-bold">{tanggal}</p>
        <p class="text-2xl">{tahun}</p>
        <p class="text-base mt-2">Pukul {undangan.eventTime || '18.30 - 20.30'}</p>

        <h4 class="italic mt-6 text-xl font-normal">Venue:</h4>
        <h1 class="text-4xl font-handwritten">{undangan.eventLocation}</h1>

        <button class="bg-amber-900 text-white py-3 px-6 rounded-full border-none cursor-pointer mt-4">Google Maps</button>
    </div>
</div>