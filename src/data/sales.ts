export interface SalesPerk {
  title: string;
  description: string;
}

export interface SalesContact {
  name: string;
  nickname: string;
  role: string;
  dealer: string;
  dealerGroup: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  websiteGroup: string;
  bankName: string;
  bankBranch: string;
  bankAccountNumber: string;
  bankAccountHolder: string;
  operatingHours: string;
  googleMapsUrl: string;
  perks: SalesPerk[];
}

export const salesData: SalesContact = {
  name: "Adi Pratama",
  nickname: "Adi",
  role: "Sales Consultant (Isuzu Truck)",
  dealer: "PT. Karabha Perkasa",
  dealerGroup: "TMS Isuzu Bitung",
  address: "Jl. Raya Serang Km 11,5, Kel. Bitung Jaya, Kec. Cikupa, Kab. Tangerang, Prov. Banten",
  city: "Tangerang, Banten & Jabodetabek",
  phone: "+62 812-533-666-07",
  whatsapp: "6281253366607",
  whatsappDisplay: "0812-533-666-07",
  email: "pratamaadi339@gmail.com",
  websiteGroup: "https://www.tmsisuzu.co.id",
  bankName: "BCA",
  bankBranch: "Cabang Citra Raya",
  bankAccountNumber: "764 481 81111",
  bankAccountHolder: "PT. Karabha Perkasa",
  operatingHours: "Senin - Minggu: 08.00 - 21.00 WIB",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=PT+Karabha+Perkasa+TMS+Isuzu+Bitung+Jl+Raya+Serang+Km+11.5+Cikupa+Tangerang",
  perks: [
    {
      title: "Konsultasi Sasis & Karoseri",
      description: "Bantu memilih tipe Traga, Elf, atau Giga yang sesuai dengan jenis muatan serta aplikasi Box, Bak, Wingbox, Dump, atau Tangki."
    },
    {
      title: "Pengajuan Kredit & Fleet Perusahaan",
      description: "Melayani pembelian tunai maupun kredit perorangan dan perusahaan (PT/CV) melalui leasing rekanan resmi."
    },
    {
      title: "Jemput Berkas Area Tangerang & Banten",
      description: "Tim kami siap membantu pengecekan kelengkapan dokumen pengajuan kredit langsung ke lokasi usaha Anda."
    },
    {
      title: "Pembayaran Langsung ke Rekening PT",
      description: "Seluruh Booking Fee, DP, dan pelunasan unit ditransfer langsung ke rekening resmi PT. Karabha Perkasa."
    }
  ]
};

export function getWhatsAppLink(customMessage?: string): string {
  const baseMessage =
    customMessage ||
    `Halo Pak ${salesData.name}, saya dapat kontak dari website Isuzu Tangerang. Mau tanya info harga OTR dan kredit unit Isuzu.`;
  return `https://wa.me/${salesData.whatsapp}?text=${encodeURIComponent(baseMessage)}`;
}
