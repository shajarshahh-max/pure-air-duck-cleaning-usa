import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, ChevronDown, Quote, Star, User } from 'lucide-react';
import { BRAND, CUSTOMER_REVIEWS, type CustomerReview } from '../data/siteData';

const PREVIEW_TEXT_LIMIT = 200;

export function parseReviewDateMs(dateStr: string): number {
  const parts = dateStr.split('/').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return 0;
  }
  const [month, day, year] = parts;
  return new Date(year, month - 1, day).getTime();
}

export function StarRating({ rating }: { rating: number }) {
  return (
    <div
      aria-label={`Rated ${rating} out of 5 stars`}
      className="flex items-center gap-2"
    >
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((starNumber) => {
          const isFull = rating >= starNumber;
          const isHalf = !isFull && rating >= starNumber - 0.5;

          if (isFull) {
            return (
              <Star
                key={starNumber}
                className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0"
              />
            );
          }

          if (isHalf) {
            return (
              <span key={starNumber} className="relative w-4 h-4 shrink-0 block">
                <Star className="w-4 h-4 text-slate-300 fill-slate-100" />
                <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                  <Star className="w-4 h-4 max-w-none text-amber-500 fill-amber-400" />
                </span>
              </span>
            );
          }

          return (
            <Star
              key={starNumber}
              className="w-4 h-4 text-slate-300 fill-slate-100 shrink-0"
            />
          );
        })}
      </div>

      <span className="text-xs font-bold text-[#0B1E3D] tabular-nums">
        {rating}/5
      </span>
    </div>
  );
}

export function ReviewCard({
  review,
  index,
  previewLimit = PREVIEW_TEXT_LIMIT,
}: {
  review: CustomerReview;
  index: number;
  previewLimit?: number;
}) {
  const [expanded, setExpanded] = useState(false);

  const rawText = review.reviewText.trim();
  const hasLongText = rawText.length > previewLimit;
  const collapsedText = hasLongText
    ? `${rawText.slice(0, previewLimit).trimEnd()}...`
    : rawText;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, delay: Math.min(index, 5) * 0.04, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border border-slate-200 hover:border-blue-300 rounded-2xl p-6 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <StarRating rating={review.rating} />

          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
            <Quote className="w-4 h-4" aria-hidden="true" />
          </div>
        </div>

        {review.title && (
          <h3 className="font-display text-lg font-bold text-[#0B1E3D] leading-snug mb-2.5">
            {review.title}
          </h3>
        )}

        <motion.blockquote
          key={expanded ? 'expanded' : 'collapsed'}
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="text-[15px] text-slate-700 leading-relaxed mb-4"
        >
          &ldquo;{expanded ? rawText : collapsedText}&rdquo;
        </motion.blockquote>

        {hasLongText && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-900 mb-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm"
          >
            <span>{expanded ? 'Read Less' : 'Read More'}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                expanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {/* Customer Name & Review Date */}
      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
        <div className="inline-flex items-center gap-2 font-display font-bold text-[#0B1E3D] min-w-0">
          <User className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
          <span className="truncate">{review.author}</span>
        </div>

        <div className="inline-flex items-center gap-1.5 text-slate-500 tabular-nums shrink-0">
          <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
          <time>{review.date}</time>
        </div>
      </div>
    </motion.article>
  );
}

export function TestimonialsSection() {
  const sortedReviews = useMemo(
    () => [...CUSTOMER_REVIEWS].sort((a, b) => parseReviewDateMs(b.date) - parseReviewDateMs(a.date)),
    []
  );

  return (
    <section
      id="customer-reviews"
      aria-labelledby="customer-reviews-heading"
      className="py-20 bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
              {BRAND.name} · Customer Reviews
            </p>
            <h2
              id="customer-reviews-heading"
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] mb-3"
            >
              What Our Customers Say About Us
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Discover why homeowners trust PURE | AIR DUCT CLEANING USA for professional air duct
              and HVAC cleaning services.
            </p>
          </div>

          <p className="text-xs font-semibold text-slate-600 tabular-nums shrink-0">
            {sortedReviews.length} Customer Reviews
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedReviews.map((review, index) => (
            <ReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
