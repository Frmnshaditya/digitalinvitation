export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlight: string;
  packageId: string;
}

export interface PricingPackage {
  id: string;
  number: string;
  name: string;
  originalPrice?: string;
  price: string;
  subtitle?: string;
  badge?: string;
  badgeVariant?: 'popular' | 'custom' | 'exclusive';
  description: string;
  domainNote: string;
  featured?: boolean;
  benefits: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category:
    | 'Basic Invitation'
    | 'Premium Invitation'
    | 'Exclusive Invitation'
    | 'Khitanan'
    | 'Birthday Party'
    | 'Aqiqah';
  filterGroup:
    | 'Basic Invitation'
    | 'Premium Invitation'
    | 'Exclusive Invitation'
    | 'Wedding'
    | 'Khitanan'
    | 'Birthday Party'
    | 'Aqiqah';
  eventType?: 'Wedding' | 'Khitanan' | 'Birthday Party' | 'Aqiqah';
  description: string;
  image: string;
  imagePosition?: string;
  isScreenshot?: boolean;
  demoUrl?: string; // Isi dengan URL undangan asli jika sudah tersedia
  recommendedPackage: string;
  demoPreview: {
    coupleNames: string;
    weddingDate: string;
    venue: string;
    city: string;
    quote: string;
    accentHex: string;
    surfaceHex: string;
    inkHex: string;
    motifLabel: string;
  };
}

export interface OrderStep {
  step: string;
  title: string;
  description: string;
  iconName: 'package' | 'message' | 'file' | 'palette' | 'eye' | 'send';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang-kami' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Pricelist', href: '#pricelist' },
  { label: 'Template', href: '#template' },
  { label: 'Testimoni', href: '#testimoni' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontak', href: '#kontak' },
];

export const HERO_IMAGE = '/assets/aistudio/images__11__c500f213.jpg';
export const ABOUT_IMAGE = '/assets/aistudio/_3FECBC7A-9497-40BE-9005-03AB9F0FD849__e975bcd6.png';

export const ABOUT_ADVANTAGES: { title: string; detail: string }[] = [
  {
    title: 'Desain menarik dan elegan',
    detail: 'Tipografi modern yang presisi, tata letak bersih, dan nuansa visual romantis yang memanjakan mata tamu.',
  },
  {
    title: 'Pilihan paket sesuai kebutuhan',
    detail: 'Tersedia empat tingkatan paket yang transparan, mulai dari undangan informatif hingga desain eksklusif.',
  },
  {
    title: 'Mudah dibagikan melalui WhatsApp',
    detail: 'Cukup satu tautan praktis untuk dikirimkan kepada keluarga, sahabat, dan kolega dalam hitungan detik.',
  },
  {
    title: 'Bisa diakses melalui smartphone',
    detail: 'Dioptimalkan agar tampil rapi dan nyaman dibuka dari layar ponsel, tablet, maupun desktop.',
  },
  {
    title: 'Pilihan desain sesuai tema acara',
    detail: 'Mendukung konsep modern minimalis, floral romantis, hingga sentuhan adat Jawa, Sunda, dan Minang.',
  },
  {
    title: 'Pelayanan dan konsultasi dengan pelanggan',
    detail: 'Pendampingan langsung dan komunikatif dari tahap pemilihan konsep hingga undangan siap dibagikan.',
  },
];

