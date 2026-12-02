import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  where,
  type FirestoreError,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  TESTIMONIAL_CONSTRAINTS,
  type CreateTestimonialInput,
  type PublicTestimonial,
} from '../types/testimonial';
import { validateEmailAddress } from './emailValidationService';

const TESTIMONIALS_COLLECTION = 'testimonials';
const COOLDOWN_STORAGE_KEY = 'vowsss_testimonial_last_submit_at';
const LAST_MESSAGE_STORAGE_KEY = 'vowsss_testimonial_last_msg_sig';

export function sanitizePlainText(value: string): string {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\r\n?/g, '\n')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function getRemainingCooldownSeconds(): number {
  try {
    const raw = window.localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const lastSubmit = Number(raw);
    if (!Number.isFinite(lastSubmit)) return 0;
    const elapsed = Date.now() - lastSubmit;
    if (elapsed < TESTIMONIAL_CONSTRAINTS.SUBMIT_COOLDOWN_MS) {
      return Math.ceil((TESTIMONIAL_CONSTRAINTS.SUBMIT_COOLDOWN_MS - elapsed) / 1000);
    }
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
  return 0;
}

function isDuplicateRecentMessage(message: string): boolean {
  try {
    const lastSig = window.localStorage.getItem(LAST_MESSAGE_STORAGE_KEY);
    const currentSig = message.toLowerCase();
    return Boolean(lastSig && lastSig === currentSig);
  } catch {
    return false;
  }
}

function recordSuccessfulSubmission(message: string): void {
  try {
    window.localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
    window.localStorage.setItem(LAST_MESSAGE_STORAGE_KEY, message.toLowerCase());
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

function mapSnapshotToPublicTestimonial(docSnap: QueryDocumentSnapshot): PublicTestimonial {
  const data = docSnap.data();

  let createdAt: Date | null = null;
  if (data.createdAt instanceof Timestamp) {
    createdAt = data.createdAt.toDate();
  }

  const rawRating = typeof data.rating === 'number' ? Math.round(data.rating) : 5;
  const clampedRating = Math.min(
    TESTIMONIAL_CONSTRAINTS.RATING_MAX,
    Math.max(TESTIMONIAL_CONSTRAINTS.RATING_MIN, rawRating)
  );

  // Alamat email sengaja tidak diambil maupun diteruskan ke komponen publik
  return {
    id: docSnap.id,
    name: typeof data.name === 'string' ? sanitizePlainText(data.name) : 'Pelanggan',
    rating: clampedRating,
    message: typeof data.message === 'string' ? sanitizePlainText(data.message) : '',
    emailStatus: 'VALID',
    publicationStatus: 'APPROVED',
    createdAt,
  };
}

export interface SubscribeTestimonialsResult {
  testimonials: PublicTestimonial[];
  hasMore: boolean;
}

/**
 * Mengambil testimoni berstatus APPROVED secara realtime dengan paginasi limit.
 * Tidak mengambil seluruh dokumen sekaligus.
 */
export function subscribeApprovedTestimonials(
  pageLimit: number,
  onData: (result: SubscribeTestimonialsResult) => void,
  onError: (message: string) => void
): () => void {
  const safeLimit = Math.max(TESTIMONIAL_CONSTRAINTS.PAGE_SIZE, pageLimit);
  const collectionRef = collection(db, TESTIMONIALS_COLLECTION);

  let activeUnsubscribe: (() => void) | null = null;
  let isDisposed = false;

  const startIndexedListener = () => {
    const q = query(
      collectionRef,
      where('publicationStatus', '==', 'APPROVED'),
      orderBy('createdAt', 'desc'),
      limit(safeLimit + 1)
    );

    activeUnsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (isDisposed) return;
        const docs = snapshot.docs;
        const hasMore = docs.length > safeLimit;
        const visibleDocs = hasMore ? docs.slice(0, safeLimit) : docs;
        onData({
          testimonials: visibleDocs.map(mapSnapshotToPublicTestimonial),
          hasMore,
        });
      },
      (error: FirestoreError) => {
        if (isDisposed) return;
        if (error.code === 'failed-precondition') {
          // Jika composite index belum dibuat di Firestore, fallback aman dengan sort di memori
          console.warn(
            'Firestore composite index untuk testimonials (publicationStatus + createdAt) belum tersedia, menggunakan pengurutan fallback.',
            error.message
          );
          startFallbackListener();
          return;
        }

        try {
          handleFirestoreError(error, OperationType.LIST, TESTIMONIALS_COLLECTION);
        } catch {
          onError('Gagal memuat testimoni dari server. Silakan muat ulang beberapa saat lagi.');
        }
      }
    );
  };

  const startFallbackListener = () => {
    if (activeUnsubscribe) {
      activeUnsubscribe();
      activeUnsubscribe = null;
    }

    const fallbackQuery = query(
      collectionRef,
      where('publicationStatus', '==', 'APPROVED'),
      limit(safeLimit + 1)
    );

    activeUnsubscribe = onSnapshot(
      fallbackQuery,
      (snapshot) => {
        if (isDisposed) return;
        const mapped = snapshot.docs
          .map(mapSnapshotToPublicTestimonial)
          .sort((a, b) => (b.createdAt?.getTime() ?? 0) - (a.createdAt?.getTime() ?? 0));

        const hasMore = mapped.length > safeLimit;
        onData({
          testimonials: hasMore ? mapped.slice(0, safeLimit) : mapped,
          hasMore,
        });
      },
      (error: FirestoreError) => {
        if (isDisposed) return;
        try {
          handleFirestoreError(error, OperationType.LIST, TESTIMONIALS_COLLECTION);
        } catch {
          onError('Gagal memuat testimoni dari server. Silakan muat ulang beberapa saat lagi.');
        }
      }
    );
  };

  startIndexedListener();

  return () => {
    isDisposed = true;
    if (activeUnsubscribe) {
      activeUnsubscribe();
    }
  };
}

export type SubmitTestimonialResult =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      message: string;
    };

