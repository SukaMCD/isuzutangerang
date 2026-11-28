export interface PromoItem {
  id: string;
  title: string;
  badge: string;
  description: string;
  targetCar: string;
  carSlug: string;
  validPeriod: string;
  benefits: string[];
  highlight: string;
}

export const promoList: PromoItem[] = [
  {
    id: 'promo-traga-dp-ringan',
    title: 'Paket Kredit Isuzu Traga & Karoseri Box',
    badge: 'PICK UP & BOX',
    description:
      'Pengajuan kredit Isuzu Traga Pick Up maupun Box Aluminium dengan pilihan uang muka ringan dan tenor hingga 4 tahun.',
    targetCar: 'Isuzu Traga Euro 4',
    carSlug: 'isuzu-traga',
    validPeriod: 'Periode Bulan Ini',
    benefits: [
      'Tersedia paket sasis + karoseri Box Aluminium atau Besi',
      'Dibantu pengecekan berkas kredit di area Tangerang',
      'Garansi unit resmi PT. Karabha Perkasa'
    ],
    highlight: 'Siap Pakai Usaha'
  },
  {
    id: 'promo-elf-nmr-nlr',
    title: 'Program Pengadaan Truk Isuzu Elf NLR & NMR',
    badge: '4 BAN & 6 BAN',
    description:
      'Penawaran harga OTR Tangerang beserta pendampingan pembuatan karoseri Box, Bak Kayu, Bak Besi, Wingbox, dan Dump Truck.',
    targetCar: 'Isuzu Elf NLR & NMR Series',
    carSlug: 'isuzu-elf-nmr',
    validPeriod: 'Periode Bulan Ini',
    benefits: [
      'Konsultasi ukuran dan jenis karoseri sesuai muatan',
      'Pengurusan dokumen SRUT karoseri',
      'Pembiayaan perorangan maupun badan usaha (PT/CV)'
    ],
    highlight: 'Sasis + Karoseri Lengkap'
  },
  {
    id: 'promo-giga-fleet',
    title: 'Penawaran Khusus Fleet Isuzu Giga',
    badge: 'CORPORATE FLEET',
    description:
      'Skema harga dan pembiayaan khusus perusahaan untuk pengadaan armada Isuzu Giga FVR dan FVM.',
    targetCar: 'Isuzu Giga Series',
    carSlug: 'isuzu-giga-fvr',
    validPeriod: 'Sesuai Ketersediaan Unit',
    benefits: [
      'Penawaran khusus pembelian lebih dari satu unit',
      'Konsultasi spesifikasi GVW dan wheelbase',
      'Pembayaran aman langsung ke rekening PT. Karabha Perkasa'
    ],
    highlight: 'Harga Khusus Perusahaan'
  },
  {
    id: 'promo-trade-in',
    title: 'Tukar Tambah Armada Niaga Lama',
    badge: 'TRADE IN',
    description:
      'Peremajaan unit usaha ke truk Isuzu Euro 4 dengan bantuan taksiran unit lama sebagai uang muka.',
    targetCar: 'Semua Lini Isuzu',
    carSlug: 'isuzu-traga',
    validPeriod: 'Tersedia Setiap Bulan',
    benefits: [
      'Taksiran unit lama transparan',
      'Nilai unit lama langsung mengurangi DP unit baru',
      'Proses dibantu hingga serah terima'
    ],
    highlight: 'Unit Lama Jadi DP'
  }
];
