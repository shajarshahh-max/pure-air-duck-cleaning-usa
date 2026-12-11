import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ImagePlus,
  KeyRound,
  Loader2,
  LogOut,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { BRAND, type GalleryPhotoItem, type ServiceId } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';

type AdminTab = 'promotions' | 'pricing' | 'requests' | 'gallery';
type SubmissionStatus = 'Pending' | 'Contacted' | 'Scheduled' | 'Completed';

interface AdminStatusResponse {
  ok: boolean;
  envPasscodeConfigured: boolean;
  passwordClaimed: boolean;
  requiresSetup: boolean;
}

interface StoredBooking {
  id: string;
  referenceId: string;
  createdAt: string;
  status: SubmissionStatus;
  serviceName: string;
  priceLabel: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  emailNotificationSent: boolean;
}

interface StoredQuote {
  id: string;
  referenceId: string;
  createdAt: string;
  status: SubmissionStatus;
  serviceName: string;
  priceLabel: string;
  fullName: string;
  email: string;
  phone: string;
  propertyLocation: string;
  message: string;
  emailNotificationSent: boolean;
}

export function AdminPage() {
  const { refreshConfig } = useSiteConfig();

  usePageMeta(
    `Owner Configuration Portal | ${BRAND.name}`,
    'Authorized administrator settings for promotions, announcement bar, pricing, gallery images, and booking requests.'
  );

  // Add noindex strictly while viewing /admin
  useEffect(() => {
    const robots = document.createElement('meta');
    robots.name = 'robots';
    robots.content = 'noindex, nofollow';
    document.head.appendChild(robots);
    return () => {
      robots.remove();
    };
  }, []);

  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminStatus, setAdminStatus] = useState<AdminStatusResponse | null>(null);
  const [loadingStatus, setLoadingStatus] = useState(true);

  // Login / First-run setup form
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  // Admin overview state
  const [activeTab, setActiveTab] = useState<AdminTab>('promotions');
  const [bookings, setBookings] = useState<StoredBooking[]>([]);
  const [quotes, setQuotes] = useState<StoredQuote[]>([]);
  const [emailConfigured, setEmailConfigured] = useState(false);

  // Editable Config fields
  const [abEnabled, setAbEnabled] = useState(true);
  const [abText, setAbText] = useState('');
  const [abLinkText, setAbLinkText] = useState('');
  const [abLinkTo, setAbLinkTo] = useState('/services');

  const [offerEnabled, setOfferEnabled] = useState(false);
  const [offerHeading, setOfferHeading] = useState('EXCLUSIVE CLEANING OFFERS');
  const [offerSubheading, setOfferSubheading] = useState(
    'Explore our professional cleaning services and current offers.'
  );
  const [offerTitle, setOfferTitle] = useState('');
  const [offerDescription, setOfferDescription] = useState('');
  const [discountLabel, setDiscountLabel] = useState('');
  const [eligibleService, setEligibleService] = useState('all');
  const [startDate, setStartDate] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [ctaText, setCtaText] = useState('Explore Services');
  const [ctaTo, setCtaTo] = useState('/services');
  const [frequency, setFrequency] = useState<'once-per-session' | 'once-per-day'>(
    'once-per-session'
  );

  const [prices, setPrices] = useState<Record<ServiceId, string>>({
    'air-duct-cleaning': '249',
    'dryer-vent-cleaning': '199',
    'chimney-cleaning': '249',
    'hvac-cleaning': '299',
  });

  const [customGallery, setCustomGallery] = useState<GalleryPhotoItem[]>([]);
  const [newGalleryCategory, setNewGalleryCategory] =
    useState<GalleryPhotoItem['category']>('Air Duct Cleaning');
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryCaption, setNewGalleryCaption] = useState('');
  const [newGalleryImage, setNewGalleryImage] = useState('');
  const [newGalleryLabel, setNewGalleryLabel] = useState('Company Field Photo');

  const [saveFeedback, setSaveFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [savingConfig, setSavingConfig] = useState(false);
  const [addingPhoto, setAddingPhoto] = useState(false);

  const loadAdminStatus = useCallback(async () => {
    setLoadingStatus(true);
    try {
      const res = await fetch('/api/admin/status');
      const data = await res.json();
      if (res.ok && data.ok) {
        setAdminStatus(data);
      }
    } catch {
      setAuthError('Unable to reach server authentication status.');
    } finally {
      setLoadingStatus(false);
    }
  }, []);

  useEffect(() => {
    void loadAdminStatus();
  }, [loadAdminStatus]);

  const loadOverview = useCallback(async (token: string) => {
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setAuthToken(null);
        return;
      }
      const data = await res.json();
      if (res.ok && data.ok) {
        const cfg = data.siteConfig;
        setAbEnabled(Boolean(cfg.announcementBar.enabled));
        setAbText(cfg.announcementBar.text || '');
        setAbLinkText(cfg.announcementBar.linkText || '');
        setAbLinkTo(cfg.announcementBar.linkTo || '/services');

        setOfferEnabled(Boolean(cfg.specialOffer.enabled));
        setOfferHeading(cfg.specialOffer.heading || 'EXCLUSIVE CLEANING OFFERS');
        setOfferSubheading(
          cfg.specialOffer.subheading ||
            'Explore our professional cleaning services and current offers.'
        );
        setOfferTitle(cfg.specialOffer.offerTitle || '');
        setOfferDescription(cfg.specialOffer.offerDescription || '');
        setDiscountLabel(cfg.specialOffer.discountLabel || '');
        setEligibleService(cfg.specialOffer.eligibleService || 'all');
        setStartDate(cfg.specialOffer.startDate || '');
        setExpirationDate(cfg.specialOffer.expirationDate || '');
        setCtaText(cfg.specialOffer.ctaText || 'Explore Services');
        setCtaTo(cfg.specialOffer.ctaTo || '/services');
        setFrequency(
          cfg.specialOffer.frequency === 'once-per-day'
            ? 'once-per-day'
            : 'once-per-session'
        );

        setPrices({
          'air-duct-cleaning': String(cfg.servicePrices['air-duct-cleaning'] ?? 249),
          'dryer-vent-cleaning': String(cfg.servicePrices['dryer-vent-cleaning'] ?? 199),
          'chimney-cleaning': String(cfg.servicePrices['chimney-cleaning'] ?? 249),
          'hvac-cleaning': String(cfg.servicePrices['hvac-cleaning'] ?? 299),
        });

        setCustomGallery(
          Array.isArray(cfg.customGalleryItems) ? cfg.customGalleryItems : []
        );
        setBookings(Array.isArray(data.bookings) ? data.bookings : []);
        setQuotes(Array.isArray(data.quotes) ? data.quotes : []);
        setEmailConfigured(Boolean(data.emailConfigured));
      }
    } catch {
      setSaveFeedback({ type: 'error', text: 'Failed to load admin overview.' });
    }
  }, []);

  useEffect(() => {
    if (authToken) {
      void loadOverview(authToken);
    }
  }, [authToken, loadOverview]);

  const handleAuthSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);

    if (adminStatus?.requiresSetup) {
      if (passcode.trim().length < 8) {
        setAuthError('Passcode must be at least 8 characters long.');
        return;
      }
      if (passcode.trim() !== confirmPasscode.trim()) {
        setAuthError('Passcodes do not match.');
        return;
      }
    }

    setAuthSubmitting(true);
    try {
      const endpoint = adminStatus?.requiresSetup
        ? '/api/admin/bootstrap'
        : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setPasscode('');
      setConfirmPasscode('');
      setAuthToken(data.token);
      await loadAdminStatus();
    } catch {
      setAuthError('Network error while verifying administrator credentials.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSaveConfig = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setSavingConfig(true);
    setSaveFeedback(null);

    try {
      const res = await fetch('/api/admin/config', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          announcementBar: {
            enabled: abEnabled,
            text: abText.trim(),
            linkText: abLinkText.trim(),
            linkTo: abLinkTo.trim(),
          },
          specialOffer: {
            enabled: offerEnabled,
            heading: offerHeading.trim(),
            subheading: offerSubheading.trim(),
            offerTitle: offerTitle.trim(),
            offerDescription: offerDescription.trim(),
            discountLabel: discountLabel.trim(),
            eligibleService,
            startDate,
            expirationDate,
            ctaText: ctaText.trim(),
            ctaTo: ctaTo.trim(),
            frequency,
          },
          servicePrices: {
            'air-duct-cleaning': Number(prices['air-duct-cleaning']),
            'dryer-vent-cleaning': Number(prices['dryer-vent-cleaning']),
            'chimney-cleaning': Number(prices['chimney-cleaning']),
            'hvac-cleaning': Number(prices['hvac-cleaning']),
          },
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSaveFeedback({
          type: 'error',
          text: data.error || 'Unable to save configuration changes.',
        });
        return;
      }
      await refreshConfig();
      setSaveFeedback({
        type: 'success',
        text: 'Website settings updated successfully.',
      });
    } catch {
      setSaveFeedback({
        type: 'error',
        text: 'Network error while saving settings.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleAddGalleryPhoto = async (e: FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setAddingPhoto(true);
    setSaveFeedback(null);
    try {
      const res = await fetch('/api/admin/gallery', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          category: newGalleryCategory,
          title: newGalleryTitle.trim(),
          caption: newGalleryCaption.trim(),
          demonstrationLabel: newGalleryLabel.trim(),
          image: newGalleryImage.trim(),
          alt: newGalleryTitle.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSaveFeedback({
          type: 'error',
          text: data.error || 'Unable to add gallery image.',
        });
        return;
      }
      setCustomGallery((prev) => [data.item, ...prev]);
      setNewGalleryTitle('');
      setNewGalleryCaption('');
      setNewGalleryImage('');
      await refreshConfig();
      setSaveFeedback({ type: 'success', text: 'Gallery image added.' });
    } catch {
      setSaveFeedback({ type: 'error', text: 'Network error while adding image.' });
    } finally {
      setAddingPhoto(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/gallery/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      setCustomGallery((prev) => prev.filter((item) => item.id !== id));
      await refreshConfig();
    }
  };

  const handleUpdateRequestStatus = async (
    type: 'bookings' | 'quotes',
    id: string,
    status: SubmissionStatus
  ) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/${type}/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authToken}`,
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      if (type === 'bookings') {
        setBookings((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      } else {
        setQuotes((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status } : item))
        );
      }
    }
  };

  const handleDeleteRequest = async (type: 'bookings' | 'quotes', id: string) => {
    if (!authToken) return;
    const res = await fetch(`/api/admin/${type}/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${authToken}` },
    });
    if (res.ok) {
      if (type === 'bookings') {
        setBookings((prev) => prev.filter((item) => item.id !== id));
      } else {
        setQuotes((prev) => prev.filter((item) => item.id !== id));
      }
    }
  };

  if (!authToken) {
    return (
      <div className="bg-slate-50 min-h-[75vh] py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2">
            <div className="w-11 h-11 rounded-lg bg-[#0B1E3D] text-sky-300 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
              {adminStatus?.requiresSetup
                ? 'Set Up Owner Admin Passcode'
                : 'Owner Portal Sign-In'}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              {adminStatus?.requiresSetup
                ? 'Choose an administrator passcode (minimum 8 characters) to lock this preview configuration portal.'
                : 'Restricted configuration panel for PURE | AIR DUCT CLEANING USA.'}
            </p>
          </div>

          {loadingStatus ? (
            <div className="py-6 flex items-center gap-2 text-sm text-slate-600">
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              Checking administrator status...
            </div>
          ) : (
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authError && (
                <div
                  role="alert"
                  className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-xs sm:text-sm text-red-900 flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{authError}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-passcode"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Administrator Passcode
                </label>
                <input
                  id="admin-passcode"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter passcode"
                  className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              {adminStatus?.requiresSetup && (
                <div>
                  <label
                    htmlFor="admin-passcode-confirm"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Confirm Passcode
                  </label>
                  <input
                    id="admin-passcode-confirm"
                    type="password"
                    required
                    value={confirmPasscode}
                    onChange={(e) => setConfirmPasscode(e.target.value)}
                    placeholder="Re-enter passcode"
                    className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
              >
                {authSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <KeyRound className="w-4 h-4" aria-hidden="true" />
                )}
                {adminStatus?.requiresSetup ? 'Claim Admin Access' : 'Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-[75vh] py-10 sm:py-14">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Admin Top Header */}
        <div className="bg-[#0B1E3D] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-1">
              Authorized Owner Portal
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Website &amp; Promotion Controls
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Email notifications: {emailConfigured ? 'Active via Resend secrets' : 'Inactive (configure RESEND_API_KEY, BUSINESS_EMAIL, FROM_EMAIL)'} · Runtime server storage active
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAuthToken(null)}
            className="inline-flex items-center gap-2 min-h-[42px] px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>

        {/* Feedback Banner */}
        {saveFeedback && (
          <div
            role="status"
            className={`p-4 rounded-xl border text-sm flex items-center gap-2.5 ${
              saveFeedback.type === 'success'
                ? 'bg-blue-50 border-blue-200 text-blue-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            {saveFeedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 text-red-700 shrink-0" aria-hidden="true" />
            )}
            <span>{saveFeedback.text}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="flex flex-wrap gap-2 p-1.5 bg-white border border-slate-200 rounded-xl w-fit">
          {(
            [
              { id: 'promotions', label: 'Offers & Announcement Bar' },
              { id: 'pricing', label: 'Service Pricing (USD)' },
              { id: 'requests', label: `Requests (${bookings.length + quotes.length})` },
              { id: 'gallery', label: 'Gallery Images' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#0B1E3D] text-white'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1 & 2 Share Config Save Form */}
        {(activeTab === 'promotions' || activeTab === 'pricing') && (
          <form onSubmit={handleSaveConfig} className="space-y-6">
            {activeTab === 'promotions' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Announcement Bar Settings */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <Megaphone className="w-5 h-5 text-blue-700" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Top Announcement Bar
                    </h2>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={abEnabled}
                      onChange={(e) => setAbEnabled(e.target.checked)}
                      className="w-4 h-4 accent-blue-700"
                    />
                    Show slim announcement bar above header
                  </label>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Announcement Text
                    </label>
                    <input
                      type="text"
                      value={abText}
                      onChange={(e) => setAbText(e.target.value)}
                      className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Link Text
                      </label>
                      <input
                        type="text"
                        value={abLinkText}
                        onChange={(e) => setAbLinkText(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Internal Route
                      </label>
                      <select
                        value={abLinkTo}
                        onChange={(e) => setAbLinkTo(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="/services">/services</option>
                        <option value="/free-quote">/free-quote</option>
                        <option value="/contact">/contact</option>
                        <option value="/gallery">/gallery</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Offer Popup Settings */}
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
                    <Sparkles className="w-5 h-5 text-blue-700" aria-hidden="true" />
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Special Offer Popup (8.5s Dwell)
                    </h2>
                  </div>

                  <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={offerEnabled}
                      onChange={(e) => setOfferEnabled(e.target.checked)}
                      className="w-4 h-4 accent-blue-700"
                    />
                    Enable Special Offer Popup (disabled until approved)
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Popup Heading
                      </label>
                      <input
                        type="text"
                        value={offerHeading}
                        onChange={(e) => setOfferHeading(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Offer Title *
                      </label>
                      <input
                        type="text"
                        value={offerTitle}
                        onChange={(e) => setOfferTitle(e.target.value)}
                        placeholder="e.g., Seasonal Duct Checkup"
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Offer Description
                    </label>
                    <textarea
                      rows={2}
                      value={offerDescription}
                      onChange={(e) => setOfferDescription(e.target.value)}
                      placeholder="Describe the approved promotion clearly..."
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Discount (% or USD amount)
                      </label>
                      <input
                        type="text"
                        value={discountLabel}
                        onChange={(e) => setDiscountLabel(e.target.value)}
                        placeholder="e.g., $25 Off or 10% Off"
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Eligible Service
                      </label>
                      <select
                        value={eligibleService}
                        onChange={(e) => setEligibleService(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="all">All Services</option>
                        <option value="Air Duct Cleaning">Air Duct Cleaning</option>
                        <option value="Dryer Vent Cleaning">Dryer Vent Cleaning</option>
                        <option value="Chimney Cleaning">Chimney Cleaning</option>
                        <option value="HVAC Cleaning">HVAC Cleaning</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Expiration Date
                      </label>
                      <input
                        type="date"
                        value={expirationDate}
                        onChange={(e) => setExpirationDate(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Show Frequency
                      </label>
                      <select
                        value={frequency}
                        onChange={(e) =>
                          setFrequency(
                            e.target.value === 'once-per-day'
                              ? 'once-per-day'
                              : 'once-per-session'
                          )
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="once-per-session">Once per session</option>
                        <option value="once-per-day">Once per day</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        CTA Button Text
                      </label>
                      <input
                        type="text"
                        value={ctaText}
                        onChange={(e) => setCtaText(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        CTA Route
                      </label>
                      <select
                        value={ctaTo}
                        onChange={(e) => setCtaTo(e.target.value)}
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="/services">/services</option>
                        <option value="/services/air-duct-cleaning">/services/air-duct-cleaning</option>
                        <option value="/services/dryer-vent-cleaning">/services/dryer-vent-cleaning</option>
                        <option value="/services/chimney-cleaning">/services/chimney-cleaning</option>
                        <option value="/services/hvac-cleaning">/services/hvac-cleaning</option>
                        <option value="/free-quote">/free-quote</option>
                        <option value="/contact">/contact</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'pricing' && (
              <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 max-w-2xl">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">
                    Service Starting Prices (USD)
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Prices are displayed consistently across service cards, detail pages, and
                    booking summaries.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {(
                    [
                      ['air-duct-cleaning', 'Air Duct Cleaning'],
                      ['dryer-vent-cleaning', 'Dryer Vent Cleaning'],
                      ['chimney-cleaning', 'Chimney Cleaning'],
                      ['hvac-cleaning', 'HVAC Cleaning'],
                    ] as const
                  ).map(([key, label]) => (
                    <div key={key}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {label} (USD $)
                      </label>
                      <input
                        type="number"
                        min={49}
                        max={5000}
                        value={prices[key]}
                        onChange={(e) =>
                          setPrices((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg tabular-nums"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={savingConfig}
              className="inline-flex items-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-60 rounded-lg cursor-pointer"
            >
              {savingConfig && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
              Save Changes
            </button>
          </form>
        )}

        {/* Tab 3: Booking & Quote Requests */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Service Booking Requests ({bookings.length})
              </h2>
              {bookings.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No booking requests submitted during this server session yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {bookings.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 text-sm">
                        <p className="font-display font-bold text-slate-900">
                          {item.referenceId} · {item.serviceName} ({item.priceLabel})
                        </p>
                        <p className="text-slate-700">
                          {item.fullName} · {item.email} · {item.phone}
                        </p>
                        <p className="text-xs text-slate-500">
                          Schedule: {item.preferredDate || 'Flexible'} ·{' '}
                          {item.preferredTime || 'Flexible'} | Location:{' '}
                          {[item.address, item.city, item.state, item.zipCode]
                            .filter(Boolean)
                            .join(', ') || 'Not specified'}
                        </p>
                        {item.message && (
                          <p className="text-xs text-slate-600 pt-1">Note: {item.message}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`Update status for ${item.referenceId}`}
                          value={item.status}
                          onChange={(e) =>
                            void handleUpdateRequestStatus(
                              'bookings',
                              item.id,
                              e.target.value as SubmissionStatus
                            )
                          }
                          className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDeleteRequest('bookings', item.id)}
                          aria-label={`Delete ${item.referenceId}`}
                          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Free Quote Requests ({quotes.length})
              </h2>
              {quotes.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No quote requests submitted during this server session yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {quotes.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1 text-sm">
                        <p className="font-display font-bold text-slate-900">
                          {item.referenceId} · {item.serviceName} ({item.priceLabel})
                        </p>
                        <p className="text-slate-700">
                          {item.fullName} · {item.email} · {item.phone}
                        </p>
                        <p className="text-xs text-slate-500">
                          Location: {item.propertyLocation}
                        </p>
                        {item.message && (
                          <p className="text-xs text-slate-600 pt-1">Note: {item.message}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <select
                          aria-label={`Update status for ${item.referenceId}`}
                          value={item.status}
                          onChange={(e) =>
                            void handleUpdateRequestStatus(
                              'quotes',
                              item.id,
                              e.target.value as SubmissionStatus
                            )
                          }
                          className="min-h-[38px] px-3 py-1.5 text-xs font-semibold bg-white border border-slate-300 rounded-lg"
                        >
                          <option value="Pending">Pending</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Scheduled">Scheduled</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button
                          type="button"
                          onClick={() => void handleDeleteRequest('quotes', item.id)}
                          aria-label={`Delete ${item.referenceId}`}
                          className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Gallery Manager */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleAddGalleryPhoto}
              className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
                <ImagePlus className="w-5 h-5 text-blue-700" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold text-slate-900">
                  Add Company Gallery Photo
                </h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Category
                </label>
                <select
                  value={newGalleryCategory}
                  onChange={(e) =>
                    setNewGalleryCategory(
                      e.target.value as GalleryPhotoItem['category']
                    )
                  }
                  className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                >
                  <option value="Air Duct Cleaning">Air Duct Cleaning</option>
                  <option value="Dryer Vent Cleaning">Dryer Vent Cleaning</option>
                  <option value="Chimney Cleaning">Chimney Cleaning</option>
                  <option value="HVAC Cleaning">HVAC Cleaning</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  value={newGalleryTitle}
                  onChange={(e) => setNewGalleryTitle(e.target.value)}
                  placeholder="Residential Return Grille Cleaning"
                  className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Verified HTTPS Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={newGalleryImage}
                  onChange={(e) => setNewGalleryImage(e.target.value)}
                  placeholder="https://example.com/company-photo.jpg"
                  className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Caption
                </label>
                <textarea
                  rows={2}
                  value={newGalleryCaption}
                  onChange={(e) => setNewGalleryCaption(e.target.value)}
                  placeholder="Short description of the completed cleaning..."
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Source Label
                </label>
                <input
                  type="text"
                  value={newGalleryLabel}
                  onChange={(e) => setNewGalleryLabel(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm border border-slate-300 rounded-lg"
                />
              </div>

              <button
                type="submit"
                disabled={addingPhoto}
                className="w-full min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                {addingPhoto ? 'Adding...' : 'Add Photo to Gallery'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-slate-900">
                Uploaded Gallery Additions ({customGallery.length})
              </h2>
              {customGallery.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No custom company photos added yet. Default demonstration visuals remain active on
                  the Gallery page.
                </p>
              ) : (
                <div className="space-y-3">
                  {customGallery.map((item) => (
                    <div
                      key={item.id}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-blue-700">{item.category}</p>
                        <p className="font-display font-bold text-sm text-slate-900 truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-slate-500 truncate">{item.image}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteGallery(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="min-h-[38px] min-w-[38px] inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-red-700 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
