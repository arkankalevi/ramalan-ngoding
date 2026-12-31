const RAMALAN = [
  "Kodemu jalan di percobaan pertama. Curigalah.",
  "Bug yang kamu cari ada di file yang tidak kamu buka.",
  "Hari ini kamu akan menghapus satu baris dan semuanya beres.",
  "Seseorang akan bertanya, \"ini kode siapa?\" Itu kodemu.",
  "Titik koma yang hilang akan kembali dengan sendirinya.",
  "Jawaban yang kamu cari ada di tab ke-37.",
  "Laptopmu akan update tepat sebelum presentasi.",
  "Errornya hilang setelah kamu minta tolong teman.",
  "Kamu akan menemukan solusi saat sedang mandi.",
  "Komentar TODO dari bulan lalu menunggumu.",
];

const BAHASA = ["Python", "JavaScript", "PHP", "Go", "HTML (iya, dihitung)"];
const PANTANGAN = [
  "push hari Jumat sore",
  "bilang \"tinggal dikit lagi\"",
  "menamai file final_fix_2",
  "ngoding sebelum makan",
  "menghapus node_modules saat kuota tipis",
];

function acak(daftar) {
  return daftar[Math.floor(Math.random() * daftar.length)];
}

function ramal() {
  return {
    ramalan: acak(RAMALAN),
    bahasa: acak(BAHASA),
    pantangan: acak(PANTANGAN),
  };
}

if (typeof document !== "undefined") {
  document.getElementById("tombol").addEventListener("click", () => {
    const hasil = ramal();
    document.getElementById("ramalan").textContent = hasil.ramalan;
    document.getElementById("detail").textContent =
      `Bahasa hoki: ${hasil.bahasa}\nPantangan: ${hasil.pantangan}`;
  });
}
