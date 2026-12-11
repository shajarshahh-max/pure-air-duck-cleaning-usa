import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Info, Instagram } from 'lucide-react';
import { BRAND, FAQ_ITEMS, type ServiceId } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { SafeImage } from '../components/SafeImage';

interface ServiceDetailPageProps {
  serviceId: ServiceId;
  onBookService: (serviceId: ServiceId) => void;
}

export function ServiceDetailPage({ serviceId, onBookService }: ServiceDetailPageProps) {
  const { services } = useSiteConfig();
  const service = services.find((item) => item.id === serviceId);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    service?.relevantFaqIds[0] ?? null
  );

  usePageMeta(
    service
      ? `${service.name} (${service.priceDisplay} USD) | ${BRAND.name}`
      : `Services | ${BRAND.name}`,
    service
      ? `${service.shortDescription} Listed starting price: ${service.priceDisplay} USD (final scope confirmed prior to appointment).`
      : 'Explore Air Duct, Dryer Vent, Chimney, and HVAC Cleaning Services.'
  );

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  const relevantFaqs = FAQ_ITEMS.filter((faq) => service.relevantFaqIds.includes(faq.id));
  const otherServices = services.filter((item) => item.id !== service.id);

  return (
    <div className="bg-slate-50">
      {/* Page Hero */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            All Services Overview
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Service {service.number} · {service.tagline}
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
              >
                {service.name}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {service.detailedIntro}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onBookService(service.id)}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                >
                  Book This Service ({service.priceDisplay})
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <Link
                  to="/free-quote"
                  className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 text-sm sm:text-base font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors"
                >
                  Get a Quote
                </Link>
              </div>
            </div>

            {/* Standalone USD Pricing Card */}
            <div className="lg:col-span-5">
              <div className="bg-white text-slate-900 rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-200">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={service.name}
                    priority
                    sizes="(max-width: 1023px) 100vw, 480px"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                        Listed Price
                      </p>
                      <p className="font-display text-lg font-bold text-[#0B1E3D]">
                        {service.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="font-display text-3xl font-bold text-blue-700 tabular-nums">
                        {service.priceDisplay}
                      </span>
                      <span className="block text-[11px] text-slate-500">USD · Starting Rate</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-900">Ideal For:</strong> {service.idealFor}
                  </p>
                  <div className="flex items-start gap-2 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-lg p-3">
                    <Info className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      Final scope and pricing are confirmed prior to your appointment based on
                      property layout and system accessibility.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Scope, Benefits, Inclusions, Process & Why Customers Need It */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-7 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                {service.whyItMattersTitle}
              </h2>
              <ul className="space-y-3">
                {service.whyItMattersPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-7 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                {service.mayIncludeTitle}
              </h2>
              <ul className="space-y-3">
                {service.mayIncludePoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-7 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                {service.processTitle}
              </h2>
              <ol className="space-y-3.5">
                {service.includedSteps.map((step, idx) => (
                  <li key={step} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <span className="font-display text-xs font-bold text-blue-700 tabular-nums mt-1 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-7 space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B1E3D]">
                {service.whyNeededTitle}
              </h2>
              <ul className="space-y-3.5">
                {service.whyNeededPoints.map((reason) => (
                  <li key={reason} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Relevant FAQs for This Service */}
      {relevantFaqs.length > 0 && (
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                  Service Questions
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
                  {service.name} FAQs
                </h2>
              </div>
              <Link to="/faq" className="text-sm font-semibold text-blue-700 hover:underline">
                View All FAQs
              </Link>
            </div>

            <div className="space-y-3">
              {relevantFaqs.map((faq) => {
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
                      <span className="font-display text-base font-bold text-slate-900">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180 text-blue-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isExpanded && (
                      <div className="px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Other Separate Services */}
      <section className="py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <h2 className="font-display text-2xl font-bold text-[#0B1E3D]">
              Explore Our Other Services
            </h2>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:underline"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Message Us on Instagram
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={item.route}
                className="group bg-slate-50 border border-slate-200 hover:border-blue-400 rounded-xl p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-semibold text-blue-700 tabular-nums">
                      Service {item.number}
                    </span>
                    <span className="font-display text-lg font-bold text-[#0B1E3D] tabular-nums">
                      {item.priceDisplay}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {item.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 group-hover:text-blue-900">
                  View {item.name} Details
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
