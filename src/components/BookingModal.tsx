import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Instagram,
  Loader2,
  X,
} from 'lucide-react';
import {
  APPOINTMENT_TIME_WINDOWS,
  BRAND,
  type ServiceId,
} from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';

interface BookingModalProps {
  isOpen: boolean;
  initialServiceId: ServiceId;
  onClose: () => void;
}

interface BookingFormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
}

const BOOKING_STEPS = [
  { step: 1, label: 'Service & Time' },
  { step: 2, label: 'Your Details' },
  { step: 3, label: 'Property Info' },
  { step: 4, label: 'Review & Submit' },
];

const SERVICE_NOTES_PLACEHOLDERS: Record<ServiceId, string> = {
  'air-duct-cleaning':
    'Share approximate home size, number of vents or HVAC zones, or post-remodel dust notes...',
  'dryer-vent-cleaning':
    'Share laundry room floor (1st/2nd floor), exterior vent location, or slow-drying symptoms...',
  'chimney-cleaning':
    'Share fireplace type (masonry/prefab), wood-burning frequency, or chimney inspection questions...',
  'hvac-cleaning':
    'Share number of indoor air handlers, AC system access details, or maintenance notes...',
};

export function BookingModal({ isOpen, initialServiceId, onClose }: BookingModalProps) {
  const { services } = useSiteConfig();

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [serviceId, setServiceId] = useState<ServiceId>(initialServiceId);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState(APPOINTMENT_TIME_WINDOWS[0]);
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [formStartedAt, setFormStartedAt] = useState<number>(() => Date.now());

  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
    emailNotificationSent: boolean;
    customerConfirmationSent: boolean;
  } | null>(null);

  useEffect(() => {
    setCurrentStep(1);
    setServiceId(initialServiceId);
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setCity('');
    setStateCode('');
    setZipCode('');
    setPreferredDate('');
    setPreferredTime(APPOINTMENT_TIME_WINDOWS[0]);
    setMessage('');
    setCompanyWebsite('');
    setFormStartedAt(Date.now());
    setErrors({});
    setServerError(null);
    setSuccessData(null);
  }, [initialServiceId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeService = services.find((s) => s.id === serviceId) ?? services[0];

  const validateCustomerStep = (): BookingFormErrors => {
    const next: BookingFormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Full name is required.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Please enter a valid 10-digit phone number for your appointment.';
    }
    return next;
  };

  const handleNextStep = () => {
    if (currentStep === 2) {
      const stepErrors = validateCustomerStep();
      if (Object.keys(stepErrors).length > 0) {
        setErrors(stepErrors);
        return;
      }
      setErrors({});
    }
    setCurrentStep((prev) => Math.min(4, prev + 1));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateCustomerStep();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setCurrentStep(2);
      return;
    }

    setErrors({});
    setServerError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          state: stateCode.trim(),
          zipCode: zipCode.trim(),
          serviceId,
          preferredDate,
          preferredTime,
          message: message.trim(),
          companyWebsite,
          formStartedAt,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.ok) {
        setServerError(
          data?.error ||
            'Unable to submit your booking request right now. Please try again or contact us on Instagram.'
        );
        return;
      }

      setSuccessData({
        referenceId: data.referenceId || 'VALIDATED',
        message: data.message || `Booking request validated for ${activeService.name}.`,
        emailNotificationSent: Boolean(data.emailNotificationSent),
        customerConfirmationSent: Boolean(data.customerConfirmationSent),
      });
    } catch {
      setServerError(
        'Network error while contacting the booking server. Please try again or message us on Instagram.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setCity('');
    setStateCode('');
    setZipCode('');
    setPreferredDate('');
    setPreferredTime(APPOINTMENT_TIME_WINDOWS[0]);
    setMessage('');
    setCompanyWebsite('');
    setFormStartedAt(Date.now());
    setErrors({});
    setServerError(null);
    setSuccessData(null);
  };

  const formattedProperty =
    [address.trim(), city.trim(), stateCode.trim(), zipCode.trim()].filter(Boolean).join(', ') ||
    'Not specified yet';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs overflow-y-auto"
    >
      <div className="relative w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Branded Header */}
        <div className="bg-[#0B1E3D] text-white px-6 py-5 flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium text-sky-300 mb-1">
              {BRAND.name} · {activeService.tagline}
            </p>
            <h2 id="booking-modal-title" className="font-display text-xl sm:text-2xl font-bold">
              Book {activeService.name} ({activeService.priceDisplay} USD)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Multi-Step Progress Indicator */}
        {!successData && (
          <div className="bg-slate-50 border-b border-slate-200 px-6 py-3.5 shrink-0">
            <ol className="grid grid-cols-4 gap-2">
              {BOOKING_STEPS.map((item) => {
                const isDone = currentStep > item.step;
                const isActive = currentStep === item.step;
                return (
                  <li key={item.step} className="flex flex-col gap-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-colors ${
                        isDone || isActive ? 'bg-blue-700' : 'bg-slate-200'
                      }`}
                    />
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                      {isDone && (
                        <Check className="w-3.5 h-3.5 text-blue-700 shrink-0" aria-hidden="true" />
                      )}
                      <span
                        className={`truncate ${
                          isActive
                            ? 'text-[#0B1E3D]'
                            : isDone
                              ? 'text-blue-700'
                              : 'text-slate-500'
                        }`}
                      >
                        {item.step}. {item.label}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto">
          {successData ? (
            <div role="status" className="py-6 space-y-5">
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
                <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-1">
                  Reference: {successData.referenceId}
                </p>
                <h3 className="font-display text-2xl font-bold text-slate-900 mb-2">
                  {successData.emailNotificationSent
                    ? 'Booking Request Submitted'
                    : 'Request Validated — Email Notifications Inactive'}
                </h3>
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
                        <>Our team has received your booking notification and will follow up shortly.</>
                      )}{' '}
                    </>
                  )}
                  Please note that submitting a request does not automatically guarantee an
                  appointment until schedule availability and scope are confirmed.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Book Another Service
                </button>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  <Instagram className="w-4 h-4 text-blue-700" aria-hidden="true" />
                  Follow Us on Instagram
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Hidden honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`booking-hp-${serviceId}`}>Leave blank</label>
                <input
                  id={`booking-hp-${serviceId}`}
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
                  className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm space-y-2.5"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold">Submission Error</p>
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
                      Message us directly on Instagram ({BRAND.instagramHandle})
                    </a>
                  </div>
                </div>
              )}

              {/* Step 1: Service Selection & Preferred Appointment */}
              {currentStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-slate-700 mb-2">
                      Select Service (Clear USD Starting Pricing)
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map((service) => {
                        const isSelected = service.id === serviceId;
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => setServiceId(service.id)}
                            className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                              isSelected
                                ? 'border-blue-700 bg-blue-50/60 ring-1 ring-blue-700'
                                : 'border-slate-200 bg-white hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-display text-sm font-bold text-[#0B1E3D]">
                                {service.name}
                              </span>
                              <span className="font-display text-base font-bold text-blue-700 tabular-nums">
                                {service.priceDisplay}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-2">
                              {service.tagline}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`booking-date-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id={`booking-date-${serviceId}`}
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`booking-time-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Preferred Time Window
                      </label>
                      <select
                        id={`booking-time-${serviceId}`}
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        {APPOINTMENT_TIME_WINDOWS.map((windowLabel) => (
                          <option key={windowLabel} value={windowLabel}>
                            {windowLabel}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Customer Details */}
              {currentStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor={`booking-name-${serviceId}`}
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id={`booking-name-${serviceId}`}
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Jordan Taylor"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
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
                        htmlFor={`booking-email-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        id={`booking-email-${serviceId}`}
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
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
                        htmlFor={`booking-phone-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Customer Phone <span className="text-red-600">*</span>
                      </label>
                      <input
                        id={`booking-phone-${serviceId}`}
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 234-5678"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Property Details & Additional Message */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor={`booking-address-${serviceId}`}
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Property Street Address
                    </label>
                    <input
                      id={`booking-address-${serviceId}`}
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Street address"
                      className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor={`booking-city-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id={`booking-city-${serviceId}`}
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`booking-state-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        State
                      </label>
                      <input
                        id={`booking-state-${serviceId}`}
                        type="text"
                        value={stateCode}
                        onChange={(e) => setStateCode(e.target.value)}
                        placeholder="State (e.g., TX)"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor={`booking-zip-${serviceId}`}
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        ZIP Code
                      </label>
                      <input
                        id={`booking-zip-${serviceId}`}
                        type="text"
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        placeholder="ZIP Code"
                        className="w-full min-h-[44px] px-3.5 py-2 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`booking-message-${serviceId}`}
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Additional Notes
                    </label>
                    <textarea
                      id={`booking-message-${serviceId}`}
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={SERVICE_NOTES_PLACEHOLDERS[serviceId]}
                      className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>
              )}

              {/* Step 4: Review & Submit */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-200">
                      <div>
                        <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">
                          Review Booking Request
                        </p>
                        <h3 className="font-display text-lg font-bold text-slate-900">
                          {activeService.name} ({activeService.priceDisplay} USD)
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setCurrentStep(1)}
                        className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                      >
                        Change
                      </button>
                    </div>

                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Customer Name</dt>
                        <dd className="font-medium text-slate-900">{fullName}</dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Email &amp; Phone</dt>
                        <dd className="font-medium text-slate-900">
                          {email} · {phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Preferred Schedule</dt>
                        <dd className="font-medium text-slate-900">
                          {preferredDate || 'Flexible date'} · {preferredTime}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Property Location</dt>
                        <dd className="font-medium text-slate-900">{formattedProperty}</dd>
                      </div>
                      {message.trim() && (
                        <div className="sm:col-span-2">
                          <dt className="text-xs text-slate-500">Additional Notes</dt>
                          <dd className="text-slate-700 mt-0.5">{message.trim()}</dd>
                        </div>
                      )}
                    </dl>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    Displayed prices are standard starting USD rates; final scope and pricing are
                    confirmed prior to your appointment. Submitting a booking request does not
                    automatically lock in an appointment until schedule availability is confirmed.
                  </p>
                </div>
              )}

              {/* Wizard Footer Actions */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div>
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                      Back
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={onClose}
                      className="min-h-[44px] px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>

                <div>
                  {currentStep < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                    >
                      Continue
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      {isSubmitting && (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      )}
                      {isSubmitting ? 'Submitting Request...' : 'Submit Booking Request'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
