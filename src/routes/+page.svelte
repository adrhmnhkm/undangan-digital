<script>
    // Kita akan menambahkan logika di sini nanti
  </script>
  
  <main class="invitation-container">
    <div class="card">
      <h1>Bimo & Sasa</h1>
      <p>Dengan hormat, kami mengundang Anda untuk hadir di hari bahagia kami.</p>
      <p>Sabtu, 21 Desember 2024</p>
      <p>Lokasi: Gedung Serbaguna XYZ</p>
  
      <button on:click={handleOpenInvitation}>Buka Undangan</button>
    </div>
  </main>
  
  <style>
    :global(body) {
      margin: 0;
      font-family: sans-serif;
      background-color: #f0f0f0;
    }
    .invitation-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      text-align: center;
    }
    .card {
      background-color: white;
      padding: 2rem;
      border-radius: 10px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
  </style>