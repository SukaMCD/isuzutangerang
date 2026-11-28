export interface CarVariant {
  name: string;
  transmission: 'MT' | 'AT';
  price: number;
  priceFormatted: string;
  priceType?: 'ON THE ROAD' | 'OFF THE ROAD';
  highlights?: string[];
}

export interface CarModel {
  slug: string;
  name: string;
  tagline: string;
  category: 'Pick Up' | 'Truk Ringan' | 'Truk Sedang & Berat' | 'Bus & Microbus' | 'SUV 4x4';
  segment: 'lcv' | 'commercial' | 'passenger';
  badge?: string;
  startingPrice: string;
  startingPriceNum: number;
  dpStart: string;
  cicilanStart: string;
  image: string;
  gridImage?: string;
  brochureUrl?: string;
  priceNote?: string;
  highlights: string[];
  keySpecs: {
    capacity: string;
    engine: string;
    power: string;
    transmission: string;
    gvw: string;
    fuelType: string;
  };
  variants: CarVariant[];
  description: string;
}

export const carsData: CarModel[] = [
  {
    slug: 'isuzu-traga',
    name: 'Isuzu Traga',
    tagline: 'Pick Up & Box Niaga dengan ukuran bak panjang 2,81 meter',
    category: 'Pick Up',
    segment: 'lcv',
    badge: 'PROMO DP 0%',
    startingPrice: 'Mulai Rp 290.000.000 (OTR)',
    startingPriceNum: 290000000,
    dpStart: 'Mulai Rp 290 Jt (OTR)',
    cicilanStart: 'Promo DP 0%',
    image: '/images/cars/traga.webp',
    gridImage: '/images/cars/grid/traga.png',
    brochureUrl: '/brosur/traga.pdf',
    priceNote: 'Harga On The Road (BBN Chassis Plat Putih), update 01 Agustus 2026',
    highlights: [
      'Dimensi bak luas (panjang 2,81 m, lebar 1,62 m) untuk muatan lebih banyak',
      'Mesin diesel 4JA1-CR 2.499 cc Common Rail Euro 4',
      'Radius putar 4,5 meter, mudah bermanuver di jalan sempit',
      'Tersedia pilihan Chassis, Pick Up FD, AC, Black Premium, hingga Box Semi Aluminium'
    ],
    keySpecs: {
      capacity: '3 Penumpang',
      engine: '4JA1-CR 2.499 cc Diesel',
      power: '80 PS / 3.800 rpm',
      transmission: '5-Speed Manual',
      gvw: '2.950 kg',
      fuelType: 'Diesel Euro 4'
    },
    variants: [
      { name: 'Traga Chassis', transmission: 'MT', price: 290000000, priceFormatted: 'Rp 290.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Pick Up (FD)', transmission: 'MT', price: 291000000, priceFormatted: 'Rp 291.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Pick Up (FD) Black Premium', transmission: 'MT', price: 293000000, priceFormatted: 'Rp 293.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Chassis B', transmission: 'MT', price: 295000000, priceFormatted: 'Rp 295.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Pick Up (FD) AC', transmission: 'MT', price: 300000000, priceFormatted: 'Rp 300.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Pick Up (FD) Black Premium AC', transmission: 'MT', price: 302000000, priceFormatted: 'Rp 302.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Box Semi Aluminium', transmission: 'MT', price: 333000000, priceFormatted: 'Rp 333.000.000', priceType: 'ON THE ROAD' },
      { name: 'Traga Bus', transmission: 'MT', price: 500000000, priceFormatted: 'Rp 500.000.000', priceType: 'ON THE ROAD' }
    ],
    description:
      'Isuzu Traga cocok untuk usaha distribusi, UMKM, dan logistik harian dengan kapasitas angkut lega dan konsumsi solar yang efisien.'
  },
  {
    slug: 'isuzu-elf-nlr',
    name: 'Isuzu Elf NLR (4 Ban)',
    tagline: 'Truk engkel 4 ban untuk distribusi barang dalam kota',
    category: 'Truk Ringan',
    segment: 'commercial',
    badge: '4 RODA',
    startingPrice: 'Mulai Rp 427.000.000 (OTR)',
    startingPriceNum: 427000000,
    dpStart: 'Mulai Rp 427 Jt (OTR)',
    cicilanStart: 'Promo DP 0%',
    image: '/images/cars/elf-nlr.webp',
    gridImage: '/images/cars/grid/elf-nlr.png',
    brochureUrl: '/brosur/elf-nlr.pdf',
    priceNote: 'Harga On The Road (BBN Chassis Plat Putih), update 01 Agustus 2026',
    highlights: [
      'Ukuran ringkas untuk akses distribusi area perkotaan',
      'Mesin 4JJ1-TCC 2.999 cc Common Rail Euro 4',
      'Tersedia pilihan sasis standar (NLR) dan panjang (NLR L)',
      'Cocok untuk karoseri Box Aluminium, Bak Besi, dan Reefer'
    ],
    keySpecs: {
      capacity: '4 Ban (Engkel)',
      engine: '4JJ1-TCC 2.999 cc Euro 4',
      power: '120 PS / 2.600 rpm',
      transmission: '6-Speed Manual',
      gvw: '5.100 kg',
      fuelType: 'Diesel Euro 4'
    },
    variants: [
      { name: 'Elf NLR', transmission: 'MT', price: 427000000, priceFormatted: 'Rp 427.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NLR L (Long)', transmission: 'MT', price: 444000000, priceFormatted: 'Rp 444.000.000', priceType: 'ON THE ROAD' }
    ],
    description:
      'Isuzu Elf NLR 4 ban banyak digunakan untuk angkutan ritel, distributor makanan/minuman, dan logistik dalam kota Tangerang.'
  },
  {
    slug: 'isuzu-elf-nmr',
    name: 'Isuzu Elf NMR & NPS (6 Ban)',
    tagline: 'Truk double 6 ban bertenaga 150 PS untuk ekspedisi, proyek, dan 4x4',
    category: 'Truk Ringan',
    segment: 'commercial',
    badge: '6 RODA',
    startingPrice: 'Mulai Rp 503.000.000 (OTR)',
    startingPriceNum: 503000000,
    dpStart: 'Mulai Rp 503 Jt (OTR)',
    cicilanStart: 'Promo DP 0%',
    brochureUrl: '/brosur/elf-nmr.pdf',
    image: '/images/cars/elf-nmr.webp',
    gridImage: '/images/cars/grid/elf-nmr.png',
    priceNote: 'NMR series On The Road; NPS 4x4 Off The Road (Pre-Order), update 01 Agustus 2026',
    highlights: [
      'Transmisi 6-percepatan (MYY6S) kuat di tanjakan dan jalan tol',
      'GVW 8.250 kg untuk karoseri Bak, Box, Wingbox, dan Dump Truck',
      'Tersedia varian NMR, NMR L, NMR HD 5.8, NMR HD 6.5, dan NPS 4x4',
      'Didukung layanan servis dan suku cadang TMS Isuzu Bitung'
    ],
    keySpecs: {
      capacity: '6 Ban (Double)',
      engine: '4HL1-TCS 4.778 cc Euro 4',
      power: '150 PS / 2.600 rpm',
      transmission: '6-Speed Manual (NPS 5-Speed)',
      gvw: '8.250 kg',
      fuelType: 'Diesel Euro 4'
    },
    variants: [
      { name: 'Elf NMR', transmission: 'MT', price: 503000000, priceFormatted: 'Rp 503.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NMR L (Long)', transmission: 'MT', price: 514000000, priceFormatted: 'Rp 514.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NMR HD 5.8', transmission: 'MT', price: 514000000, priceFormatted: 'Rp 514.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NMR HD 6.5', transmission: 'MT', price: 524000000, priceFormatted: 'Rp 524.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NPS 4x4 (Pre-Order)', transmission: 'MT', price: 906000000, priceFormatted: 'Rp 906.000.000', priceType: 'OFF THE ROAD' }
    ],
    description:
      'Isuzu Elf NMR 6 ban hadir dengan mesin 150 PS dan transmisi 6 percepatan untuk kebutuhan angkutan antarkota maupun proyek.'
  },
  {
    slug: 'isuzu-giga-fvr',
    name: 'Isuzu Giga Series (FRR / FTR / FVR / FVM / FVZ)',
    tagline: 'Truk medium & heavy duty 4x2, 6x2, 6x4 dan Tractor Head',
    category: 'Truk Sedang & Berat',
    segment: 'commercial',
    badge: 'MEDIUM & HEAVY',
    startingPrice: 'Mulai Rp 638.000.000 (Off The Road)',
    startingPriceNum: 638000000,
    dpStart: 'Mulai Rp 638 Jt (Off Road)',
    cicilanStart: 'Skema Fleet PT',
    image: '/images/cars/giga-fvr.webp',
    gridImage: '/images/cars/grid/giga-fvr.png',
    brochureUrl: '/brosur/giga-fvr.pdf',
    priceNote: 'Seluruh harga Isuzu Giga adalah Off The Road, update 01 Agustus 2026',
    highlights: [
      'Pilihan lengkap: 4x2 Rigid 4-Cyl (FRR/FTR), 4x2 6-Cyl (FVR), 6x2 (FVM), 6x4 (FVZ)',
      'Tersedia juga varian Tractor Head 4x2 (GVR/GCR) & 6x4 (GVZ/GXZ)',
      'Mesin Common Rail Euro 4 bertenaga besar dengan torsi tinggi',
      'Sesuai untuk Wingbox, Tangki, Flatbed, Dump, dan Container'
    ],
    keySpecs: {
      capacity: '4x2 / 6x2 / 6x4 / T/H',
      engine: '4HK1 / 6HK1 / 6NX1 Common Rail',
      power: '190 - 350 PS',
      transmission: '6-Speed / 9-Speed MT',
      gvw: '10 - 26 Ton (GCW s/d 46,1 Ton)',
      fuelType: 'Diesel Euro 4'
    },
    variants: [
      { name: 'Giga FRR Q (4x2 4-Cyl)', transmission: 'MT', price: 638000000, priceFormatted: 'Rp 638.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga FTR P / S / T (4x2 4-Cyl)', transmission: 'MT', price: 710000000, priceFormatted: 'Rp 710.000.000 - Rp 722.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga FVR L D / P / Q / S / U (4x2 6-Cyl)', transmission: 'MT', price: 791000000, priceFormatted: 'Rp 791.000.000 - Rp 816.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga GVR J / GCR J HP ABS (4x2 T/H)', transmission: 'MT', price: 831000000, priceFormatted: 'Rp 831.000.000 - Rp 904.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga FVM N / U / HP / ABS (6x2 Rigid)', transmission: 'MT', price: 938000000, priceFormatted: 'Rp 938.000.000 - Rp 1.019.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga FVZ L / N / U HP (6x4 Rigid)', transmission: 'MT', price: 1172000000, priceFormatted: 'Rp 1.172.000.000 - Rp 1.198.000.000', priceType: 'OFF THE ROAD' },
      { name: 'Giga GVZ K / GXZ K ABS (6x4 T/H)', transmission: 'MT', price: 1195000000, priceFormatted: 'Rp 1.195.000.000 - Rp 1.352.000.000', priceType: 'OFF THE ROAD' }
    ],
    description:
      'Isuzu Giga melayani kebutuhan angkutan kargo industri di kawasan Tangerang, Cikupa, Balaraja, hingga pengiriman antarpulau.'
  },
  {
    slug: 'isuzu-elf-microbus',
    name: 'Isuzu Elf Bus & Microbus Ready',
    tagline: 'Sasis bus (NLR B / NQR B) dan Microbus AC 16 & 20 Seat siap pakai',
    category: 'Bus & Microbus',
    segment: 'commercial',
    badge: 'BUS & SHUTTLE',
    startingPrice: 'Mulai Rp 430.000.000 (OTR)',
    startingPriceNum: 430000000,
    dpStart: 'Mulai Rp 430 Jt (OTR)',
    cicilanStart: 'Chassis & Ready',
    image: '/images/cars/elf-bus.webp',
    gridImage: '/images/cars/grid/elf-bus.png',
    brochureUrl: '/brosur/elf-nqr-bus.pdf',
    priceNote: 'Harga On The Road (BBN Chassis Plat Putih), update 01 Agustus 2026',
    highlights: [
      'Tersedia sasis bus NLR B, NLR B L, dan NQR B',
      'Tersedia unit Microbus AC siap pakai kapasitas 16 seat & 20 seat',
      'Konsumsi solar efisien untuk shuttle pabrik Tangerang dan pariwisata'
    ],
    keySpecs: {
      capacity: '16 - 20+ Kursi',
      engine: '4JJ1-TCC / 4HL1-TCS Euro 4',
      power: '120 - 150 PS',
      transmission: '6-Speed Manual',
      gvw: '5.100 - 8.000 kg',
      fuelType: 'Diesel Euro 4'
    },
    variants: [
      { name: 'Elf NLR B (Bus Chassis)', transmission: 'MT', price: 430000000, priceFormatted: 'Rp 430.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NLR B L (Bus Chassis Long)', transmission: 'MT', price: 444000000, priceFormatted: 'Rp 444.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NQR B (Medium Bus Chassis)', transmission: 'MT', price: 518000000, priceFormatted: 'Rp 518.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NLR B Microbus AC (16 Seat)', transmission: 'MT', price: 596000000, priceFormatted: 'Rp 596.000.000', priceType: 'ON THE ROAD' },
      { name: 'Elf NLR B L Microbus AC (20 Seat)', transmission: 'MT', price: 643000000, priceFormatted: 'Rp 643.000.000', priceType: 'ON THE ROAD' }
    ],
    description:
      'Pilihan armada penumpang untuk antar jemput karyawan kawasan industri Tangerang, travel antarkota, dan pariwisata.'
  }
];
