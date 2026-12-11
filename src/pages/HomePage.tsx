import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AirVent,
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Flame,
  Instagram,
  SlidersHorizontal,
  Wind,
  Wrench,
} from 'lucide-react';
import {
  BRAND,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  HERO_IMAGE,
  type ServiceId,
} from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { TestimonialsSection } from '../components/TestimonialsSection';

interface HomePageProps {
  onBookService: (serviceId: ServiceId) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Wind> = {
  'air-duct-cleaning': Wind,
  'dryer-vent-cleaning': AirVent,
  'chimney-cleaning': Flame,
  'hvac-cleaning': Wrench,
};

export function HomePage({ onBookService }: HomePageProps) {
  const { services } = useSiteConfig();
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  usePageMeta(
    `${BRAND.name} – ${BRAND.tagline}`,
    'Professional Air Duct Cleaning USA, Dryer Vent Cleaning, Chimney Cleaning, and HVAC Cleaning Services. Transparent USD pricing and easy multi-step online booking.'
  );

  const previewFaqs = FAQ_ITEMS.slice(0, 4);
  const previewGallery = GALLERY_ITEMS.slice(0, 2);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[#07152B] overflow-hidden border-b border-slate-200">
        <SafeImage
          src={HERO_IMAGE}
          alt="Bright modern American living room with clean ceiling air conditioning diffusers and fresh indoor air"
          className="absolute inset-0 w-full h-full object-cover object-center"
          fallbackTitle={BRAND.name}
          priority
          sizes="100vw"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#07152B]/95 via-[#0B1E3D]/84 to-[#0B1E3D]/35"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-6">
              <BrandLogo variant="dark-bg" size="lg" />
            </div>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display font-bold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.5vw,3.75rem)] mb-4"
            >
              {BRAND.tagline}
            </h1>

            <p className="text-lg sm:text-xl font-medium text-sky-100 leading-snug mb-4">
              {BRAND.heroSubheading}
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl mb-8">
              PURE | AIR DUCT CLEANING USA delivers dedicated residential and commercial air duct,
              HVAC, dryer vent, and chimney cleaning services with transparent USD pricing and easy
              online scheduling.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                to="/services"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Services
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>

              <Link
                to="/free-quote"
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Get a Free Quote
              </Link>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Instagram className="w-4 h-4 text-sky-300" aria-hidden="true" />
                Contact on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1">
              {BRAND.name}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#0B1E3D]">
              Clean Air Pathways for Homes &amp; Businesses
            </h2>
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              We focus on thorough mechanical cleaning across supply and return ducts, dryer
              exhaust lines, residential chimneys, and indoor HVAC equipment—with respectful property
              protection and clear upfront starting prices in USD.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
            >
              About Our Company
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Sections A & C: Our Services Preview & Professional USD Pricing Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Our Services &amp; Transparent Pricing
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]"
              >
                Four Dedicated Cleaning Services With Clear USD Pricing
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Starting rates listed below in USD. Final scope is always confirmed prior to your
                appointment.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
            >
              Compare All Services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.id];
              return (
                <article
                  key={service.id}
                  className="group bg-slate-50 border border-slate-200 hover:border-blue-300 hover:shadow-md rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200"
                >
                  <div>
                    <div className="bg-[#0B1E3D] text-white px-5 py-4 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-sky-300" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] font-medium text-sky-300">{service.number}.</p>
                          <h3 className="font-display text-base font-bold truncate">
                            {service.name}
                          </h3>
                        </div>
                      </div>
                      <span className="font-display text-xl font-bold text-white tabular-nums shrink-0">
                        {service.priceDisplay}
                      </span>
                    </div>

                    <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200 border-b border-slate-200">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                        fallbackTitle={service.name}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 280px"
                      />
                    </div>

                    <div className="p-5">
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="p-5 pt-0 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => onBookService(service.id)}
                      className="w-full min-h-[42px] px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                    <Link
                      to={service.route}
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section B: Why Choose PURE */}
      <WhyChooseUsSection showCtaLink />

      {/* Section D: How Our Cleaning Process Works */}
      <HowItWorksSection />

      {/* Section E: Before & After Gallery Preview */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Before &amp; After Preview
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]"
              >
                Representative Cleaning Demonstrations
              </h2>
              <p className="text-sm text-slate-600 mt-2">
                Representative demonstration images illustrating before-and-after cleaning clarity
                until company field photos are uploaded.
              </p>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
            >
              Open Full Gallery &amp; Interactive Sliders
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {previewGallery.map((pair) => (
              <div
                key={pair.id}
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div className="grid grid-cols-2 border-b border-slate-200">
                  <div className="relative aspect-[4/3] bg-slate-200 border-r border-slate-200">
                    <SafeImage
                      src={pair.beforeImage}
                      alt={pair.beforeAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={`${pair.title} Before`}
                      sizes="(max-width: 1023px) 50vw, 280px"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded bg-slate-950/80 text-white text-xs font-semibold">
                      Before
                    </span>
                  </div>
                  <div className="relative aspect-[4/3] bg-slate-200">
                    <SafeImage
                      src={pair.afterImage}
                      alt={pair.afterAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={`${pair.title} After`}
                      sizes="(max-width: 1023px) 50vw, 280px"
                    />
                    <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded bg-blue-700/90 text-white text-xs font-semibold">
                      After
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-blue-700 mb-1">
                      {pair.serviceCategory} · Demonstration Visual
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-900">{pair.title}</h3>
                  </div>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                    Try Slider
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section F: Customer Testimonials (Clearly Labeled Placeholders) */}
      <TestimonialsSection />

      {/* Section G: Frequently Asked Questions Preview */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-3xl font-bold text-[#0B1E3D]">
                Quick Answers Before You Book
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0"
            >
              Browse All FAQs &amp; Search
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-3">
            {previewFaqs.map((faq) => {
              const isExpanded = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() => setOpenFaqId(isExpanded ? null : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 mb-0.5">
                        {faq.category}
                      </p>
                      <span className="font-display text-base font-bold text-slate-900">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isExpanded && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sections H & I: Instagram Follow Section + Final Call to Action */}
      <section className="py-20 bg-[#0B1E3D] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              Official Instagram &amp; Booking
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
            >
              Ready to Schedule Your Service or Request a Quote?
            </h2>
            <p className="text-base text-slate-200 leading-relaxed max-w-2xl">
              Follow <strong className="text-white">{BRAND.instagramHandle}</strong> on Instagram for
              direct messages and quick questions, or submit an online booking or quote request
              anytime.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBookService('air-duct-cleaning')}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Start Guided Booking
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <Link
                to="/free-quote"
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Get a Free Quote
              </Link>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/25 rounded-lg transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 text-sky-300" aria-hidden="true" />
                Follow Us on Instagram
                <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/15 rounded-xl p-6 sm:p-7 space-y-4">
            <BrandLogo variant="dark-bg" size="md" showTagline />
            <p className="text-sm text-slate-200 leading-relaxed">
              Clear standalone pricing in USD: Air Duct Cleaning ({services[0]?.priceDisplay}),
              Dryer Vent Cleaning ({services[1]?.priceDisplay}), Chimney Cleaning (
              {services[2]?.priceDisplay}), and HVAC Cleaning ({services[3]?.priceDisplay}).
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs text-sky-300">
              <Link to="/services" className="hover:text-white underline">
                Compare Services
              </Link>
              <Link to="/contact" className="hover:text-white underline">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
