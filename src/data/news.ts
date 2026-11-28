export interface NewsArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image: string;
}

export const newsList: NewsArticle[] = [
  {
    slug: 'tips-memilih-karoseri-truk-isuzu',
    title: 'Tips Memilih Karoseri untuk Isuzu Traga dan Elf',
    category: 'Panduan Niaga',
    date: 'November 2026',
    readTime: '3 Menit Baca',
    excerpt:
      'Menyesuaikan jenis karoseri box aluminium, bak besi, atau wingbox dengan rute dan jenis muatan usaha Anda.',
    image: '/images/cars/elf-nmr.webp',
    content: [
      'Sebelum membeli truk niaga seperti Isuzu Traga atau Isuzu Elf, pastikan jenis karoseri sudah sesuai dengan muatan harian dan rute pengiriman.',
      'Untuk distribusi barang ritel, makanan, atau paket ekspedisi yang butuh perlindungan dari hujan, karoseri Box Aluminium lebih ringan sehingga tidak membebani sasis.',
      'Untuk material proyek atau barang berdimensi tinggi, Bak Kayu Rangka Besi atau Bak Besi lebih fleksibel saat bongkar muat.',
      'Anda dapat berkonsultasi mengenai ukuran dan regulasi karoseri bersama Adi Pratama di TMS Isuzu Bitung sebelum unit masuk produksi.'
    ]
  },
  {
    slug: 'keunggulan-mesin-common-rail-isuzu-euro-4',
    title: 'Perawatan Mesin Common Rail Isuzu Euro 4 untuk Armada Usaha',
    category: 'Teknologi & Perawatan',
    date: 'November 2026',
    readTime: '3 Menit Baca',
    excerpt:
      'Hal penting dalam menjaga performa mesin diesel Common Rail Euro 4 agar konsumsi solar tetap hemat dan minim kendala.',
    image: '/images/cars/giga-fvr.webp',
    content: [
      'Seluruh lini kendaraan niaga Isuzu seperti Traga, Elf, dan Giga telah menggunakan mesin diesel Common Rail berstandar Euro 4.',
      'Untuk menjaga injektor dan sistem bahan bakar tetap awet, gunakan bahan bakar sesuai rekomendasi pabrikan serta ganti filter solar secara berkala.',
      'Lakukan servis rutin di bengkel resmi TMS Isuzu Bitung agar kondisi armada tetap terjaga dan siap beroperasi setiap hari.'
    ]
  },
  {
    slug: 'syarat-kredit-truk-isuzu-perorangan-perusahaan',
    title: 'Syarat Pengajuan Kredit Truk Isuzu Perorangan dan PT',
    category: 'Pembiayaan',
    date: 'November 2026',
    readTime: '2 Menit Baca',
    excerpt:
      'Daftar dokumen yang perlu disiapkan agar proses survei dan persetujuan kredit kendaraan niaga berjalan lebih cepat.',
    image: '/images/cars/traga.webp',
    content: [
      'Untuk pengajuan atas nama perorangan atau UMKM, siapkan KTP pemohon dan pasangan, Kartu Keluarga, NPWP, bukti tempat tinggal, serta mutasi rekening 3 bulan terakhir.',
      'Untuk pengajuan atas nama perusahaan (PT atau CV), dokumen yang diperlukan meliputi Akta Pendirian dan Perubahan, NIB, NPWP Perusahaan, KTP Direksi, dan rekening koran.',
      'Tim kami di TMS Isuzu Bitung siap membantu memeriksa kelengkapan berkas sebelum diajukan ke pihak leasing.'
    ]
  }
];
