import type { LandingPayload } from "../lib/helpers";

// Maps confirms the address and phone. Recheck the full weekly schedule before launch.
export const business = {
  maps: "https://maps.app.goo.gl/6xMfDVQDvLQfeYoj7",
  phone: "0878-5749-1032",
  city: "Patrang, Jember",
  address: "Krajan, Patrang, Kec. Patrang, Kabupaten Jember, Jawa Timur 68111",
  hours: "08.00–23.00 WIB",
};
export const telephone = "tel:+62" + business.phone.replaceAll("-", "").slice(1);

export const links = [
  ["beranda", "Beranda"],
  ["layanan", "Layanan"],
  ["harga", "Harga"],
  ["galeri", "Galeri"],
  ["lokasi", "Lokasi"],
];

// Temporary concept images, not photographs of King Carwash.
export const photos = [
  { src: "/assets/wash.webp", alt: "Mobil biru dibilas dengan semprotan air" },
  { src: "/assets/motor.webp", alt: "Busa di bodi motor saat dibilas" },
  { src: "/assets/wheel.webp", alt: "Sikat membersihkan sela-sela velg" },
];

export const vehicles = ["Mobil", "Motor"] as const;

const description = "Layanan cuci mobil dan motor untuk menjaga kendaraan Anda tetap bersih dan terawat.";

export const site: LandingPayload = {
  name: "King Carwash",
  slug: "king-carwash",
  category: "Cuci Mobil dan Motor",
  description,
  preview_image_url: photos[0].src,
  pages: [
    {
      title: "King Carwash",
      slug: "home",
      order: 0,
      is_home: true,
      meta_title: "King Carwash | Cuci Mobil dan Motor di Patrang, Jember",
      meta_description: description,
      sections: [
        { type: "hero", blocks: [{ title: "Bersih Maksimal.", subtitle: "Siap Melaju Kembali.", description }] },
        { type: "services", blocks: [{ title: "Kendaraan Apa yang Ingin Anda Cuci?" }] },
        { type: "gallery", blocks: [{ title: "Bersih dalam Setiap Sudut." }] },
        { type: "location", blocks: [{ title: "Siap Bikin Kendaraan Anda Bersih Kembali?" }] },
      ],
    },
  ],
};
