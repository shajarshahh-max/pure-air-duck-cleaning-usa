import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Instagram,
  Loader2,
  MessageSquare,
} from 'lucide-react';
import {
  APPOINTMENT_TIME_WINDOWS,
  BRAND,
  type QuoteServiceId,
  type ServiceId,
} from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { BrandLogo } from '../components/BrandLogo';

type ContactFormTab = 'booking' | 'quote';

export function ContactPage() {
  const { services } = useSiteConfig();

  usePageMeta(
    `Contact Us | ${BRAND.name}`,
    'Contact PURE | AIR DUCT CLEANING USA on Instagram or submit a service booking or free quote request online.'
  );

  const [activeTab, setActiveTab] = useState<ContactFormTab>('booking');

  // Booking state
  const [bookingServiceId, setBookingServiceId] = useState<ServiceId>('air-duct-cleaning');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState(APPOINTMENT_TIME_WINDOWS[0]);
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingAddress, setBookingAddress] = useState('');
  const [bookingCity, setBookingCity] = useState('');
  const [bookingState, setBookingState] = useState('');
  const [bookingZip, setBookingZip] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');
  const [bookingHoneypot, setBookingHoneypot] = useState('');
  const [bookingStartedAt, setBookingStartedAt] = useState(() => Date.now());
  const [bookingErrors, setBookingErrors] = useState<Record<string, string>>({});
  const [bookingSubmitting, setBookingSubmitting] = useState(false);
  const [bookingServerError, setBookingServerError] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<{
    referenceId: string;
    message: string;
    emailNotificationSent: boolean;
    customerConfirmationSent: boolean;
  } | null>(null);

  // Quote state
  const [quoteName, setQuoteName] = useState('');
  const [quoteEmail, setQuoteEmail] = useState('');
  const [quotePhone, setQuotePhone] = useState('');
  const [quoteServiceId, setQuoteServiceId] = useState<QuoteServiceId>('air-duct-cleaning');
  const [quoteLocation, setQuoteLocation] = useState('');
  const [quoteMessage, setQuoteMessage] = useState('');
  const [quoteHoneypot, setQuoteHoneypot] = useState('');
  const [quoteStartedAt, setQuoteStartedAt] = useState(() => Date.now());
  const [quoteErrors, setQuoteErrors] = useState<Record<string, string>>({});
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteServerError, setQuoteServerError] = useState<string | null>(null);
  const [quoteSuccess, setQuoteSuccess] = useState<{
    referenceId: string;
    message: string;
    emailNotificationSent: boolean;
    customerConfirmationSent: boolean;
  } | null>(null);

  const handleBookingSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (bookingName.trim().length < 2) errs.fullName = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(bookingEmail.trim()))
      errs.email = 'Please enter a valid email address.';
    if (bookingPhone.replace(/\D/g, '').length < 10)
      errs.phone = 'Please enter a valid 10-digit phone number.';

    if (Object.keys(errs).length > 0) {
      setBookingErrors(errs);
      return;
    }

    setBookingErrors({});
    setBookingServerError(null);
    setBookingSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: bookingName.trim(),
          email: bookingEmail.trim(),
          phone: bookingPhone.trim(),
          address: bookingAddress.trim(),
          city: bookingCity.trim(),
          state: bookingState.trim(),
          zipCode: bookingZip.trim(),
          serviceId: bookingServiceId,
          preferredDate: bookingDate,
          preferredTime: bookingTime,
          message: bookingMessage.trim(),
          companyWebsite: bookingHoneypot,
          formStartedAt: bookingStartedAt,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setBookingServerError(
          data?.error || 'Unable to submit booking request. Please contact us on Instagram.'
        );
        return;
      }
      setBookingSuccess({
        referenceId: data.referenceId || 'BOOKING-VALIDATED',
        message: data.message || 'Your booking request has been validated.',
        emailNotificationSent: Boolean(data.emailNotificationSent),
        customerConfirmationSent: Boolean(data.customerConfirmationSent),
      });
    } catch {
      setBookingServerError('Network error while submitting request. Please try again.');
    } finally {
      setBookingSubmitting(false);
    }
  };

  const handleQuoteSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (quoteName.trim().length < 2) errs.fullName = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteEmail.trim()))
      errs.email = 'Please enter a valid email address.';
    if (quotePhone.replace(/\D/g, '').length < 10)
      errs.phone = 'Please enter a valid 10-digit phone number.';
    if (!quoteLocation.trim())
      errs.location = 'Please enter your city, state, or ZIP code.';

    if (Object.keys(errs).length > 0) {
      setQuoteErrors(errs);
      return;
    }

    setQuoteErrors({});
    setQuoteServerError(null);
    setQuoteSubmitting(true);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: quoteName.trim(),
          email: quoteEmail.trim(),
          phone: quotePhone.trim(),
          serviceId: quoteServiceId,
          propertyLocation: quoteLocation.trim(),
          message: quoteMessage.trim(),
          companyWebsite: quoteHoneypot,
          formStartedAt: quoteStartedAt,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        setQuoteServerError(
          data?.error || 'Unable to submit quote request. Please contact us on Instagram.'
        );
        return;
      }
      setQuoteSuccess({
        referenceId: data.referenceId || 'QUOTE-VALIDATED',
        message: data.message || 'Your free quote request has been validated.',
        emailNotificationSent: Boolean(data.emailNotificationSent),
        customerConfirmationSent: Boolean(data.customerConfirmationSent),
      });
    } catch {
      setQuoteServerError('Network error while submitting quote request. Please try again.');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      {/* Page Hero */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
            Customer Support &amp; Scheduling
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            Contact Us
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Connect directly with {BRAND.name} through our official Instagram page or submit a
            service booking or free quote request below.
          </p>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Primary Public Contact (Instagram Only — No Phone or Gmail) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0B1E3D] text-white rounded-2xl p-6 sm:p-8 space-y-6">
              <BrandLogo variant="dark-bg" size="md" showTagline />

              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Primary Public Contact Channel
                </p>
                <h2 className="font-display text-2xl font-bold">
                  Message Us on Official Instagram
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Our official Instagram profile (<strong className="text-white">{BRAND.instagramHandle}</strong>)
                  is our primary public contact channel. Reach out via Direct Message for questions,
                  quote inquiries, or appointment updates.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 text-base font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors"
                >
                  <Instagram className="w-5 h-5" aria-hidden="true" />
                  Contact Us on Instagram
                  <ExternalLink className="w-4 h-4 opacity-80" aria-hidden="true" />
                </a>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors"
                >
                  <MessageSquare className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  DM Us for a Free Quote
                </a>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-sm font-bold text-slate-900">
                Listed Service Prices (USD)
              </h3>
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
          </div>

          {/* Right Column: Dual Booking & Quote Request Forms */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            {/* Switch Tabs */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg mb-6">
              <button
                type="button"
                onClick={() => setActiveTab('booking')}
                className={`min-h-[44px] px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'booking'
                    ? 'bg-white text-[#0B1E3D] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Booking Request Form
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('quote')}
                className={`min-h-[44px] px-4 py-2 text-sm font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'quote'
                    ? 'bg-white text-[#0B1E3D] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Free Quote Request Form
              </button>
            </div>

            {activeTab === 'booking' ? (
              bookingSuccess ? (
                <div role="status" className="py-8 space-y-4">
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${
                      bookingSuccess.emailNotificationSent
                        ? 'bg-blue-50 text-blue-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {bookingSuccess.emailNotificationSent ? (
                      <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-6 h-6" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                    Reference: {bookingSuccess.referenceId}
                  </p>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {bookingSuccess.emailNotificationSent
                      ? 'Booking Request Submitted'
                      : 'Request Validated — Email Notifications Inactive'}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {bookingSuccess.message}{' '}
                    {bookingSuccess.emailNotificationSent &&
                      (bookingSuccess.customerConfirmationSent
                        ? `Confirmation sent to ${bookingEmail}.`
                        : 'Our team has received your booking notification.')}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setBookingSuccess(null);
                        setBookingStartedAt(Date.now());
                        setBookingName('');
                        setBookingEmail('');
                        setBookingPhone('');
                        setBookingAddress('');
                        setBookingCity('');
                        setBookingState('');
                        setBookingZip('');
                        setBookingMessage('');
                      }}
                      className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
                    >
                      Submit Another Booking Request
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
                  </div>
                </div>
              ) : (
                <form onSubmit={handleBookingSubmit} noValidate className="space-y-4">
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-booking-hp">Leave blank</label>
                    <input
                      id="contact-booking-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={bookingHoneypot}
                      onChange={(e) => setBookingHoneypot(e.target.value)}
                    />
                  </div>

                  {bookingServerError && (
                    <div
                      role="alert"
                      className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{bookingServerError}</span>
                      </div>
                      <a
                        href={BRAND.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 underline pl-7"
                      >
                        <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                        Message us directly on Instagram
                      </a>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="contact-booking-service"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Select Service <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="contact-booking-service"
                      value={bookingServiceId}
                      onChange={(e) => setBookingServiceId(e.target.value as ServiceId)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    >
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} — {service.priceDisplay} USD
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-booking-date"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Appointment Date
                      </label>
                      <input
                        id="contact-booking-date"
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-booking-time"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Appointment Time
                      </label>
                      <select
                        id="contact-booking-time"
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {APPOINTMENT_TIME_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-booking-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-booking-name"
                        type="text"
                        required
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        placeholder="Jordan Taylor"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                      {bookingErrors.fullName && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {bookingErrors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-booking-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-booking-email"
                        type="email"
                        required
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                      {bookingErrors.email && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {bookingErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-booking-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="contact-booking-phone"
                        type="tel"
                        required
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                      {bookingErrors.phone && (
                        <p role="alert" className="mt-1 text-xs text-red-600">
                          {bookingErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-booking-address"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Property Address
                      </label>
                      <input
                        id="contact-booking-address"
                        type="text"
                        value={bookingAddress}
                        onChange={(e) => setBookingAddress(e.target.value)}
                        placeholder="Street address"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="contact-booking-city"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="contact-booking-city"
                        type="text"
                        value={bookingCity}
                        onChange={(e) => setBookingCity(e.target.value)}
                        placeholder="City"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-booking-state"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        State
                      </label>
                      <input
                        id="contact-booking-state"
                        type="text"
                        value={bookingState}
                        onChange={(e) => setBookingState(e.target.value)}
                        placeholder="State"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-booking-zip"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        ZIP Code
                      </label>
                      <input
                        id="contact-booking-zip"
                        type="text"
                        value={bookingZip}
                        onChange={(e) => setBookingZip(e.target.value)}
                        placeholder="ZIP Code"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-booking-message"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Additional Message
                    </label>
                    <textarea
                      id="contact-booking-message"
                      rows={3}
                      value={bookingMessage}
                      onChange={(e) => setBookingMessage(e.target.value)}
                      placeholder="Share property details, access instructions, or service questions..."
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>

                  <p className="text-xs text-slate-500">
                    Submitting a booking request does not automatically guarantee an appointment
                    until availability is confirmed.
                  </p>

                  <button
                    type="submit"
                    disabled={bookingSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg cursor-pointer"
                  >
                    {bookingSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                    {bookingSubmitting ? 'Submitting Booking Request...' : 'Submit Booking Request'}
                  </button>
                </form>
              )
            ) : quoteSuccess ? (
              <div role="status" className="py-8 space-y-4">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${
                    quoteSuccess.emailNotificationSent
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {quoteSuccess.emailNotificationSent ? (
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-6 h-6" aria-hidden="true" />
                  )}
                </div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Reference: {quoteSuccess.referenceId}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">
                  {quoteSuccess.emailNotificationSent
                    ? 'Free Quote Request Delivered'
                    : 'Request Validated — Email Notifications Inactive'}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {quoteSuccess.message}{' '}
                  {quoteSuccess.emailNotificationSent &&
                    (quoteSuccess.customerConfirmationSent
                      ? `Confirmation sent to ${quoteEmail}.`
                      : 'Our team has received your quote inquiry.')}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteSuccess(null);
                      setQuoteStartedAt(Date.now());
                      setQuoteName('');
                      setQuoteEmail('');
                      setQuotePhone('');
                      setQuoteLocation('');
                      setQuoteMessage('');
                    }}
                    className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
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
                </div>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} noValidate className="space-y-4">
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-quote-hp">Leave blank</label>
                  <input
                    id="contact-quote-hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={quoteHoneypot}
                    onChange={(e) => setQuoteHoneypot(e.target.value)}
                  />
                </div>

                {quoteServerError && (
                  <div
                    role="alert"
                    className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm space-y-2"
                  >
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{quoteServerError}</span>
                    </div>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-800 underline pl-7"
                    >
                      <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                      DM Us for a Free Quote on Instagram
                    </a>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-quote-service"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Service Selection <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="contact-quote-service"
                    value={quoteServiceId}
                    onChange={(e) => setQuoteServiceId(e.target.value as QuoteServiceId)}
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} — {service.priceDisplay} USD
                      </option>
                    ))}
                    <option value="custom-multi-service">Multiple Services / Custom Estimate</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-quote-name"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-quote-name"
                      type="text"
                      required
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    {quoteErrors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {quoteErrors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-quote-email"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-quote-email"
                      type="email"
                      required
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    {quoteErrors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {quoteErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-quote-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Customer Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-quote-phone"
                      type="tel"
                      required
                      value={quotePhone}
                      onChange={(e) => setQuotePhone(e.target.value)}
                      placeholder="(555) 234-5678"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    {quoteErrors.phone && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {quoteErrors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label
                      htmlFor="contact-quote-location"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      City, State &amp; ZIP Code <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="contact-quote-location"
                      type="text"
                      required
                      value={quoteLocation}
                      onChange={(e) => setQuoteLocation(e.target.value)}
                      placeholder="City, State & ZIP Code"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                    {quoteErrors.location && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {quoteErrors.location}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-quote-message"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="contact-quote-message"
                    rows={4}
                    value={quoteMessage}
                    onChange={(e) => setQuoteMessage(e.target.value)}
                    placeholder="Describe your property, number of HVAC systems or vents, or questions..."
                    className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <button
                  type="submit"
                  disabled={quoteSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg cursor-pointer"
                >
                  {quoteSubmitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
                  {quoteSubmitting ? 'Sending Quote Request...' : 'Submit Quote Request'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
