/**
 * DATA ARMADA / KENDARAAN
 * ---------------------------------------------------------------
 * Dipakai di halaman Beranda (section Armada) dan Charter.
 * Cara menambah kendaraan baru: tambahkan satu object baru
 * di dalam array ini — kartu baru akan otomatis muncul, tidak
 * perlu mengubah HTML/CSS.
 *
 *   image    : ganti dengan path foto asli, mis. "images/avanza.jpg"
 *   capacity : silakan sesuaikan dengan kapasitas riil armada Anda
 * ---------------------------------------------------------------
 */
window.WOLU_VEHICLES = [
  {
    id: "avanza",
    name: "Avanza",
    capacity: "5 Penumpang",
    image: "images/avanza.jpg",
    description: "Pilihan tepat untuk perjalanan keluarga maupun harian yang nyaman dan efisien.",
    tags: ["Charter & Travel"]
  },
  {
    id: "innova-reborn",
    name: "Innova Reborn",
    capacity: "6 Penumpang",
    image: "images/innova-reborn.jpg",
    description: "Kenyamanan lebih untuk perjalanan jauh maupun acara keluarga besar.",
    tags: ["Charter & Travel"]
  },
  {
    id: "hiace-premio",
    name: "Hiace Premio",
    capacity: "14 Penumpang",
    image: "images/hiace-premio.jpg",
    description: "Kapasitas lebih besar, cocok untuk rombongan dan perjalanan wisata bersama.",
    tags: ["Wisata & Rombongan"]
  },
  {
    id: "hiace-commuter",
    name: "Hiace Commuter",
    capacity: "14 Penumpang",
    image: "images/hiace-commuter.jpg",
    description: "Kapasitas lebih besar, cocok untuk rombongan dan perjalanan wisata bersama.",
    tags: ["Wisata & Rombongan"]
  }
];
