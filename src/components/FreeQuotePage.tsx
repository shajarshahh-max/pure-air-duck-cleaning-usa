import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Instagram,
  Loader2,
} from 'lucide-react';
import {
  BRAND,
  type QuoteServiceId,
} from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';

interface QuoteErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  propertyLocation?: string;
}

export function FreeQuotePage() {
  const { services } = useSiteConfig();

  usePageMeta(
    `Get a Free Quote | ${BRAND.name}`,
    'Request a free estimate for Air Duct Cleaning ($249), Dryer Vent Cleaning ($199), Chimney Cleaning ($249), or HVAC Cleaning ($299) across the USA.'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceId, setServiceId] = useState<QuoteServiceId>('air-duct-cleaning');
  const [propertyLocation, setPropertyLocation] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [formStartedAt, setFormStartedAt] = useState<number>(() => Date.now());

  const [errors, setErrors] = useState<QuoteErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isUnconfigured, setIsUnconfigured] = useState(false);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
    emailNotificationSent: boolean;
    customerConfirmationSent: boolean;
  } | null>(null);

  const validate = (): QuoteErrors => {
    const next: QuoteErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!propertyLocation.trim()) {
      next.propertyLocation = 'Please enter your property city, state, or ZIP code.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setServerError(null);
    setIsUnconfigured(false);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          serviceId,
          propertyLocation: propertyLocation.trim(),
          message: message.trim(),
          companyWebsite,
          formStartedAt,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setIsUnconfigured(data?.configured === false);
        setServerError(
          data?.error ||
            'Unable to send your quote request right now. Please try again or DM us on Instagram.'
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId || 'QUOTE-VALIDATED',
        message: data.message || 'Your free quote request has been validated.',
        emailNotificationSent: Boolean(data.emailNotificationSent),
        customerConfirmationSent: Boolean(data.customerConfirmationSent),
      });
    } catch {
      setServerError(
        'Network error while sending your quote request. Please try again or contact us on Instagram.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setServiceId('air-duct-cleaning');
    setPropertyLocation('');
    setMessage('');
    setCompanyWebsite('');
    setFormStartedAt(Date.now());
    setErrors({});
    setServerError(null);
    setIsUnconfigured(false);
    setSuccessData(null);
  };

  return (
    <div className="bg-slate-50 min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
                Free Quote Request
              </p>
              <h1
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] mb-4"
              >
                Get a Free Quote
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Complete this form to request a tailored estimate for residential or commercial air
                duct, dryer vent, chimney, or HVAC cleaning, or connect with our team on our
                official Instagram profile.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h2 className="font-display text-sm font-bold text-slate-900">
                Displayed Service Pricing (USD)
              </h2>
              <ul className="divide-y divide-slate-100 text-sm">
                {services.map((service) => (
                  <li key={service.id} className="py-2.5 flex items-center justify-between gap-4">
                    <span className="text-slate-700 font-medium">{service.name}</span>
                    <span className="font-display font-bold text-blue-700 tabular-nums">
                      {service.priceDisplay}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#0B1E3D] text-white rounded-xl p-5 space-y-3">
              <p className="text-sm font-semibold">Prefer Messaging Directly?</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                You can also send us a direct message on our official Instagram profile for a quick
                quote inquiry.
              </p>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-sky-300 hover:text-white"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                DM Us on Instagram ({BRAND.instagramHandle})
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-xs">
            {successData ? (
              <div role="status" className="py-8 space-y-5">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${
                    successData.emailNotificationSent
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {successData.emailNotificationSent ? (
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-6 h-6" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-1">
                    Reference: {successData.referenceId}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">
                    {successData.emailNotificationSent
                      ? 'Quote Request Delivered'
                      : 'Request Validated — Email Notifications Inactive'}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {successData.message}{' '}
                    {successData.emailNotificationSent && (
                      <>
                        {successData.customerConfirmationSent ? (
                          <>
                            A confirmation email has been sent to{' '}
                            <strong className="text-slate-900">{email}</strong>.
                          </>
                        ) : (
                          <>Our team has received your quote inquiry and will follow up shortly.</>
                        )}
                      </>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Another Quote Request
                  </button>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    Message Us on Instagram
                  </a>
                  <Link
                    to="/"
                    className="min-h-[44px] inline-flex items-center px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900"
                  >
                    Return Home
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="quote-page-hp">Leave blank</label>
                  <input
                    id="quote-page-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                {serverError && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm space-y-2"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="font-semibold">
                          {isUnconfigured
                            ? 'Email Service Setup Required'
                            : 'Could Not Send Quote Request'}
                        </p>
                        <p className="mt-0.5 text-red-800">{serverError}</p>
                      </div>
                    </div>
                    <div className="pl-7">
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 underline hover:text-blue-950"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        DM Us for a Free Quote on Instagram
                      </a>
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="quote-page-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Customer Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="quote-page-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-page-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-page-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quote-page-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-page-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="quote-page-service"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Service Selection <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="quote-page-service"
                      value={serviceId}
                      onChange={(e) => setServiceId(e.target.value as QuoteServiceId)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    >
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} ({service.priceDisplay} USD)
                        </option>
                      ))}
                      <option value="custom-multi-service">
                        Multiple Services / Custom Estimate
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-page-location"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Property Location <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-page-location"
                      type="text"
                      required
                      value={propertyLocation}
                      onChange={(e) => setPropertyLocation(e.target.value)}
                      placeholder="City, State & ZIP Code"
                      aria-invalid={Boolean(errors.propertyLocation)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                    />
                    {errors.propertyLocation && (
                      <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.propertyLocation}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="quote-page-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="quote-page-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your home or commercial property, number of HVAC units or vents, dryer run length, or chimney questions..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
                >
                  {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {isSubmitting ? 'Sending Quote Request...' : 'Submit Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