export async function submitTestimonial(
  input: CreateTestimonialInput
): Promise<SubmitTestimonialResult> {
  const sanitizedName = sanitizePlainText(input.name);
  const sanitizedMessage = sanitizePlainText(input.message);
  const rating = Math.round(input.rating);

  if (
    sanitizedName.length < TESTIMONIAL_CONSTRAINTS.NAME_MIN_LENGTH ||
    sanitizedName.length > TESTIMONIAL_CONSTRAINTS.NAME_MAX_LENGTH
  ) {
    return {
      ok: false,
      message: `Nama lengkap wajib diisi (${TESTIMONIAL_CONSTRAINTS.NAME_MIN_LENGTH}–${TESTIMONIAL_CONSTRAINTS.NAME_MAX_LENGTH} karakter).`,
    };
  }

  if (
    !Number.isInteger(rating) ||
    rating < TESTIMONIAL_CONSTRAINTS.RATING_MIN ||
    rating > TESTIMONIAL_CONSTRAINTS.RATING_MAX
  ) {
    return {
      ok: false,
      message: 'Silakan pilih rating bintang terlebih dahulu (1 sampai 5).',
    };
  }

  if (
    sanitizedMessage.length < TESTIMONIAL_CONSTRAINTS.MESSAGE_MIN_LENGTH ||
    sanitizedMessage.length > TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH
  ) {
    return {
      ok: false,
      message: `Pesan testimoni harus berisi ${TESTIMONIAL_CONSTRAINTS.MESSAGE_MIN_LENGTH}–${TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH} karakter.`,
    };
  }

  const cooldownRemaining = getRemainingCooldownSeconds();
  if (cooldownRemaining > 0) {
    return {
      ok: false,
      message: `Mohon tunggu ${cooldownRemaining} detik sebelum mengirim testimoni berikutnya.`,
    };
  }

  if (isDuplicateRecentMessage(sanitizedMessage)) {
    return {
      ok: false,
      message: 'Testimoni yang sama baru saja dikirim. Silakan tulis pengalaman yang berbeda.',
    };
  }

  // Pemeriksaan email otomatis: Syntax -> Domain -> MX Record -> Disposable
  const emailValidation = await validateEmailAddress(input.email);
  if (!emailValidation.ok) {
    return {
      ok: false,
      message: emailValidation.message,
    };
  }

  try {
    await addDoc(collection(db, TESTIMONIALS_COLLECTION), {
      name: sanitizedName,
      email: emailValidation.normalizedEmail,
      rating,
      message: sanitizedMessage,
      emailStatus: 'VALID',
      publicationStatus: 'PENDING',
      createdAt: serverTimestamp(),
    });

    recordSuccessfulSubmission(sanitizedMessage);

    return {
      ok: true,
      message:
        'Terima kasih telah berbagi pengalaman bersama Vowsss Digital! Testimoni kamu berhasil dikirim dan sedang menunggu persetujuan.',
    };
  } catch (error) {
    try {
      handleFirestoreError(error, OperationType.CREATE, TESTIMONIALS_COLLECTION);
    } catch {
      return {
        ok: false,
        message: 'Gagal menyimpan testimoni ke server. Silakan coba beberapa saat lagi.',
      };
    }
  }
}
