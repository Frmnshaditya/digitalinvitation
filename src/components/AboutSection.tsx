import { useEffect, useState } from 'react';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ABOUT_ADVANTAGES, PORTFOLIO_ITEMS, PRICING_PACKAGES } from '../data/siteData';

export function AboutSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slides = PORTFOLIO_ITEMS;
  const currentSlide = slides[activeIndex % slides.length];
  const currentPkg = PRICING_PACKAGES.find(
    (pkg) => pkg.name.toLowerCase() === currentSlide.recommendedPackage.toLowerCase()
  );

  useEffect(() => {
    if (isPaused || slides.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section id="tentang-kami" className="bg-[#F5F5F5] py-16 md:py-24 border-y border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Rotating Template Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="w-full p-2.5 bg-white border border-[#E5E5E5] rounded-lg flex flex-col">
              <div className="relative w-full h-[360px] sm:h-[430px] lg:h-full lg:min-h-[460px] overflow-hidden rounded-md bg-[#FAF6F4]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.01 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 p-3 pb-14 flex items-center justify-center"
                  >
                    <img
                      src={currentSlide.image}
                      alt={`Contoh tampilan ${currentSlide.title}`}
                      className="w-full h-full object-contain rounded-sm"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom Caption & Slide Controls */}
                <div className="absolute inset-x-0 bottom-0 z-10 px-3.5 py-2.5 bg-white/95 backdrop-blur-xs border-t border-[#E5E5E5] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-[#525252]">
                      <span className="truncate">{currentSlide.category}</span>
                      {currentPkg && (
                        <>
                          <span aria-hidden="true">·</span>
                          {currentPkg.originalPrice && (
                            <span className="line-through text-[#737373] tabular-nums">
                              {currentPkg.originalPrice}
                            </span>
                          )}
                          <span className="font-semibold text-[#0A0A0A] tabular-nums">
                            {currentPkg.price}
                          </span>
                          {currentPkg.originalPrice && (
                            <span className="px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide bg-[#0A0A0A] text-white rounded">
                              Promo
                            </span>
                          )}
                        </>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-[#0A0A0A] truncate">
                      {currentSlide.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Template sebelumnya"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white text-[#0A0A0A] border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Template berikutnya"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-md bg-white text-[#0A0A0A] border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Brand Story & Advantages */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-sm font-medium text-[#525252] tracking-wide mb-3">
              Tentang Kami
            </p>
            <h2
              className="font-sans font-semibold text-[#0A0A0A] leading-tight tracking-tight mb-5"
              style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', textWrap: 'balance' }}
            >
              Menyampaikan Kabar Bahagia dengan Cara yang Lebih Personal dan Berkesan
            </h2>
            <p className="text-base text-[#525252] leading-relaxed mb-8 max-w-2xl">
              Kami percaya bahwa setiap momen memiliki cerita yang istimewa. Melalui undangan
              digital, kami ingin membantu menyampaikan kabar bahagia dan informasi acara dengan cara
              yang lebih praktis, menarik, dan berkesan — didukung beragam pilihan desain dan fitur
              yang dapat disesuaikan.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-6 border-t border-[#E5E5E5]">
              {ABOUT_ADVANTAGES.map((adv) => (
                <div key={adv.title} className="flex items-start gap-3">
                  <span className="mt-1 w-5 h-5 rounded-full bg-[#0A0A0A] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={2.5} />
                  </span>
                  <div>
                    <h3 className="font-sans text-sm sm:text-base font-semibold text-[#0A0A0A] mb-1">
                      {adv.title}
                    </h3>
                    <p className="text-sm text-[#525252] leading-relaxed">{adv.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
