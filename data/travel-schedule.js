/**
 * JADWAL TRAVEL REGULER — WOLU TOUR
 * Data jadwal dapat diperbarui di file ini tanpa mengubah layout website.
 */
window.WOLU_TRAVEL_SCHEDULE = {
  "malang-juanda": {
    name: "Malang → Juanda",
    isExample: false,
    note: "Catatan: Jadwal merupakan estimasi waktu penjemputan door to door dan dapat menyesuaikan lokasi serta kondisi lalu lintas.",
    subnote: "Reservasi terlebih dahulu untuk memastikan ketersediaan kursi.",
    schedules: [
      { time: "01:00", details: [{ label: "Pesawat Domestik", value: "05:00–06:00" }, { label: "Pesawat Internasional", value: "05:00–06:00" }] },
      { time: "03:00", details: [{ label: "Pesawat Domestik", value: "06:00–08:00" }, { label: "Pesawat Internasional", value: "07:00–09:00" }] },
      { time: "05:00", details: [{ label: "Pesawat Domestik", value: "09:00–10:00" }, { label: "Pesawat Internasional", value: "10:00–11:00" }] },
      { time: "07:00", details: [{ label: "Pesawat Domestik", value: "11:00–12:00" }, { label: "Pesawat Internasional", value: "12:00–13:00" }] },
      { time: "09:00", details: [{ label: "Pesawat Domestik", value: "13:00–14:00" }, { label: "Pesawat Internasional", value: "14:00–15:00" }] },
      { time: "11:00", details: [{ label: "Pesawat Domestik", value: "15:00–16:00" }, { label: "Pesawat Internasional", value: "16:00–17:00" }] },
      { time: "13:00", details: [{ label: "Pesawat Domestik", value: "17:00–18:00" }, { label: "Pesawat Internasional", value: "18:00–19:00" }] },
      { time: "15:00", details: [{ label: "Pesawat Domestik", value: "19:00–23:00" }, { label: "Pesawat Internasional", value: "20:00–23:00" }] },
    ]
  },

  "malang-surabaya": {
    name: "Malang → Surabaya",
    isExample: false,
    note: "Catatan: Jadwal merupakan estimasi waktu penjemputan door to door dan dapat menyesuaikan lokasi serta kondisi lalu lintas.",
    subnote: "Reservasi terlebih dahulu untuk memastikan ketersediaan kursi.",
    schedules: [
      { time: "01:00", details: [{ label: "Estimasi Jemput", value: "23:30-01:00" }, { label: "Estimasi Sampai", value: "03:00-04:00" }] },
      { time: "03:00", details: [{ label: "Estimasi Jemput", value: "01:30-03:00" }, { label: "Estimasi Sampai", value: "05:00-06:00" }] },
      { time: "05:00", details: [{ label: "Estimasi Jemput", value: "03:30-05:00" }, { label: "Estimasi Sampai", value: "07:00-08:00" }] },
      { time: "07:00", details: [{ label: "Estimasi Jemput", value: "05:30-07:00" }, { label: "Estimasi Sampai", value: "09:00-10:00" }] },
      { time: "09:00", details: [{ label: "Estimasi Jemput", value: "07:30-09:00" }, { label: "Estimasi Sampai", value: "11:00-12:00" }] },
      { time: "11:00", details: [{ label: "Estimasi Jemput", value: "09:30-11:00" }, { label: "Estimasi Sampai", value: "13:00-14:00" }] },
      { time: "13:00", details: [{ label: "Estimasi Jemput", value: "11:30-13:00" }, { label: "Estimasi Sampai", value: "15:00-16:00" }] },
      { time: "15:00", details: [{ label: "Estimasi Jemput", value: "13:30-15:00" }, { label: "Estimasi Sampai", value: "17:00-18:00" }] },
    ]
  },

  "surabaya-malang": {
    name: "Surabaya → Malang",
    isExample: false,
    note: "Catatan: Jadwal merupakan estimasi waktu penjemputan door to door dan dapat menyesuaikan lokasi serta kondisi lalu lintas.",
    subnote: "Reservasi terlebih dahulu untuk memastikan ketersediaan kursi.",
    schedules: [
      { time: "07:00", details: [{ label: "Estimasi Jemput", value: "05:00–07:00" }, { label: "Estimasi Sampai", value: "09:00-10:00" }] },
      { time: "09:00", details: [{ label: "Estimasi Jemput", value: "07:00–09:00" }, { label: "Estimasi Sampai", value: "11:00-12:00" }] },
      { time: "11:00", details: [{ label: "Estimasi Jemput", value: "09:00–11:00" }, { label: "Estimasi Sampai", value: "13:00-14:00" }] },
      { time: "13:00", details: [{ label: "Estimasi Jemput", value: "11:00–13:00" }, { label: "Estimasi Sampai", value: "15:00-16:00" }] },
      { time: "15:00", details: [{ label: "Estimasi Jemput", value: "13:00–15:00" }, { label: "Estimasi Sampai", value: "17:00-18:00" }] },
      { time: "17:00", details: [{ label: "Estimasi Jemput", value: "15:00–17:00" }, { label: "Estimasi Sampai", value: "19:00-20:00" }] },
      { time: "19:00", details: [{ label: "Estimasi Jemput", value: "17:00–19:00" }, { label: "Estimasi Sampai", value: "21:00-22:00" }] },
      { time: "21:00", details: [{ label: "Estimasi Jemput", value: "19:00–21:00" }, { label: "Estimasi Sampai", value: "23:00-00:00" }] },
    ]
  },

  "juanda-malang": {
    name: "Juanda → Malang",
    isExample: false,
    note: "Catatan: Jam keberangkatan dari Juanda ditetapkan 1 jam setelah waktu landing pesawat.",
    subnote: "Jeda 1 jam tersebut digunakan sebagai estimasi untuk proses pengambilan dan pengecekan bagasi, kemungkinan keterlambatan, serta persiapan penjemputan lainnya.",
    schedules: [
      { time: "07:00", details: [{ label: "Jam Landing", value: "07:00" }, { label: "Keberangkatan", value: "07:30-08:30" }] },
      { time: "11:00", details: [{ label: "Jam Landing", value: "10:00" }, { label: "Keberangkatan", value: "10:30-11:30" }] },
      { time: "15:00", details: [{ label: "Jam Landing", value: "15:00" }, { label: "Keberangkatan", value: "15:30-16:30" }] },
    ]
  }
};
