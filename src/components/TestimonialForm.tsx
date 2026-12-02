import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send, ShieldCheck, Star, X } from 'lucide-react';
import { validateEmailAddress, validateEmailSyntax } from '../services/emailValidationService';
import { sanitizePlainText, submitTestimonial } from '../services/testimonialService';
import { TESTIMONIAL_CONSTRAINTS } from '../types/testimonial';

const RATING_LABELS: Record<number, string> = {
  1: 'Kurang Memuaskan',
  2: 'Cukup',
  3: 'Baik',
  4: 'Sangat Baik',
  5: 'Luar Biasa',
};

export function TestimonialForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number>(0);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [emailCheck, setEmailCheck] = useState<{
    status: 'idle' | 'checking' | 'valid' | 'invalid' | 'api_error';
    checkedEmail: string;
    message?: string;
  }>({
    status: 'idle',
    checkedEmail: '',
  });
  const validationSeqRef = useRef(0);

  const activeStarPreview = hoveredRating || rating;
  const trimmedMessageLength = sanitizePlainText(message).length;

  const runLiveEmailCheck = async (rawValue: string) => {
    const trimmed = rawValue.trim();
    if (!trimmed) {
      validationSeqRef.current += 1;
      setEmailCheck({ status: 'idle', checkedEmail: '' });
      return;
    }

    const seq = ++validationSeqRef.current;
    const syntax = validateEmailSyntax(trimmed);

    if (!syntax.valid) {
      setEmailCheck({
        status: 'invalid',
        checkedEmail: trimmed.toLowerCase(),
        message: 'Alamat email tidak dapat divalidasi. Silakan periksa kembali alamat email kamu.',
      });
      return;
    }

    setEmailCheck({
      status: 'checking',
      checkedEmail: syntax.normalized,
    });

    const result = await validateEmailAddress(trimmed);
    if (seq !== validationSeqRef.current) {
      return;
    }

    if (result.ok) {
      setEmailCheck({
        status: 'valid',
        checkedEmail: result.normalizedEmail,
        message: 'Email valid (format, domain, MX record, dan bukan email sementara).',
      });
    } else if (result.reason === 'API_ERROR') {
      setEmailCheck({
        status: 'api_error',
        checkedEmail: syntax.normalized,
        message: result.message,
      });
    } else {
      setEmailCheck({
        status: 'invalid',
        checkedEmail: syntax.normalized,
        message: result.message,
      });
    }
  };

  useEffect(() => {
    const trimmed = email.trim();
    if (!trimmed) {
      validationSeqRef.current += 1;
      setEmailCheck({ status: 'idle', checkedEmail: '' });
      return;
    }

    // Jika sudah pernah dicek untuk nilai persis sama, tidak perlu cek ulang saat render
    if (
      emailCheck.checkedEmail === trimmed.toLowerCase() &&
      emailCheck.status !== 'idle'
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      void runLiveEmailCheck(email);
    }, 650);

    return () => {
      window.clearTimeout(timer);
    };
  }, [email]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const cleanName = sanitizePlainText(name);
    const cleanEmail = email.trim();
    const cleanMessage = sanitizePlainText(message);

    if (!cleanName) {
      setFeedback({ type: 'error', text: 'Nama lengkap wajib diisi.' });
      return;
    }

    if (
      cleanName.length < TESTIMONIAL_CONSTRAINTS.NAME_MIN_LENGTH ||
      cleanName.length > TESTIMONIAL_CONSTRAINTS.NAME_MAX_LENGTH
    ) {
      setFeedback({
        type: 'error',
        text: `Nama lengkap harus terdiri dari ${TESTIMONIAL_CONSTRAINTS.NAME_MIN_LENGTH}–${TESTIMONIAL_CONSTRAINTS.NAME_MAX_LENGTH} karakter.`,
      });
      return;
    }

    if (!cleanEmail) {
      setFeedback({ type: 'error', text: 'Alamat email wajib diisi.' });
      return;
    }

    if (rating < TESTIMONIAL_CONSTRAINTS.RATING_MIN || rating > TESTIMONIAL_CONSTRAINTS.RATING_MAX) {
      setFeedback({ type: 'error', text: 'Silakan pilih rating bintang terlebih dahulu (1–5).' });
      return;
    }

    if (!cleanMessage) {
      setFeedback({ type: 'error', text: 'Pesan testimoni wajib diisi.' });
      return;
    }

    if (
      cleanMessage.length < TESTIMONIAL_CONSTRAINTS.MESSAGE_MIN_LENGTH ||
      cleanMessage.length > TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH
    ) {
      setFeedback({
        type: 'error',
        text: `Pesan testimoni harus terdiri dari ${TESTIMONIAL_CONSTRAINTS.MESSAGE_MIN_LENGTH}–${TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH} karakter.`,
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitTestimonial({
        name: cleanName,
        email: cleanEmail,
        rating,
        message: cleanMessage,
      });

      if (result.ok) {
        validationSeqRef.current += 1;
        setFeedback({ type: 'success', text: result.message });
        setName('');
        setEmail('');
        setEmailCheck({ status: 'idle', checkedEmail: '' });
        setRating(0);
        setHoveredRating(0);
        setMessage('');
      } else {
        setFeedback({ type: 'error', text: result.message });
      }
    } catch {
      setFeedback({
        type: 'error',
        text: 'Terjadi kesalahan saat memproses testimoni. Silakan coba beberapa saat lagi.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-[#E5E5E5] rounded-lg p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="font-sans text-xl sm:text-2xl font-semibold tracking-tight text-[#0A0A0A] mb-2">
          Tulis Testimoni Kamu
        </h3>
        <p className="text-sm text-[#525252] leading-relaxed">
          Bagikan pengalamanmu memesan undangan digital di Vowsss Digital tanpa perlu login atau OTP.
        </p>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`mb-5 p-4 rounded-md border flex items-start gap-3 text-sm leading-relaxed ${
            feedback.type === 'success'
              ? 'bg-[#F0FDF4] border-[#BBF7D0] text-[#166534]'
              : 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#16A34A]" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Nama Lengkap */}
        <div>
          <label
            htmlFor="testimonial-name"
            className="block text-sm font-medium text-[#0A0A0A] mb-1.5"
          >
            Nama Lengkap <span className="text-[#DC2626]">*</span>
          </label>
          <input
            id="testimonial-name"
            type="text"
            required
            maxLength={TESTIMONIAL_CONSTRAINTS.NAME_MAX_LENGTH}
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={isSubmitting}
            placeholder="Contoh: Naufal & Amanda"
            className="w-full px-4 py-2.5 text-sm bg-white border border-[#D4D4D4] rounded-md text-[#0A0A0A] placeholder:text-[#737373] focus:outline-none focus:border-[#0A0A0A] disabled:bg-[#F5F5F5]"
          />
        </div>

        {/* Alamat Email */}
        <div>
          <label
            htmlFor="testimonial-email"
            className="block text-sm font-medium text-[#0A0A0A] mb-1.5"
          >
            Alamat Email <span className="text-[#DC2626]">*</span>
          </label>
          <div className="relative">
            <input
              id="testimonial-email"
              type="email"
              required
              maxLength={TESTIMONIAL_CONSTRAINTS.EMAIL_MAX_LENGTH}
              value={email}
              onChange={(e) => {
                const nextValue = e.target.value;
                setEmail(nextValue);
                if (emailCheck.status !== 'idle') {
                  setEmailCheck({ status: 'idle', checkedEmail: '' });
                }
              }}
              onBlur={() => {
                const trimmed = email.trim();
                if (
                  trimmed &&
                  (emailCheck.status === 'idle' ||
                    emailCheck.checkedEmail !== trimmed.toLowerCase())
                ) {
                  void runLiveEmailCheck(email);
                }
              }}
              disabled={isSubmitting}
              placeholder="nama@domain.com"
              aria-invalid={emailCheck.status === 'invalid' || emailCheck.status === 'api_error'}
              className={`w-full pl-4 pr-10 py-2.5 text-sm bg-white border rounded-md text-[#0A0A0A] placeholder:text-[#737373] focus:outline-none disabled:bg-[#F5F5F5] transition-colors ${
                emailCheck.status === 'valid'
                  ? 'border-[#1D9BF0] focus:border-[#1D9BF0]'
                  : emailCheck.status === 'invalid' || emailCheck.status === 'api_error'
                    ? 'border-[#DC2626] focus:border-[#DC2626]'
                    : 'border-[#D4D4D4] focus:border-[#0A0A0A]'
              }`}
            />

            {/* Status Icon Tanpa Background */}
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
              {emailCheck.status === 'checking' && (
                <Loader2 className="w-4 h-4 text-[#737373] animate-spin" aria-label="Memeriksa email" />
              )}
              {emailCheck.status === 'valid' && (
                <img
                  src="/icons/verified-blue.png"
                  alt="Email valid"
                  className="w-4 h-4 object-contain"
                />
              )}
              {(emailCheck.status === 'invalid' || emailCheck.status === 'api_error') && (
                <X
                  className="w-4 h-4 text-[#DC2626]"
                  strokeWidth={2.75}
                  aria-label="Email tidak valid"
                />
              )}
            </div>
          </div>

          {emailCheck.status === 'checking' && (
            <p className="mt-1.5 text-xs text-[#525252]">
              Sedang memeriksa keaktifan domain dan MX record email...
            </p>
          )}
          {emailCheck.status === 'valid' && (
            <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#0284C7]">
              <img
                src="/icons/verified-blue.png"
                alt=""
                aria-hidden="true"
                className="w-3.5 h-3.5 object-contain shrink-0"
              />
              <span>{emailCheck.message}</span>
            </p>
          )}
          {(emailCheck.status === 'invalid' || emailCheck.status === 'api_error') &&
            emailCheck.message && (
              <p className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-[#DC2626]">
                <X className="w-3.5 h-3.5 shrink-0 mt-0.5" strokeWidth={2.75} />
                <span>{emailCheck.message}</span>
              </p>
            )}

          <p className="mt-1.5 flex items-start gap-1.5 text-[11px] text-[#737373] leading-relaxed">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#525252]" />
            <span>
              Email tidak akan ditampilkan ke publik. Pemeriksaan otomatis hanya mengecek format,
              domain aktif, MX record, dan anti-disposable (bukan verifikasi kepemilikan email).
            </span>
          </p>
        </div>

        {/* Rating Bintang */}
        <div>
          <span className="block text-sm font-medium text-[#0A0A0A] mb-2">
            Rating Kepuasan <span className="text-[#DC2626]">*</span>
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="radiogroup"
              aria-label="Pilih rating bintang 1 sampai 5"
              onMouseLeave={() => setHoveredRating(0)}
              className="inline-flex items-center gap-1.5 p-1.5 bg-[#FAFAFA] border border-[#E5E5E5] rounded-md"
            >
              {[1, 2, 3, 4, 5].map((starValue) => {
                const isSelected = starValue <= activeStarPreview;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={rating === starValue}
                    aria-label={`${starValue} bintang`}
                    disabled={isSubmitting}
                    onMouseEnter={() => setHoveredRating(starValue)}
                    onClick={() => setRating(starValue)}
                    className="p-1 rounded transition-transform duration-100 hover:scale-110 focus-visible:outline-2 focus-visible:outline-[#0A0A0A] disabled:cursor-not-allowed"
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        isSelected
                          ? 'fill-[#F59E0B] text-[#F59E0B]'
                          : 'fill-transparent text-[#A3A3A3]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="text-xs font-medium text-[#525252]">
              {activeStarPreview > 0
                ? `${activeStarPreview}/5 · ${RATING_LABELS[activeStarPreview]}`
                : 'Pilih 1–5 bintang'}
            </span>
          </div>
        </div>

        {/* Pesan Testimoni */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label
              htmlFor="testimonial-message"
              className="block text-sm font-medium text-[#0A0A0A]"
            >
              Pesan Testimoni <span className="text-[#DC2626]">*</span>
            </label>
            <span className="text-xs text-[#737373] tabular-nums">
              {trimmedMessageLength}/{TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="testimonial-message"
            rows={4}
            required
            maxLength={TESTIMONIAL_CONSTRAINTS.MESSAGE_MAX_LENGTH}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={isSubmitting}
            placeholder="Ceritakan pengalamanmu mengenai desain, proses pemesanan, atau layanan Vowsss Digital..."
            className="w-full px-4 py-2.5 text-sm bg-white border border-[#D4D4D4] rounded-md text-[#0A0A0A] placeholder:text-[#737373] focus:outline-none focus:border-[#0A0A0A] resize-y min-h-[112px] disabled:bg-[#F5F5F5]"
          />
          <p className="mt-1 text-[11px] text-[#737373]">
            Minimal {TESTIMONIAL_CONSTRAINTS.MESSAGE_MIN_LENGTH} karakter. Testimoni baru akan
            ditinjau terlebih dahulu sebelum tampil publik.
          </p>
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Memeriksa Email &amp; Mengirim...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Kirim Testimoni</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
