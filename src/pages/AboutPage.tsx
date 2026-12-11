import { Link } from 'react-router-dom';
import { ArrowRight, Check, ExternalLink, Instagram } from 'lucide-react';
import { ABOUT_IMAGE, BRAND, HERO_IMAGE } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Thorough Preparation & Protection',
    description:
      'Every appointment starts with clear floor, trim, and work-area protection so your home or business remains neat throughout the service.',
  },
  {
    number: '02',
    title: 'Clear Upfront Pricing',
    description:
      'We list separate starting USD pricing for Air Duct Cleaning ($249), Dryer Vent Cleaning ($199), Chimney Cleaning ($249), and HVAC Cleaning ($299) with scope reviewed before starting.',
  },
  {
    number: '03',
    title: 'Practical Workmanship',
    description:
      'We focus on mechanical extraction and sweeping across accessible ducts, dryer vents, chimneys, and indoor air handlers without shortcuts.',
  },
  {
    number: '04',
    title: 'Customer-First Communication',
    description:
      'From direct Instagram messages to guided online scheduling, we keep service expectations straightforward and transparent.',
  },
];

const CUSTOMER_EXPERIENCE_ITEMS = [
  {
    step: 'Before Service',
    detail:
      'We review your selected service, discuss accessible areas of your ductwork or HVAC system, and confirm scope prior to beginning.',
  },
  {
    step: 'During Service',
    detail:
      'Floors and furnishings near registers, hearths, and laundry rooms are protected before tools are brought inside.',
  },
  {
    step: 'After Completion',
    detail:
      'Vent grilles and cabinet access panels are neatly re-installed, and we walk you through the completed work.',
  },
];

export function AboutPage() {
  const { services } = useSiteConfig();

  usePageMeta(
    `About Us | ${BRAND.name}`,
    'Learn about PURE | AIR DUCT CLEANING USA—our mission, core values, customer experience, and residential & commercial cleaning services.'
  );

  return (
    <div className="bg-white">
      {/* 1. Company Introduction Header */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <BrandLogo variant="dark-bg" size="lg" />
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              About Us · {BRAND.tagline}
            </p>
            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
            >
              Clean Air Pathways, Honest Service &amp; Quality Workmanship
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {BRAND.name} focuses on straightforward, customer-centered air duct, dryer vent,
              chimney, and HVAC cleaning services for American homeowners and commercial properties.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/15 bg-slate-900">
              <SafeImage
                src={HERO_IMAGE}
                alt="Clean modern American living room served by maintained HVAC ductwork"
                className="w-full h-full object-cover"
                fallbackTitle={BRAND.name}
                priority
                sizes="(max-width: 1023px) 100vw, 480px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2 & 3. Who We Are & Our Mission */}
      <section className="py-16 sm:py-20 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Who We Are
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D] mb-4">
                Focused Specialists in Indoor Duct &amp; Exhaust Cleaning
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {BRAND.name} is an American air duct and HVAC cleaning service provider built
                around transparent pricing, careful on-site execution, and approachable customer
                support. Instead of combining unrelated upsells, we organize our work into four
                clear, standalone cleaning services so every client knows what to expect.
              </p>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Our Mission
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D] mb-4">
                Breathe Cleaner. Live Better!
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Our mission is to help households and businesses maintain cleaner heating, cooling,
                dryer exhaust, and chimney pathways through thorough mechanical cleaning, clear
                communication, and dependable appointment coordination.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <SafeImage
                src={ABOUT_IMAGE}
                alt="Technician inspecting residential air handler unit with HEPA filtration"
                className="w-full h-full object-cover"
                fallbackTitle={BRAND.name}
                sizes="(max-width: 1023px) 100vw, 560px"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
              Our Values
            </p>
            <h2 className="font-display text-3xl font-bold text-[#0B1E3D]">
              Principles That Guide Every Appointment
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {CORE_VALUES.map((val) => (
              <div
                key={val.number}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-2"
              >
                <p className="text-xs font-semibold text-blue-700 tabular-nums">{val.number}.</p>
                <h3 className="font-display text-lg font-bold text-slate-900">{val.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. Services Overview, Our Commitment & Customer Experience */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Cleaning Services Summary */}
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Services Overview
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
              Four Individual Services Tailored to Your System
            </h2>
            <ul className="divide-y divide-slate-200 border-y border-slate-200">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="py-4 flex items-center justify-between gap-4 text-sm"
                >
                  <div>
                    <Link
                      to={service.route}
                      className="font-display font-bold text-slate-900 hover:text-blue-700 transition-colors"
                    >
                      {service.name}
                    </Link>
                    <p className="text-xs text-slate-500 mt-0.5">{service.tagline}</p>
                  </div>
                  <span className="font-display text-base font-bold text-blue-700 tabular-nums">
                    {service.priceDisplay}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
            >
              Explore Full Service Details
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Commitment & Customer Experience */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Our Commitment
              </p>
              <h3 className="font-display text-xl font-bold text-slate-900">
                Respectful Workmanship Inside Every Property
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quality shows in every detail: arriving prepared, protecting floors and furniture,
                cleaning accessible ducts and components carefully, and communicating honestly from
                inquiry to completion.
              </p>
              <ul className="space-y-2 pt-2 text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Single-family homes, townhomes, condos, and rental turnovers</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>Offices, retail suites, and light commercial HVAC &amp; duct systems</span>
                </li>
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Customer Experience
              </p>
              <div className="space-y-3">
                {CUSTOMER_EXPERIENCE_ITEMS.map((stage) => (
                  <div key={stage.step} className="border-t border-slate-200 first:border-t-0 pt-3 first:pt-0">
                    <p className="font-display text-sm font-bold text-slate-900">{stage.step}</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call-To-Action Buttons */}
      <section className="py-16 bg-[#0B1E3D] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Ready to Schedule or Request an Estimate?
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Review our four individual services, submit a free quote request online, or message us
              directly on Instagram.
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
