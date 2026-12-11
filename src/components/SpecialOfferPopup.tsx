import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ExternalLink, Instagram, Tag, X } from 'lucide-react';
import { BRAND, HERO_IMAGE } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { SafeImage } from './SafeImage';
import { BrandLogo } from './BrandLogo';

const SESSION_KEY = 'pure_offer_popup_seen_session_v1';
const DAILY_KEY = 'pure_offer_popup_seen_date_v1';

export function SpecialOfferPopup() {
  const { config } = useSiteConfig();
  const offer = config.specialOffer;
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!offer.isCurrentlyActive || !offer.enabled || !offer.offerTitle.trim()) {
      setIsOpen(false);
      return;
    }

    const todayStr = new Date().toISOString().slice(0, 10);
    if (offer.startDate && todayStr < offer.startDate) return;
    if (offer.expirationDate && todayStr > offer.expirationDate) return;

    try {
      if (offer.frequency === 'once-per-day') {
        if (window.localStorage.getItem(DAILY_KEY) === todayStr) return;
      } else {
        if (window.sessionStorage.getItem(SESSION_KEY) === '1') return;
      }
    } catch {
      // Ignore storage denial
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      try {
        if (offer.frequency === 'once-per-day') {
          window.localStorage.setItem(DAILY_KEY, todayStr);
        } else {
          window.sessionStorage.setItem(SESSION_KEY, '1');
        }
      } catch {
        // Ignore storage denial
      }
    }, 8500);

    return () => window.clearTimeout(timer);
  }, [
    offer.isCurrentlyActive,
    offer.enabled,
    offer.offerTitle,
    offer.startDate,
    offer.expirationDate,
    offer.frequency,
  ]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  if (!isOpen || !offer.isCurrentlyActive) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="special-offer-popup-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80"
    >
      <div className="relative w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close promotional offer popup"
          className="absolute top-3.5 right-3.5 z-20 min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-full bg-slate-950/65 hover:bg-slate-950 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Promotional Visual Header */}
        <div className="relative h-44 sm:h-52 bg-[#0B1E3D] overflow-hidden">
          <SafeImage
            src={HERO_IMAGE}
            alt="Clean American living room air circulation demonstration photo"
            className="w-full h-full object-cover"
            fallbackTitle={offer.heading}
            sizes="(max-width: 640px) 100vw, 576px"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#07152B] via-[#0B1E3D]/70 to-[#0B1E3D]/25"
          />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
            <div className="mb-2">
              <BrandLogo variant="dark-bg" size="sm" />
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              {offer.heading}
            </p>
            <h2
              id="special-offer-popup-heading"
              className="font-display text-xl sm:text-2xl font-bold text-white leading-snug"
            >
              {offer.offerTitle}
            </h2>
          </div>
        </div>

        {/* Promotional Content Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs font-medium text-slate-500">{offer.subheading}</p>

          {offer.offerDescription && (
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {offer.offerDescription}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 py-3 border-y border-slate-100">
            {offer.discountLabel && (
              <span className="inline-flex items-center gap-1.5 font-semibold text-blue-700">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                Offer: {offer.discountLabel}
              </span>
            )}
            {offer.eligibleService && offer.eligibleService !== 'all' && (
              <span>Eligible Service: {offer.eligibleService}</span>
            )}
            {offer.expirationDate && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                Valid Through: {offer.expirationDate}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to={offer.ctaTo || '/services'}
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              {offer.ctaText || 'Explore Services'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              <Instagram className="w-4 h-4 text-blue-700" aria-hidden="true" />
              Instagram
              <ExternalLink className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="ml-auto min-h-[40px] px-3 text-xs font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
