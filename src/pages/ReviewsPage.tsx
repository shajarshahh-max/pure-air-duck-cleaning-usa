import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Instagram } from 'lucide-react';
import { BRAND, CUSTOMER_REVIEWS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';
import { parseReviewDateMs, ReviewCard } from '../components/TestimonialsSection';

export function ReviewsPage() {
  usePageMeta(
    `Customer Reviews | ${BRAND.name}`,
    'Read 14 customer reviews and star ratings for PURE | AIR DUCT CLEANING USA—real experiences across air duct, dryer vent, chimney, and HVAC cleaning.'
  );

  const sortedReviews = useMemo(
    () => [...CUSTOMER_REVIEWS].sort((a, b) => parseReviewDateMs(b.date) - parseReviewDateMs(a.date)),
    []
  );

  return (
    <div className="bg-slate-50">
      {/* Page Hero Banner */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
              {BRAND.name} · {BRAND.tagline}
            </p>
            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
            >
              Customer Reviews
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
              Real experiences. Honest feedback. Cleaner, healthier homes.
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-xl px-5 py-3.5 shrink-0 self-start lg:self-auto">
            <p className="font-display text-2xl font-bold text-white tabular-nums leading-tight">
              {sortedReviews.length}
            </p>
            <p className="text-xs font-medium text-sky-200">Customer Reviews</p>
          </div>
        </div>
      </section>

      {/* Responsive Customer Reviews Grid */}
      <section
        aria-labelledby="all-customer-reviews-heading"
        className="py-14 sm:py-20 border-b border-slate-200"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Homeowner Feedback
              </p>
              <h2
                id="all-customer-reviews-heading"
                style={{ textWrap: 'balance' }}
                className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]"
              >
                What Our Customers Say About Us
              </h2>
            </div>

            <p className="text-xs font-semibold text-slate-600 tabular-nums shrink-0">
              Showing all {sortedReviews.length} reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedReviews.map((review, index) => (
              <ReviewCard
                key={review.id}
                review={review}
                index={index}
                previewLimit={135}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call-To-Action Banner (Matching About Page) */}
      <section className="py-16 bg-[#0B1E3D] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Schedule or Request an Estimate?
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Explore our four standalone cleaning services, request a free quote online, or message
              us directly on Instagram.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap"
            >
              Explore Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/free-quote"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap"
            >
              Get a Free Quote
            </Link>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-sky-300" aria-hidden="true" />
              Instagram
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
