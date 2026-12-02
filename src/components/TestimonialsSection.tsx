import { TestimonialForm } from './TestimonialForm';
import { TestimonialList } from './TestimonialList';

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="bg-[#FAFAFA] py-16 md:py-24 border-t border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="text-sm font-medium text-[#525252] tracking-wide mb-3">
            Testimoni Pelanggan
          </p>
          <h2
            className="font-sans font-semibold text-[#0A0A0A] leading-tight tracking-tight mb-4"
            style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
          >
            Cerita &amp; Ulasan Pelanggan Vowsss Digital
          </h2>
          <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
            Lihat pengalaman pelanggan yang telah mempercayakan undangan digital mereka kepada kami,
            atau kirimkan ulasanmu langsung secara online.
          </p>
        </div>

        {/* Two Main Columns: List + Submission Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <TestimonialList />
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <TestimonialForm />
          </div>
        </div>
      </div>
    </section>
  );
}
