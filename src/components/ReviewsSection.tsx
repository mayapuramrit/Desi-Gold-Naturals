import { Star } from 'lucide-react';
import { RATING_SUMMARY, REVIEWS } from '../data/catalog';

function StarRow({
  rating,
  sizeClass = 'w-4 h-4',
  label,
}: {
  rating: number;
  sizeClass?: string;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-0.5" role="img" aria-label={label}>
      {[1, 2, 3, 4, 5].map((index) => {
        const fillFraction = Math.max(0, Math.min(1, rating - (index - 1)));
        const fillPercent = Math.round(fillFraction * 100);

        return (
          <span key={index} className={`relative inline-flex ${sizeClass} shrink-0`}>
            <Star
              className={`${sizeClass} text-[#DDD5C4] fill-[#DDD5C4]`}
              strokeWidth={1.5}
              aria-hidden="true"
            />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
                aria-hidden="true"
              >
                <Star
                  className={`${sizeClass} text-[#B07E1E] fill-[#B07E1E]`}
                  strokeWidth={1.5}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="bg-[#FAF9F6] border-t border-[#E5DFD3] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-20 lg:py-28">
        {/* Section header paired with overall 4.6 / 5 rating summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#E5DFD3]">
          <div className="space-y-3">
            <p className="text-xs font-medium tracking-wide text-[#8C6213]">
              Customer Reviews
            </p>
            <h2 className="font-display text-4xl sm:text-[42px] leading-[1.1] font-semibold text-[#1C1917]">
              Trusted in kitchens across West Bengal
            </h2>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <div className="flex items-baseline gap-1.5 tabular-nums">
              <span className="font-display text-5xl leading-none font-semibold text-[#1C1917]">
                {RATING_SUMMARY.score.toFixed(1)}
              </span>
              <span className="text-sm text-[#5C564F]">
                / {RATING_SUMMARY.outOf}
              </span>
            </div>
            <div className="space-y-1">
              <StarRow
                rating={RATING_SUMMARY.score}
                sizeClass="w-4 h-4"
                label={`Average rating ${RATING_SUMMARY.score} out of ${RATING_SUMMARY.outOf} stars`}
              />
              <p className="text-xs text-[#5C564F] tabular-nums">
                {RATING_SUMMARY.score.toFixed(1)} out of {RATING_SUMMARY.outOf} <span aria-hidden="true">·</span> {REVIEWS.length} featured reviews
              </p>
            </div>
          </div>
        </div>

        {/* 2x2 editorial review grid with hairline separation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
          {REVIEWS.map((review, index) => (
            <article
              key={review.id}
              className={`py-8 lg:py-10 flex flex-col justify-between gap-6 border-b border-[#E5DFD3] ${
                index >= 2 ? 'md:border-b-0 md:pb-0' : ''
              } last:border-b-0 last:pb-0`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <StarRow
                    rating={review.rating}
                    sizeClass="w-3.5 h-3.5"
                    label={`${review.rating} out of 5 stars`}
                  />
                  <span className="text-xs text-[#5C564F] tabular-nums">
                    {review.rating}.0 / 5
                  </span>
                </div>

                <blockquote className="text-[15px] sm:text-base leading-[1.7] text-[#1C1917]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="text-xs text-[#5C564F] flex flex-wrap items-center gap-x-2 gap-y-1">
                <span className="font-semibold text-[#1C1917] text-sm">
                  {review.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{review.location}</span>
                <span aria-hidden="true">·</span>
                <span>{review.packPurchased}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
