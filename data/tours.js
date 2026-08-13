/**
 * DATA PAKET WISATA
 * ---------------------------------------------------------------
 * Destinasi di bawah (Bromo, Kawah Ijen, Tumpak Sewu) diambil dari
 * layanan yang sudah ada di wolutour.com. Harga & durasi belum
 * tersedia datanya, jadi masih placeholder ("Hubungi Kami") —
 * silakan isi setelah paketnya fix.
 *
 * Cara menambah paket baru: tambahkan object baru di array ini.
 *   image : ganti dengan foto asli, mis. "images/bromo.jpg"
 * ---------------------------------------------------------------
 */
window.WOLU_TOURS = [
  {
    id: "bromo",
    name: "Paket Bromo",
    location: "Gunung Bromo",
    duration: null,     // TODO: isi durasi, mis. "1 Hari" / "2D1N"
    price: null,        // TODO: isi harga, mis. "Rp 350.000"
    image: "https://placehold.co/500x400/2F5D45/F5F1E6?text=Paket+Bromo",
    description: "Nikmati sunrise dan lautan pasir di kawasan Gunung Bromo."
  },
  {
    id: "kawah-ijen",
    name: "Paket Kawah Ijen",
    location: "Kawah Ijen",
    duration: null,     // TODO: isi durasi
    price: null,        // TODO: isi harga
    image: "https://placehold.co/500x400/234334/F5F1E6?text=Kawah+Ijen",
    description: "Saksikan blue fire dan keindahan kawah belerang Ijen."
  },
  {
    id: "tumpak-sewu",
    name: "Paket Tumpak Sewu",
    location: "Air Terjun Tumpak Sewu",
    duration: null,     // TODO: isi durasi
    price: null,        // TODO: isi harga
    image: "https://placehold.co/500x400/1F2937/CEA92F?text=Tumpak+Sewu",
    description: "Jelajahi pesona air terjun Tumpak Sewu yang megah."
  }
];
