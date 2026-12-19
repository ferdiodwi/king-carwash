import type { LandingPayload } from "../lib/helpers";

// Google Maps lists King Car Wash. Recheck the weekly schedule with the owner.
export const business = {
  maps: "https://maps.app.goo.gl/6xMfDVQDvLQfeYoj7",
  phone: "0878-5749-1032",
  city: "Patrang, Jember",
  address: "Krajan, Patrang, Kec. Patrang, Kabupaten Jember, Jawa Timur 68111",
  hours: "Setiap hari, 08.00–23.00 WIB",
  rating: "4,9",
};
export const telephone = "tel:+62" + business.phone.replaceAll("-", "").slice(1);

export const links = [
  ["beranda", "Beranda"],
  ["layanan", "Layanan"],
  ["tentang", "Tentang Kami"],
  ["galeri", "Galeri"],
  ["kontak", "Kontak"],
];

type Service = {
  name: string;
  description: string;
  photo: string;
  cover: string;
  price: number | null;
  includes: string[];
};

export const services: Service[] = [
  {
    name: "Mobil",
    description: "Layanan pencucian kendaraan roda empat untuk kebutuhan perawatan sehari-hari.",
    photo: "spion",
    cover: "cuci-mobil",
    price: null,
    includes: [],
  },
  {
    name: "Motor",
    description: "Layanan pencucian kendaraan roda dua.",
    photo: "tangki",
    cover: "cuci-motor",
    price: null,
    includes: [],
  },
];

// Only use matched original photographs for this pair.
export const comparison: { before: string; after: string; vehicle: string } | null = null;
export const reviews: { name: string; quote: string; source: string }[] = [];

// Temporary editorial illustrations. Replace them with approved photos before launch.
export const processConfirmed = false;
export const stages = [
  ["siap", "Persiapan", "Menyiapkan peralatan cuci."],
  ["bilas", "Pencucian", "Mencuci dan membilas kendaraan."],
  ["lap", "Pengeringan", "Mengelap sisa air di permukaan."],
  ["periksa", "Pemeriksaan Hasil", "Memeriksa kembali kebersihan kendaraan."],
];

export const gallery = [
  ["wash", "Pembilasan bodi mobil"],
  ["wheel", "Pembersihan sela velg"],
  ["motor", "Pencucian motor"],
];

export const questions = [
  ["Apa saja layanan King Carwash?", "Kami melayani cuci mobil dan cuci motor di Patrang, Jember."],
  ["Berapa harga cuci mobil dan motor?", "Pilih jenis kendaraan di daftar layanan atau hubungi kami untuk menanyakan harga terbaru."],
  ["Berapa lama proses pencucian?", "Hubungi kami sebelum datang untuk menanyakan perkiraan waktu cuci kendaraan Anda."],
  ["Apakah tersedia vacuum interior?", "Silakan hubungi kami untuk memastikan ketersediaan layanan vacuum interior mobil."],
  ["Apakah perlu melakukan reservasi?", "Telepon kami untuk memastikan apakah Anda bisa langsung datang atau perlu membuat janji."],
  ["Kapan King Carwash buka?", business.hours + "."],
  ["Di mana lokasi King Carwash?", business.address + "."],
];

const description = "Layanan cuci mobil dan motor untuk menjaga kendaraan Anda tetap bersih dan terawat.";

export const site: LandingPayload = {
  name: "KING CARWASH",
  slug: "king-carwash",
  category: "Cuci Mobil dan Motor",
  description,
  preview_image_url: "/assets/cuci-mobil.webp",
  pages: [{
    title: "KING CARWASH",
    slug: "home",
    is_home: true,
    meta_title: "KING CARWASH | Cuci Mobil dan Motor di Patrang, Jember",
    meta_description: description,
    sections: [
      { type: "hero", blocks: [{ title: "BERSIH MAKSIMAL.", subtitle: "SIAP MELAJU.", description }] },
      { type: "services", blocks: [{ title: "Perawatan untuk", subtitle: "Setiap Kendaraan." }] },
      { type: "about", blocks: [{ title: "Lebih dari Sekadar", subtitle: "Cuci Kendaraan.", description: "King Carwash hadir untuk memenuhi kebutuhan perawatan kendaraan sehari-hari melalui layanan cuci mobil dan motor." }] },
      { type: "comparison", blocks: [{ title: "Perbedaannya", subtitle: "Terlihat Nyata." }] },
      { type: "pricing", blocks: [{ title: "Pilih Layananmu." }] },
      { type: "process", blocks: [{ title: "Detail di Setiap", subtitle: "Proses." }] },
      { type: "gallery", blocks: [{ title: "Hasil yang", subtitle: "Bisa Dilihat." }] },
      { type: "reviews", blocks: [{ title: "Kata Mereka", subtitle: "tentang Kami." }] },
      { type: "faq", blocks: [{ title: "Yang Sering", subtitle: "Ditanyakan." }] },
      { type: "location", blocks: [{ title: "Siap Tampil", subtitle: "Bersih Kembali?" }] },
    ],
  }],
};
