import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import type { PublicTestimonial } from '../types/testimonial';

interface TestimonialCardProps {
  testimonial: PublicTestimonial;
  index: number;
}

const DATE_FORMATTER = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

export function TestimonialCard({ testimonial, index }: TestimonialCardProps) {
  const formattedDate = testimonial.createdAt
    ? DATE_FORMATTER.format(testimonial.createdAt)
    : 'Baru saja';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 5) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="group bg-white border border-[#E5E5E5] hover:border-[#5BE2E7] rounded-lg p-6 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        {/* Top Row: Star Rating + Date */}
        <div className="flex items-center justify-between gap-3">
          <div
            className="inline-flex items-center gap-1"
            aria-label={`Rating ${testimonial.rating} dari 5 bintang`}
          >
            {[1, 2, 3, 4, 5].map((starValue) => {
              const filled = starValue <= testimonial.rating;
              return (
                <Star
                  key={starValue}
                  className={`w-4 h-4 ${
                    filled
                      ? 'fill-[#F59E0B] text-[#F59E0B]'
                      : 'fill-transparent text-[#D4D4D4]'
                  }`}
                />
              );
            })}
            <span className="ml-1.5 text-xs font-semibold text-[#0A0A0A] tabular-nums">
              {testimonial.rating}.0
            </span>
          </div>

          <time
            dateTime={testimonial.createdAt ? testimonial.createdAt.toISOString() : undefined}
            className="text-xs text-[#737373] tabular-nums shrink-0"
          >
            {formattedDate}
          </time>
        </div>

        {/* Plain Text Message (Never Raw HTML) */}
        <p className="text-sm sm:text-[15px] text-[#262626] leading-relaxed whitespace-pre-line break-words">
          &ldquo;{testimonial.message}&rdquo;
        </p>
      </div>

      {/* Bottom Row: Customer Name + Email Valid Badge */}
      <div className="pt-4 border-t border-[#F0F0F0] flex flex-wrap items-center justify-between gap-2">
        <p className="font-sans text-sm font-semibold text-[#0A0A0A] truncate">
          {testimonial.name}
        </p>

        <span
          title="Format, domain, dan MX record email lulus pemeriksaan otomatis (bukan verifikasi kepemilikan)"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0A0A0A] shrink-0"
        >
          <img
            src="/icons/verified-blue.png"
            alt="Centang biru email valid"
            className="w-4 h-4 object-contain shrink-0"
          />
          <span>Email Valid</span>
        </span>
      </div>
    </motion.article>
  );
}