export interface InvitationCategory {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const INVITATION_CATEGORIES: InvitationCategory[] = [
  {
    id: 'undangan-pernikahan',
    number: '01',
    title: 'Undangan Pernikahan Digital',
    description:
      'Tampilan elegan dan personal dengan pilihan tema modern minimalis hingga adat Nusantara.',
  },
  {
    id: 'undangan-birthday-party',
    number: '02',
    title: 'Undangan Birthday Party Digital',
    description:
      'Desain ceria dan modern untuk mengundang sahabat serta keluarga di momen ulang tahun.',
  },
  {
    id: 'undangan-khitanan',
    number: '03',
    title: 'Undangan Khitanan Digital',
    description:
      'Informasi acara yang rapi, sopan, dan mudah diakses lengkap dengan peta lokasi dan waktu.',
  },
  {
    id: 'undangan-aqiqah',
    number: '04',
    title: 'Undangan Aqiqah Digital',
    description:
      'Nuansa hangat dan penuh rasa syukur untuk berbagi kabar tasyakuran buah hati.',
  },
  {
    id: 'undangan-aqiqah-khitanan',
    number: '05',
    title: 'Undangan Aqiqah dan Khitanan Digital',
    description:
      'Satu undangan digital terpadu untuk menyampaikan detail kedua acara secara praktis.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-basic',
    number: '01',
    title: 'Basic Invitation',
    summary: 'Undangan digital informatif dengan template pilihan sesuai tema acaramu.',
    highlight: 'Promo Rp50.000 · Pilihan Tema & Adat',
    packageId: 'basic',
  },
  {
    id: 'srv-premium',
    number: '02',
    title: 'Premium Invitation',
    summary: 'Undangan digital dengan tampilan lebih personal, desain custom, dan fitur interaktif.',
    highlight: 'Promo Rp80.000 · Custom Design · Love Story',
    packageId: 'premium',
  },
  {
    id: 'srv-exclusive',
    number: '03',
    title: 'Exclusive Invitation',
    summary: 'Undangan digital eksklusif dengan desain khusus, hadiah digital, serta private invitation & QR Code.',
    highlight: 'Promo Rp200.000 · Full Custom · Payment Gateway',
    packageId: 'exclusive',
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    number: '01',
    name: 'BASIC INVITATION',
    originalPrice: 'Rp115.000',
    price: 'Rp50.000',
    subtitle: 'Template Pilihan',
    badge: 'Harga Promo',
    description: 'Undangan digital sederhana, praktis, dan tetap elegan.',
    domainNote: 'Template Pilihan',
    benefits: [
      'Informasi acara pernikahan',
      'Nama kedua mempelai',
      'Tanggal dan lokasi acara',
      'Integrasi Google Maps',
      'Countdown pernikahan',
      'Link undangan yang dapat dibagikan',
      'Template desain yang telah tersedia',
      'Pilihan tema/adat: Jawa, Sunda, Minang, Modern, dan lainnya',
      'Template dipilih sesuai tema pernikahan',
    ],
  },
  {
    id: 'premium',
    number: '02',
    name: 'PREMIUM INVITATION',
    originalPrice: 'Rp200.000',
    price: 'Rp80.000',
    subtitle: 'Custom Design',
    badge: 'Custom Design · Paling Populer',
    badgeVariant: 'popular',
    featured: true,
    description:
      'Undangan digital dengan tampilan lebih personal, desain custom, dan fitur interaktif untuk membuat momen pernikahan lebih berkesan.',
    domainNote: 'Custom Design',
    benefits: [
      'Seluruh fitur Basic Invitation',
      'Custom desain berdasarkan tema, konsep, dan referensi pelanggan',
      'Konsultasi konsep desain sebelum pengerjaan',
      'Penyesuaian warna, font, elemen visual, dan tata letak',
      'Animasi dan transisi',
      'Love Story perjalanan kedua mempelai',
      'Video prewedding',
      'Link yang dapat dibagikan',
      'Integrasi WhatsApp untuk komunikasi dan konfirmasi tamu',
      'Penambahan fitur sesuai kesepakatan dan kemampuan sistem',
      'Maksimal 2 kali revisi setelah konsep disepakati',
    ],
  },
  {
    id: 'exclusive',
    number: '03',
    name: 'EXCLUSIVE INVITATION',
    originalPrice: 'Rp350.000',
    price: 'Rp200.000',
    subtitle: 'Full Custom · Private Invitation',
    badge: 'Full Custom · Private Invitation',
    badgeVariant: 'exclusive',
    description:
      'Undangan digital eksklusif dengan desain khusus, fitur premium, hadiah digital, serta sistem private invitation dan QR Code untuk pengelolaan tamu saat acara.',
    domainNote: 'Full Custom · Private Invitation',
    benefits: [
      'Seluruh fitur Basic & Premium Invitation',
      'Custom desain eksklusif sesuai permintaan',
      'Link yang dapat dibagikan',
      'Konsultasi konsep dan kebutuhan sebelum pengerjaan',
      'Penyesuaian layout, warna, font, tampilan, dan elemen visual secara fleksibel',
      'Pengembangan desain dari referensi atau konsep pelanggan',
      'Fitur khusus sesuai kesepakatan',
      'Pengembangan fungsi dan interaksi tambahan',
      'Integrasi Payment Gateway',
      'Fitur hadiah digital untuk tamu',
      'Dana hadiah diteruskan ke rekening pemilik acara sesuai mekanisme penyedia layanan pembayaran',
      'Revisi dan penyesuaian desain sesuai kesepakatan',
    ],
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'contoh-basic-invitation',
    title: 'Naufal & Amanda — Basic Invitation',
    category: 'Basic Invitation',
    filterGroup: 'Basic Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Basic Invitation lengkap dengan sampul elegan, nama tamu undangan, tanggal acara, dan tautan subdomain aktif.',
    image: '/src/assets/images/basic_invitation_naufal_amanda_v2_1795521177636.jpg',
    isScreenshot: true,
    demoUrl: 'https://basic.vowsss.com/',
    recommendedPackage: 'Basic Invitation',
    demoPreview: {
      coupleNames: 'Naufal & Amanda',
      weddingDate: 'Minggu, 20 Desember 2026',
      venue: 'Lokasi Acara',
      city: 'Adat Jawa',
      quote: 'The Wedding Of Naufal & Amanda.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Basic Invitation',
    },
  },
  {
    id: 'contoh-basic-invitation-2',
    title: 'Putra & Putri — Basic Invitation',
    category: 'Basic Invitation',
    filterGroup: 'Basic Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Basic Invitation bernuansa monokrom modern elegan lengkap dengan musik latar, tombol bagikan, serta tautan website aktif.',
    image: '/assets/aistudio/_F1CBA086-E0E2-46BE-B6BB-8DF0C164D055__ea73922b.png',
    isScreenshot: true,
    demoUrl: 'https://standard2.vowsss.com/',
    recommendedPackage: 'Basic Invitation',
    demoPreview: {
      coupleNames: 'Putra & Putri',
      weddingDate: 'Minggu, 08 November 2026',
      venue: 'Lokasi Acara',
      city: 'Modern Monokrom',
      quote: 'The Wedding Of Putra & Putri.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Basic Invitation',
    },
  },
  {
    id: 'contoh-basic-khitanan-1',
    title: 'Muhammad Al-Fatih — Khitanan',
    category: 'Basic Invitation',
    filterGroup: 'Basic Invitation',
    eventType: 'Khitanan',
    description:
      'Contoh nyata website undangan walimatul khitan digital paket Basic Invitation bernuansa krem dan emas Islami yang elegan lengkap dengan tautan website aktif.',
    image: '/assets/aistudio/_9F7201C4-9A54-4F29-98B2-126650CB9329__b53e1790.png',
    isScreenshot: true,
    demoUrl: 'https://khitanan1.vowsss.com/',
    recommendedPackage: 'Basic Invitation',
    demoPreview: {
      coupleNames: 'Muhammad Al-Fatih',
      weddingDate: 'Sabtu, 19 Desember 2026',
      venue: 'Lokasi Acara',
      city: 'Walimatul Khitan',
      quote: 'Dengan penuh rasa syukur — Undangan Walimatul Khitan Muhammad Al-Fatih.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Basic Invitation · Khitanan',
    },
  },
  {
    id: 'contoh-premium-invitation-1',
    title: 'Putra & Putri — Premium Invitation',
    category: 'Premium Invitation',
    filterGroup: 'Premium Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Premium Invitation bernuansa klasik maroon dan emas dengan bingkai elegan serta tautan website aktif.',
    image: '/assets/aistudio/a254b4e7-d698-45d4-a4f6-499328462a14_208902e3.jpg',
    isScreenshot: true,
    demoUrl: 'https://premiumtamplate1.vowsss.com/',
    recommendedPackage: 'Premium Invitation',
    demoPreview: {
      coupleNames: 'Putra & Putri',
      weddingDate: 'Sabtu, 19 Desember 2026',
      venue: 'Lokasi Acara',
      city: 'Klasik Nusantara',
      quote: 'The Wedding of Putra & Putri.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Premium Invitation',
    },
  },
  {
    id: 'contoh-premium-invitation-2',
    title: 'Adinda & John — Premium Invitation',
    category: 'Premium Invitation',
    filterGroup: 'Premium Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Premium Invitation bernuansa artistik batik dan ilustrasi klasik cokelat krem lengkap dengan musik latar serta tautan website aktif.',
    image: '/assets/aistudio/_A9EACA31-B0B5-45BF-858F-5A042F54024F__78ba2702.png',
    isScreenshot: true,
    demoUrl: 'https://premium2.vowsss.com/',
    recommendedPackage: 'Premium Invitation',
    demoPreview: {
      coupleNames: 'Adinda & John',
      weddingDate: 'Sabtu, 26 Desember 2026',
      venue: 'Lokasi Acara',
      city: 'Artistik Batik',
      quote: 'Adinda & John.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Premium Invitation',
    },
  },
  {
    id: 'contoh-premium-invitation-3',
    title: 'Sekar & Bagas — Premium Invitation',
    category: 'Premium Invitation',
    filterGroup: 'Premium Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Premium Invitation bernuansa adat Jawa klasik hitam dan emas yang elegan lengkap dengan tautan website aktif.',
    image: '/assets/aistudio/_C72DECAA-FB5D-4037-AD3E-0B63ABDDFC18__80cd7ea2.png',
    isScreenshot: true,
    demoUrl: 'https://premium3.vowsss.com/',
    recommendedPackage: 'Premium Invitation',
    demoPreview: {
      coupleNames: 'Sekar & Bagas',
      weddingDate: 'Minggu, 27 Desember 2026',
      venue: 'Lokasi Acara',
      city: 'Adat Jawa Klasik',
      quote: 'The Wedding of Sekar & Bagas.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Premium Invitation',
    },
  },
  {
    id: 'contoh-premium-khitanan-1',
    title: 'Muhammad Rafka — Khitanan (Premium Invitation)',
    category: 'Premium Invitation',
    filterGroup: 'Premium Invitation',
    eventType: 'Khitanan',
    description:
      'Contoh nyata website undangan walimatul khitan digital paket Premium Invitation bernuansa cokelat klasik dengan ornamen emas elegan serta tautan website aktif.',
    image: '/assets/aistudio/_82789DA1-28EF-46B9-85F0-8EB4FF05B716__f3aaf385.png',
    isScreenshot: true,
    demoUrl: 'https://khitananprem1.vowsss.com/',
    recommendedPackage: 'Premium Invitation',
    demoPreview: {
      coupleNames: 'Muhammad Rafka',
      weddingDate: 'Sesuai Jadwal Acara',
      venue: 'Lokasi Acara',
      city: 'Walimatul Khitan',
      quote: 'Walimatul Khitan — Muhammad Rafka.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Premium Invitation · Khitanan',
    },
  },
  {
    id: 'contoh-exclusive-invitation-1',
    title: 'Design & Presets — Exclusive Invitation',
    category: 'Exclusive Invitation',
    filterGroup: 'Exclusive Invitation',
    eventType: 'Wedding',
    description:
      'Contoh nyata website undangan digital paket Exclusive Invitation bernuansa adat Jawa klasik dengan ornamen batik elegan, latar merah marun mewah, serta tautan website aktif.',
    image: '/assets/aistudio/3c1fd54d-bbfc-4cd2-a837-a27e17d64f78_f70c448c.jpg',
    isScreenshot: true,
    demoUrl: 'https://exclusife.vowsss.com/',
    recommendedPackage: 'Exclusive Invitation',
    demoPreview: {
      coupleNames: 'Design & Presets',
      weddingDate: 'Jumat, 08 Januari 2027',
      venue: 'Lokasi Acara',
      city: 'Adat Jawa Batik Mewah',
      quote: 'The Wedding Of Design & Presets.',
      accentHex: '#0A0A0A',
      surfaceHex: '#FFFFFF',
      inkHex: '#0A0A0A',
      motifLabel: 'Exclusive Invitation',
    },
  },
];

export const ORDER_STEPS: OrderStep[] = [
  {
    step: '01',
    title: 'Pilih Paket',
    description: 'Pelanggan memilih paket yang sesuai dengan kebutuhan.',
    iconName: 'package',
  },
  {
    step: '02',
    title: 'Hubungi Kami',
    description: 'Pelanggan menghubungi admin melalui WhatsApp.',
    iconName: 'message',
  },
  {
    step: '03',
    title: 'Kirim Data',
    description: 'Pelanggan mengirimkan informasi kedua mempelai dan detail acara.',
    iconName: 'file',
  },
  {
    step: '04',
    title: 'Proses Desain',
    description: 'Undangan mulai dikerjakan sesuai paket yang dipilih.',
    iconName: 'palette',
  },
  {
    step: '05',
    title: 'Review',
    description: 'Pelanggan melihat hasil undangan dan melakukan penyesuaian sesuai ketentuan paket.',
    iconName: 'eye',
  },
  {
    step: '06',
    title: 'Publikasi',
    description: 'Undangan selesai dan link dibagikan kepada pelanggan.',
    iconName: 'send',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Apa itu undangan digital?',
    answer:
      'Undangan digital adalah undangan berbasis halaman website yang dirancang khusus untuk menyampaikan informasi acara secara elegan, praktis, dan interaktif. Tamu dapat melihat detail acara, peta lokasi, galeri foto, hingga mengirim ucapan langsung dari ponsel mereka.',
  },
  {
    question: 'Bagaimana cara memesan undangan?',
    answer:
      'Anda cukup memilih paket yang diinginkan pada bagian Pricelist lalu menekan tombol "Pesan Paket Ini". Anda akan diarahkan langsung ke WhatsApp admin kami dengan pesan otomatis, kemudian kami akan memandu pengiriman data serta detail acara.',
  },
  {
    question: 'Apakah undangan bisa dibuka melalui HP?',
    answer:
      'Ya, seluruh undangan digital yang kami buat bersifat responsif dan dioptimalkan khusus agar tampil rapi, ringan, dan nyaman dibaca di berbagai ukuran layar smartphone maupun tablet dan komputer.',
  },
  {
    question: 'Apakah undangan bisa dibagikan melalui WhatsApp?',
    answer:
      'Tentu bisa. Setelah selesai, Anda akan mendapatkan tautan (link) undangan khusus yang sangat mudah disalin dan dibagikan melalui WhatsApp, Instagram, maupun media pesan lainnya kepada seluruh daftar tamu.',
  },
  {
    question: 'Apakah desain bisa disesuaikan dengan tema acara?',
    answer:
      'Bisa. Kami menyediakan pilihan tema mulai dari Modern Minimalis, Floral Romantic, Elegant Luxury, hingga tema adat seperti Jawa, Sunda, Minang, dan lainnya. Untuk paket Premium dan Exclusive, warna, font, elemen visual, hingga tata letak dapat dirancang khusus sesuai konsep acara Anda.',
  },
  {
    question: 'Apakah bisa menggunakan foto dan video sendiri?',
    answer:
      'Bisa. Pada paket Premium dan Exclusive Invitation Anda dapat menyematkan foto, kisah perjalanan (Love Story), serta video prewedding pribadi sesuai konsep acara.',
  },
  {
    question: 'Apakah bisa melakukan revisi?',
    answer:
      'Ya. Kami memberikan kesempatan review sebelum undangan dipublikasikan. Pada paket Premium tersedia maksimal 2 kali revisi setelah konsep disepakati, dan pada paket Exclusive revisi serta penyesuaian desain dilakukan sesuai kesepakatan bersama.',
  },
  {
    question: 'Apakah tamu bisa memberikan ucapan dan konfirmasi kehadiran?',
    answer:
      'Ya, pada paket Premium dan Exclusive Invitation tersedia integrasi WhatsApp untuk komunikasi dan konfirmasi tamu, serta sistem private invitation dan QR Code untuk pengelolaan tamu pada paket Exclusive.',
  },
  {
    question: 'Apakah tersedia fitur hadiah digital?',
    answer:
      'Tersedia pada paket Exclusive Invitation, lengkap dengan integrasi Payment Gateway dan fitur hadiah digital untuk tamu di mana dana hadiah diteruskan ke rekening pemilik acara sesuai mekanisme penyedia layanan pembayaran.',
  },
  {
    question: 'Berapa lama proses pembuatan undangan?',
    answer:
      'Untuk paket Basic berbasis template, pengerjaan umumnya memakan waktu 1 hingga 3 hari kerja setelah seluruh data diterima. Untuk paket Premium dan Exclusive dengan desain custom, estimasi pengerjaan sekitar 3 hingga 7 hari kerja sesuai tingkat kerumitan konsep yang disepakati.',
  },
];
