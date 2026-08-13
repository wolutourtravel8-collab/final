/**
 * WOLU TOUR — KONFIGURASI UTAMA
 * ---------------------------------------------------------------
 * File ini adalah SATU-SATUNYA tempat untuk mengubah:
 *   - Nomor WhatsApp
 *   - Email
 *   - Alamat
 *   - Link media sosial
 *
 * Setelah mengubah nilai di sini, SEMUA halaman & tombol WhatsApp
 * di seluruh website akan otomatis ikut berubah.
 * Tidak perlu edit file HTML satu per satu.
 * ---------------------------------------------------------------
 */
window.WOLU_CONFIG = {
  // Format: 62 diikuti nomor tanpa angka 0 di depan, tanpa spasi/strip/plus
  whatsappNumber: "6285154065337",

  email: "info@wolutour.com",

  address: "Jl. Cempaka No.8, Pesanggrahan, Kec. Batu, Kota Batu, Jatim 65313",

  social: {
    instagram: "https://www.instagram.com/wolu.tour/",
    // TikTok/Facebook belum terkonfirmasi — isi jika sudah ada
    tiktok: ""
  },

  // Pesan default WhatsApp per layanan
  waMessages: {
    umum: "Halo Wolu Tour, saya ingin menanyakan layanan Anda.",
    travel: "Halo Wolu Tour, saya ingin menanyakan layanan Travel.",
    charter: "Halo Wolu Tour, saya ingin menanyakan Charter Mobil.",
    wisata: "Halo Wolu Tour, saya ingin menanyakan Paket Wisata."
  }
};
