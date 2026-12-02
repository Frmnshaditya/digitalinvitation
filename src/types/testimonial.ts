export type EmailValidationStatus = 'VALID';
export type TestimonialPublicationStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export const TESTIMONIAL_CONSTRAINTS = {
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 80,
  EMAIL_MIN_LENGTH: 5,
  EMAIL_MAX_LENGTH: 160,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MESSAGE_MIN_LENGTH: 10,
  MESSAGE_MAX_LENGTH: 600,
  RATING_MIN: 1,
  RATING_MAX: 5,
  PAGE_SIZE: 6,
  SUBMIT_COOLDOWN_MS: 60_000,
} as const;

/**
 * Representasi testimoni publik untuk UI.
 * Alamat email secara eksplisit tidak disertakan pada tipe data publik.
 */
export interface PublicTestimonial {
  id: string;
  name: string;
  rating: number;
  message: string;
  emailStatus: EmailValidationStatus;
  publicationStatus: 'APPROVED';
  createdAt: Date | null;
}

export interface CreateTestimonialInput {
  name: string;
  email: string;
  rating: number;
  message: string;
}

export interface TestimonialSubmissionDocument {
  name: string;
  email: string;
  rating: number;
  message: string;
  emailStatus: EmailValidationStatus;
  publicationStatus: 'PENDING';
}
