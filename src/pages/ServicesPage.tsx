import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { BRAND, type ServiceId } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { SafeImage } from '../components/SafeImage';

interface ServicesPageProps {
  onBookService: (serviceId: ServiceId) => void;
}

export function ServicesPage({ onBookService }: ServicesPageProps) {
  const { services } = useSiteConfig();

  usePageMeta(
    `Services & Pricing | ${BRAND.name}`,
    'Explore separate Air Duct Cleaning ($249), Dryer Vent Cleaning ($199), Chimney Cleaning ($249), and HVAC Cleaning ($299) services across the USA.'
  );

  return (
    <div className="bg-slate-50">
      {/* Page Hero Banner */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
            Our Services &amp; Transparent USD Pricing
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            Four Dedicated Cleaning Services
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-6">
            Each service below has its own dedicated scope, cleaning process, detail page, listed
            USD price, and booking flow—never bundled into a confusing single package.
          </p>

          <div className="inline-flex items-start gap-2.5 p-4 rounded-lg bg-white/10 border border-white/15 max-w-3xl text-xs sm:text-sm text-sky-100 leading-relaxed">
            <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              Displayed prices are starting or listed prices in USD for standard service scopes,
              with final scope and pricing confirmed prior to your appointment.
            </span>
          </div>
        </div>
      </section>

      {/* Four Individual Detailed Service Sections */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-16">
        {services.map((service, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`service-heading-${service.id}`}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Image + Standalone Pricing Card Column */}
                <div
                  className={`lg:col-span-5 bg-slate-50 border-b lg:border-b-0 ${
                    isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                  } border-slate-200 flex flex-col justify-between`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-200">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={service.name}
                      priority={index === 0}
                      sizes="(max-width: 1023px) 100vw, 480px"
                    />
                  </div>

                  {/* Separate Pricing Card */}
                  <div className="p-6 sm:p-7 space-y-5">
                    <div className="bg-[#0B1E3D] text-white rounded-xl p-5 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-sky-300">Listed Service Price</p>
                        <p className="font-display text-lg font-bold">{service.name}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-display text-3xl font-bold text-white tabular-nums">
                          {service.priceDisplay}
                        </span>
                        <span className="block text-[11px] text-sky-200">USD · Starting Scope</span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 leading-relaxed">
                      <strong className="text-slate-700">Ideal For:</strong> {service.idealFor}
                    </p>

                    <div className="space-y-2.5">
                      <button
                        type="button"
                        onClick={() => onBookService(service.id)}
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                      >
                        Book This Service ({service.priceDisplay})
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <div className="grid grid-cols-2 gap-2.5">
                        <Link
                          to={service.route}
                          className="inline-flex items-center justify-center min-h-[42px] px-3 py-2 text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          View Full Details
                        </Link>
                        <Link
                          to="/free-quote"
                          className="inline-flex items-center justify-center min-h-[42px] px-3 py-2 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors"
                        >
                          Get a Quote
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Description, Benefits & Process Column */}
                <div
                  className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : ''
                  }`}
                >
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">
                        Service {service.number} · {service.tagline}
                      </p>
                      <h2
                        id={`service-heading-${service.id}`}
                        className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D] mb-3"
                      >
                        {service.name}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {service.detailedIntro}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                          {service.whyItMattersTitle}
                        </h3>
                        <ul className="space-y-2.5">
                          {service.whyItMattersPoints.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2 text-sm text-slate-700"
                            >
                              <Check
                                className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900 mb-3">
                          {service.processTitle}
                        </h3>
                        <ol className="space-y-2.5">
                          {service.includedSteps.map((step, stepIdx) => (
                            <li
                              key={step}
                              className="flex items-start gap-2.5 text-sm text-slate-700"
                            >
                              <span className="font-display text-xs font-bold text-blue-700 tabular-nums mt-0.5">
                                0{stepIdx + 1}.
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
                    <span>
                      Starting price: {service.priceDisplay} USD (final scope confirmed prior to
                      appointment)
                    </span>
                    <Link to={service.route} className="font-semibold text-blue-700 hover:underline">
                      Open {service.name} Page
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
