// Fungsi ganti mode gelap / terang
// Dipanggil saat tombol di nav diklik
function gantiMode() {
  // toggle: tambah class "dark" jika belum ada, hapus jika sudah ada
  document.body.classList.toggle("dark");

  // Cek apakah sekarang dalam mode gelap
  let modeGelap = document.body.classList.contains("dark");

  // Ganti ikon tombol sesuai mode aktif
  document.querySelector("nav button").textContent = modeGelap ? "☀️" : "🌙";
}

