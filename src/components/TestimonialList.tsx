import { useEffect, useState } from 'react';
import { MessageSquareQuote, RefreshCw, Star } from 'lucide-react';
import { subscribeApprovedTestimonials } from '../services/testimonialService';
import { TESTIMONIAL_CONSTRAINTS, type PublicTestimonial } from '../types/testimonial';
import { TestimonialCard } from './TestimonialCard';

export function TestimonialList() {
  const [testimonials, setTestimonials] = useState<PublicTestimonial[]>([]);
  const [pageLimit, setPageLimit] = useState<number>(TESTIMONIAL_CONSTRAINTS.PAGE_SIZE);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retrySeed, setRetrySeed] = useState(0);

  useEffect(() => {
    setErrorMessage(null);

    const unsubscribe = subscribeApprovedTestimonials(
      pageLimit,
      ({ testimonials: nextList, hasMore: nextHasMore }) => {
        setTestimonials(nextList);
        setHasMore(nextHasMore);
        setLoading(false);
        setLoadingMore(false);
      },
      (errMessage) => {
        setErrorMessage(errMessage);
        setLoading(false);
        setLoadingMore(false);
      }
    );

    return () => {
      unsubscribe();
    };
  }, [pageLimit, retrySeed]);

  const handleLoadMore = () => {
    setLoadingMore(true);
    setPageLimit((prev) => prev + TESTIMONIAL_CONSTRAINTS.PAGE_SIZE);
  };

  const averageRating =
    testimonials.length > 0
      ? (
          testimonials.reduce((sum, item) => sum + item.rating, 0) / testimonials.length
        ).toFixed(1)
      : null;

  return (
    <div className="space-y-6">
      {/* Sub-header & Rating Summary */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E5E5]">
        <div>
          <h3 className="font-sans text-lg sm:text-xl font-semibold text-[#0A0A0A] tracking-tight">
            Ulasan Pelanggan
          </h3>
          <p className="text-xs sm:text-sm text-[#525252]">
            Menampilkan testimoni pelanggan yang telah disetujui secara realtime.
          </p>
        </div>

        {averageRating && (
          <div className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-[#E5E5E5] rounded-md">
            <Star className="w-4 h-4 fill-[#F59E0B] text-[#F59E0B]" />
            <span className="text-sm font-semibold text-[#0A0A0A] tabular-nums">
              {averageRating}
            </span>
            <span className="text-xs text-[#737373] tabular-nums">
              ({testimonials.length} ulasan)
            </span>
          </div>
        )}
      </div>

      {/* Skeleton Loading State */}
      {loading ? (
        <div
          aria-label="Memuat daftar testimoni"
          className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
          {[1, 2, 3, 4].map((skeletonKey) => (
            <div
              key={skeletonKey}
              className="bg-white border border-[#E5E5E5] rounded-lg p-6 space-y-4 animate-pulse"
            >
              <div className="flex items-center justify-between">
                <div className="h-4 w-28 bg-[#E5E5E5] rounded" />
                <div className="h-3 w-16 bg-[#F0F0F0] rounded" />
              </div>
              <div className="space-y-2">
                <div className="h-3.5 w-full bg-[#F0F0F0] rounded" />
                <div className="h-3.5 w-5/6 bg-[#F0F0F0] rounded" />
                <div className="h-3.5 w-2/3 bg-[#F0F0F0] rounded" />
              </div>
              <div className="pt-4 border-t border-[#F0F0F0] flex items-center justify-between">
                <div className="h-4 w-24 bg-[#E5E5E5] rounded" />
                <div className="h-6 w-20 bg-[#F0F0F0] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : errorMessage ? (
        <div className="bg-white border border-[#E5E5E5] rounded-lg p-8 text-center space-y-4">
          <p className="text-sm text-[#525252]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => {
              setLoading(true);
              setRetrySeed((prev) => prev + 1);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] rounded-md transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Coba Muat Ulang</span>
          </button>
        </div>
      ) : testimonials.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-dashed border-[#D4D4D4] rounded-lg px-6 py-14 text-center">
          <div className="w-11 h-11 mx-auto mb-4 rounded-lg bg-[#F5F5F5] border border-[#E5E5E5] flex items-center justify-center text-[#0A0A0A]">
            <MessageSquareQuote className="w-5 h-5" />
          </div>
          <h4 className="font-sans text-lg font-semibold text-[#0A0A0A] tracking-tight mb-2">
            Belum ada testimoni yang ditampilkan
          </h4>
          <p className="text-sm text-[#525252] max-w-md mx-auto leading-relaxed">
            Jadilah pelanggan pertama yang membagikan pengalaman menggunakan undangan digital
            Vowsss Digital melalui formulir di samping.
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>

          {hasMore && (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                disabled={loadingMore}
                onClick={handleLoadMore}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-[#0A0A0A] bg-white border border-[#D4D4D4] hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] active:bg-[#0A0A0A] active:text-white active:border-[#0A0A0A] disabled:opacity-60 disabled:cursor-not-allowed rounded-md transition-colors duration-150"
              >
                {loadingMore ? 'Memuat Testimoni...' : 'Muat Lebih Banyak'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
