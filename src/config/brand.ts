/**
 * Konfigurasi Identitas Brand & Kontak
 * Ubah nilai di bawah ini untuk menyesuaikan nama brand, nomor WhatsApp, dan media sosial.
 */
export const BRAND_CONFIG = {
  name: 'digitalinvitation',
  tagline: 'Elegan dalam Tampilan, Praktis dalam Undangan.',
  year: 2026,
  contact: {
    // Gunakan format internasional tanpa tanda '+' atau spasi untuk tautan WhatsApp (contoh: 6281234567890)
    whatsappNumber: '628138012580',
    whatsappDisplay: '+62 813-8012-580',
    instagramHandle: '@vowsss.id',
    instagramUrl: 'https://www.instagram.com/vowsss.id?bqrl=M28yOW44YjBob3Qy',
    tiktokHandle: '@vowsss.id',
    tiktokUrl: 'https://www.tiktok.com/@vowsss.id?_r=1&_t=ZS-9BkbcmOvbqZ',
    email: 'Vowsss.id@gmail.com',
    websiteUrl: 'https://vowsss.com/',
    websiteDisplay: 'vowsss.com',
    studioCity: 'Jakarta & Melayani Seluruh Indonesia',
  },
} as const;

/**
 * Membuat tautan WhatsApp dengan pesan otomatis untuk pemesanan paket tertentu.
 */
export function buildPackageOrderUrl(packageName: string, price: string): string {
  const message = `Halo, saya tertarik untuk memesan undangan digital paket ${packageName} dengan harga ${price}. Boleh saya mendapatkan informasi lebih lanjut?`;
  return `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_CONSULTATION_MESSAGE =
  'Halo VowsssDigital!\n\nSaya tertarik untuk menggunakan jasa pembuatan undangan digital. Boleh minta informasi mengenai pilihan desain, fitur yang tersedia, serta daftar harga paket undangannya?\n\nTerima kasih!';

export const DEFAULT_EMAIL_SUBJECT = 'Konsultasi Pembuatan Undangan Digital — VowsssDigital';

/**
 * Membuat tautan WhatsApp untuk konsultasi umum atau tema khusus.
 */
export function buildConsultationUrl(customMessage?: string): string {
  return `https://wa.me/${BRAND_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(customMessage || DEFAULT_CONSULTATION_MESSAGE)}`;
}

/**
 * Membuat tautan mailto dengan subjek dan isi pesan otomatis ke email brand.
 */
export function buildEmailMailtoUrl(subject?: string, body?: string): string {
  const mailSubject = subject?.trim() || DEFAULT_EMAIL_SUBJECT;
  const mailBody = body?.trim() || DEFAULT_CONSULTATION_MESSAGE;
  return `mailto:${BRAND_CONFIG.contact.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
}

/**
 * Membuat tautan Gmail Web Compose dengan tujuan, subjek, dan isi pesan otomatis.
 */
export function buildGmailComposeUrl(subject?: string, body?: string): string {
  const mailSubject = subject?.trim() || DEFAULT_EMAIL_SUBJECT;
  const mailBody = body?.trim() || DEFAULT_CONSULTATION_MESSAGE;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BRAND_CONFIG.contact.email)}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;
}

