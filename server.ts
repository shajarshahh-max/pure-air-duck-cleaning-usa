import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type NextFunction, type Request, type Response } from 'express';
import { Resend } from 'resend';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const INSTAGRAM_URL = 'https://www.instagram.com/pureairductcleaning_usa/';

type ServiceKey =
  | 'air-duct-cleaning'
  | 'dryer-vent-cleaning'
  | 'chimney-cleaning'
  | 'hvac-cleaning';

interface ServiceCatalogEntry {
  name: string;
  defaultPriceUsd: number;
}

const BASE_SERVICE_CATALOG: Record<string, ServiceCatalogEntry> = {
  'air-duct-cleaning': { name: 'Air Duct Cleaning', defaultPriceUsd: 249 },
  'dryer-vent-cleaning': { name: 'Dryer Vent Cleaning', defaultPriceUsd: 199 },
  'chimney-cleaning': { name: 'Chimney Cleaning', defaultPriceUsd: 249 },
  'hvac-cleaning': { name: 'HVAC Cleaning', defaultPriceUsd: 299 },
  'custom-multi-service': { name: 'Multiple Services / Custom Estimate', defaultPriceUsd: 0 },
};

export interface SiteConfigState {
  announcementBar: {
    enabled: boolean;
    text: string;
    linkText: string;
    linkTo: string;
  };
  specialOffer: {
    enabled: boolean;
    heading: string;
    subheading: string;
    offerTitle: string;
    offerDescription: string;
    discountLabel: string;
    eligibleService: string;
    startDate: string;
    expirationDate: string;
    ctaText: string;
    ctaTo: string;
    frequency: 'once-per-session' | 'once-per-day';
  };
  servicePrices: Record<ServiceKey, number>;
  customGalleryItems: Array<{
    id: string;
    category: 'Air Duct Cleaning' | 'Dryer Vent Cleaning' | 'Chimney Cleaning' | 'HVAC Cleaning';
    title: string;
    caption: string;
    demonstrationLabel: string;
    image: string;
    alt: string;
  }>;
}

type SubmissionStatus = 'Pending' | 'Contacted' | 'Scheduled' | 'Completed';

interface StoredBookingRecord {
  id: string;
  referenceId: string;
  createdAt: string;
  status: SubmissionStatus;
  serviceId: string;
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

interface StoredQuoteRecord {
  id: string;
  referenceId: string;
  createdAt: string;
  status: SubmissionStatus;
  serviceId: string;
  serviceName: string;
  priceLabel: string;
  fullName: string;
  email: string;
  phone: string;
  propertyLocation: string;
  message: string;
  emailNotificationSent: boolean;
}

const siteConfig: SiteConfigState = {
  announcementBar: {
    enabled: true,
    text: 'Professional Air Duct & HVAC Cleaning Services',
    linkText: 'Explore Services',
    linkTo: '/services',
  },
  specialOffer: {
    enabled: false,
    heading: 'EXCLUSIVE CLEANING OFFERS',
    subheading: 'Explore our professional cleaning services and current offers.',
    offerTitle: '',
    offerDescription: '',
    discountLabel: '',
    eligibleService: 'all',
    startDate: '',
    expirationDate: '',
    ctaText: 'Explore Services',
    ctaTo: '/services',
    frequency: 'once-per-session',
  },
  servicePrices: {
    'air-duct-cleaning': 249,
    'dryer-vent-cleaning': 199,
    'chimney-cleaning': 249,
    'hvac-cleaning': 299,
  },
  customGalleryItems: [],
};

const bookingRecords: StoredBookingRecord[] = [];
const quoteRecords: StoredQuoteRecord[] = [];
const MAX_STORED_RECORDS = 250;

// Runtime-scoped admin authentication state (never written to plaintext files)
const SESSION_SIGNING_SECRET =
  process.env.ADMIN_SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');
let claimedAdminCredential: { salt: string; hashHex: string } | null = null;

function getEnvAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() || '';
}

function hashWithSalt(passcode: string, salt: string): Buffer {
  return crypto.scryptSync(passcode, salt, 64);
}

function verifyPasscodeAttempt(attempt: string): boolean {
  const envPass = getEnvAdminPasscode();
  if (envPass) {
    const attemptDigest = crypto.createHash('sha256').update(attempt).digest();
    const envDigest = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(attemptDigest, envDigest);
  }
  if (!claimedAdminCredential) return false;
  const derived = hashWithSalt(attempt, claimedAdminCredential.salt);
  const stored = Buffer.from(claimedAdminCredential.hashHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function createAdminToken(): string {
  const payload = Buffer.from(
    JSON.stringify({
      role: 'admin',
      exp: Date.now() + 12 * 60 * 60 * 1000,
      nonce: crypto.randomBytes(8).toString('hex'),
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, providedSig] = parts;
  if (!payload || !providedSig) return false;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(payload)
    .digest('base64url');

  const sigA = Buffer.from(providedSig);
  const sigB = Buffer.from(expectedSig);
  if (sigA.length !== sigB.length || !crypto.timingSafeEqual(sigA, sigB)) {
    return false;
  }

  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization || '';
  const match = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  if (!match || !verifyAdminToken(match[1])) {
    res.status(401).json({ ok: false, error: 'Administrator sign-in required.' });
    return;
  }
  next();
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateLimitStore = new Map<string, number[]>();
const adminAuthRateStore = new Map<string, number[]>();

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function createRateLimiter(store: Map<string, number[]>, maxReq: number, message: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = getClientIp(req);
    const now = Date.now();
    const windowStart = now - RATE_LIMIT_WINDOW_MS;
    const timestamps = (store.get(ip) || []).filter((ts) => ts > windowStart);

    if (timestamps.length >= maxReq) {
      res.status(429).json({
        ok: false,
        configured: true,
        error: message,
      });
      return;
    }

    timestamps.push(now);
    store.set(ip, timestamps);
    next();
  };
}

const submissionRateLimiter = createRateLimiter(
  rateLimitStore,
  RATE_LIMIT_MAX_REQUESTS,
  'Too many requests from this connection. Please wait a few minutes or message us on Instagram.'
);

const adminAuthRateLimiter = createRateLimiter(
  adminAuthRateStore,
  12,
  'Too many authentication attempts. Please wait a few minutes before trying again.'
);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, 160);
}

function cleanField(value: unknown, maxLength = 300): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

function isValidDateString(dateStr: string): boolean {
  if (!dateStr) return true;
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

function isSafeInternalRoute(route: string): boolean {
  return /^\/[a-zA-Z0-9\-/]*$/.test(route);
}

function isSafeImageSource(urlStr: string): boolean {
  if (urlStr.startsWith('/src/assets/images/') && !urlStr.includes('..')) {
    return /\.(jpg|jpeg|png|webp)$/i.test(urlStr);
  }
  try {
    const parsed = new URL(urlStr);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSpecialOfferActiveNow(): boolean {
  const offer = siteConfig.specialOffer;
  if (!offer.enabled || !offer.offerTitle.trim()) return false;

  const today = new Date().toISOString().slice(0, 10);
  if (offer.startDate && /^\d{4}-\d{2}-\d{2}$/.test(offer.startDate) && today < offer.startDate) {
    return false;
  }
  if (
    offer.expirationDate &&
    /^\d{4}-\d{2}-\d{2}$/.test(offer.expirationDate) &&
    today > offer.expirationDate
  ) {
    return false;
  }
  return true;
}

function isSpamSubmission(body: Record<string, unknown>): string | null {
  const honeypot = cleanField(body?.companyWebsite, 200);
  if (honeypot.length > 0) {
    return 'Automated submission rejected.';
  }

  const startedAtRaw = body?.formStartedAt;
  if (typeof startedAtRaw === 'number' && Number.isFinite(startedAtRaw)) {
    const elapsedMs = Date.now() - startedAtRaw;
    if (elapsedMs >= 0 && elapsedMs < 1200) {
      return 'Please review your details before submitting the form.';
    }
  }

  return null;
}

function getEmailConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim() || '';
  const businessEmail = process.env.BUSINESS_EMAIL?.trim() || '';
  const fromEmail = process.env.FROM_EMAIL?.trim() || '';
  const configured = Boolean(apiKey && businessEmail && fromEmail);
  const verifiedSenderDomain =
    configured && !fromEmail.toLowerCase().includes('@resend.dev');

  return {
    apiKey,
    businessEmail,
    fromEmail,
    configured,
    verifiedSenderDomain,
  };
}

function getResolvedServicePriceLabel(serviceId: string): { name: string; priceLabel: string } | null {
  const base = BASE_SERVICE_CATALOG[serviceId];
  if (!base) return null;
  if (serviceId === 'custom-multi-service') {
    return { name: base.name, priceLabel: 'Custom Quote' };
  }
  const priceUsd =
    siteConfig.servicePrices[serviceId as ServiceKey] ?? base.defaultPriceUsd;
  return { name: base.name, priceLabel: `$${priceUsd} USD` };
}

async function createApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    const config = getEmailConfig();
    res.json({
      ok: true,
      emailConfigured: config.configured,
      verifiedSenderDomain: config.verifiedSenderDomain,
    });
  });

  // Public read-only site configuration (non-PII only)
  app.get('/api/site-config', (_req: Request, res: Response) => {
    res.json({
      announcementBar: siteConfig.announcementBar,
      specialOffer: {
        ...siteConfig.specialOffer,
        isCurrentlyActive: isSpecialOfferActiveNow(),
      },
      servicePrices: siteConfig.servicePrices,
      customGalleryItems: siteConfig.customGalleryItems,
    });
  });

  // Admin auth status & one-time bootstrap setup when ADMIN_PASSCODE secret is unset
  app.get('/api/admin/status', (_req: Request, res: Response) => {
    const envPasscodeConfigured = Boolean(getEnvAdminPasscode());
    const passwordClaimed = Boolean(claimedAdminCredential);
    res.json({
      ok: true,
      envPasscodeConfigured,
      passwordClaimed,
      requiresSetup: !envPasscodeConfigured && !passwordClaimed,
    });
  });

  app.post('/api/admin/bootstrap', adminAuthRateLimiter, (req: Request, res: Response) => {
    if (getEnvAdminPasscode()) {
      res.status(403).json({
        ok: false,
        error: 'An administrator passcode is configured in server environment secrets.',
      });
      return;
    }
    if (claimedAdminCredential) {
      res.status(409).json({
        ok: false,
        error: 'Administrator access has already been claimed on this server instance.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 128) {
      res.status(400).json({
        ok: false,
        error: 'Please choose an administrator passcode between 8 and 128 characters.',
      });
      return;
    }

    const salt = crypto.randomBytes(16).toString('hex');
    const hashHex = hashWithSalt(passcode, salt).toString('hex');
    claimedAdminCredential = { salt, hashHex };

    res.status(201).json({
      ok: true,
      token: createAdminToken(),
    });
  });

  app.post('/api/admin/login', adminAuthRateLimiter, (req: Request, res: Response) => {
    const envConfigured = Boolean(getEnvAdminPasscode());
    if (!envConfigured && !claimedAdminCredential) {
      res.status(400).json({
        ok: false,
        requiresSetup: true,
        error: 'Please complete first-run administrator setup first.',
      });
      return;
    }

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const passcode = typeof body.passcode === 'string' ? body.passcode.trim() : '';
    if (!passcode || !verifyPasscodeAttempt(passcode)) {
      res.status(401).json({
        ok: false,
        error: 'Invalid administrator passcode.',
      });
      return;
    }

    res.json({
      ok: true,
      token: createAdminToken(),
    });
  });

  // Protected Admin Endpoints
  app.get('/api/admin/overview', requireAdminAuth, (_req: Request, res: Response) => {
    res.json({
      ok: true,
      siteConfig: {
        ...siteConfig,
        specialOffer: {
          ...siteConfig.specialOffer,
          isCurrentlyActive: isSpecialOfferActiveNow(),
        },
      },
      bookings: bookingRecords,
      quotes: quoteRecords,
      emailConfigured: getEmailConfig().configured,
    });
  });

  app.put('/api/admin/config', requireAdminAuth, (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    if (body.announcementBar && typeof body.announcementBar === 'object') {
      const ab = body.announcementBar as Record<string, unknown>;
      const text = cleanField(ab.text, 140);
      const linkText = cleanField(ab.linkText, 40) || 'Explore Services';
      const linkTo = cleanField(ab.linkTo, 80);
      siteConfig.announcementBar = {
        enabled: Boolean(ab.enabled),
        text: text || 'Professional Air Duct & HVAC Cleaning Services',
        linkText,
        linkTo: isSafeInternalRoute(linkTo) ? linkTo : '/services',
      };
    }

    if (body.specialOffer && typeof body.specialOffer === 'object') {
      const offer = body.specialOffer as Record<string, unknown>;
      const startDate = cleanField(offer.startDate, 20);
      const expirationDate = cleanField(offer.expirationDate, 20);
      if (!isValidDateString(startDate) || !isValidDateString(expirationDate)) {
        res.status(400).json({ ok: false, error: 'Offer dates must use YYYY-MM-DD format.' });
        return;
      }

      const ctaTo = cleanField(offer.ctaTo, 80);
      const freq =
        offer.frequency === 'once-per-day' ? 'once-per-day' : 'once-per-session';
      const offerTitle = cleanField(offer.offerTitle, 120);

      if (Boolean(offer.enabled) && !offerTitle) {
        res.status(400).json({
          ok: false,
          error: 'Please enter an Offer Title before enabling the promotional popup.',
        });
        return;
      }

      siteConfig.specialOffer = {
        enabled: Boolean(offer.enabled),
        heading: cleanField(offer.heading, 80) || 'EXCLUSIVE CLEANING OFFERS',
        subheading:
          cleanField(offer.subheading, 180) ||
          'Explore our professional cleaning services and current offers.',
        offerTitle,
        offerDescription: cleanField(offer.offerDescription, 500),
        discountLabel: cleanField(offer.discountLabel, 60),
        eligibleService: cleanField(offer.eligibleService, 60) || 'all',
        startDate,
        expirationDate,
        ctaText: cleanField(offer.ctaText, 50) || 'Explore Services',
        ctaTo: isSafeInternalRoute(ctaTo) ? ctaTo : '/services',
        frequency: freq,
      };
    }

    if (body.servicePrices && typeof body.servicePrices === 'object') {
      const prices = body.servicePrices as Record<string, unknown>;
      (['air-duct-cleaning', 'dryer-vent-cleaning', 'chimney-cleaning', 'hvac-cleaning'] as const).forEach(
        (key) => {
          const val = Number(prices[key]);
          if (Number.isFinite(val) && val >= 49 && val <= 5000) {
            siteConfig.servicePrices[key] = Math.round(val);
          }
        }
      );
    }

    res.json({
      ok: true,
      siteConfig: {
        ...siteConfig,
        specialOffer: {
          ...siteConfig.specialOffer,
          isCurrentlyActive: isSpecialOfferActiveNow(),
        },
      },
    });
  });

  app.post('/api/admin/gallery', requireAdminAuth, (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;
    const allowedCategories = [
      'Air Duct Cleaning',
      'Dryer Vent Cleaning',
      'Chimney Cleaning',
      'HVAC Cleaning',
    ] as const;

    const category = allowedCategories.find((c) => c === body.category);
    const title = cleanField(body.title, 120);
    const caption = cleanField(body.caption, 280);
    const demonstrationLabel =
      cleanField(body.demonstrationLabel, 120) || 'Company Uploaded Photo';
    const image = cleanField(body.image, 500);
    const alt = cleanField(body.alt, 200) || title;

    if (!category || title.length < 3 || !isSafeImageSource(image)) {
      res.status(400).json({
        ok: false,
        error:
          'Please provide a valid category, title, and an HTTPS image URL (or project image path).',
      });
      return;
    }

    const created = {
      id: `custom-${crypto.randomBytes(4).toString('hex')}`,
      category,
      title,
      caption: caption || title,
      demonstrationLabel,
      image,
      alt,
    };

    siteConfig.customGalleryItems.unshift(created);
    res.status(201).json({ ok: true, item: created });
  });

  app.delete('/api/admin/gallery/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = cleanField(req.params.id, 60);
    const idx = siteConfig.customGalleryItems.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Gallery item not found.' });
      return;
    }
    siteConfig.customGalleryItems.splice(idx, 1);
    res.json({ ok: true });
  });

  app.patch('/api/admin/bookings/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = cleanField(req.params.id, 60);
    const status = cleanField((req.body as Record<string, unknown>)?.status, 30) as SubmissionStatus;
    const validStatuses: SubmissionStatus[] = ['Pending', 'Contacted', 'Scheduled', 'Completed'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ ok: false, error: 'Invalid status value.' });
      return;
    }
    const target = bookingRecords.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ ok: false, error: 'Booking record not found.' });
      return;
    }
    target.status = status;
    res.json({ ok: true, item: target });
  });

  app.delete('/api/admin/bookings/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = cleanField(req.params.id, 60);
    const idx = bookingRecords.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Booking record not found.' });
      return;
    }
    bookingRecords.splice(idx, 1);
    res.json({ ok: true });
  });

  app.patch('/api/admin/quotes/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = cleanField(req.params.id, 60);
    const status = cleanField((req.body as Record<string, unknown>)?.status, 30) as SubmissionStatus;
    const validStatuses: SubmissionStatus[] = ['Pending', 'Contacted', 'Scheduled', 'Completed'];
    if (!validStatuses.includes(status)) {
      res.status(400).json({ ok: false, error: 'Invalid status value.' });
      return;
    }
    const target = quoteRecords.find((item) => item.id === id);
    if (!target) {
      res.status(404).json({ ok: false, error: 'Quote record not found.' });
      return;
    }
    target.status = status;
    res.json({ ok: true, item: target });
  });

  app.delete('/api/admin/quotes/:id', requireAdminAuth, (req: Request, res: Response) => {
    const id = cleanField(req.params.id, 60);
    const idx = quoteRecords.findIndex((item) => item.id === id);
    if (idx === -1) {
      res.status(404).json({ ok: false, error: 'Quote record not found.' });
      return;
    }
    quoteRecords.splice(idx, 1);
    res.json({ ok: true });
  });

  // Public Booking Submission
  app.post('/api/bookings', submissionRateLimiter, async (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const spamReason = isSpamSubmission(body);
    if (spamReason) {
      res.status(400).json({
        ok: false,
        configured: true,
        error: spamReason,
      });
      return;
    }

    const fullName = cleanField(body.fullName, 120);
    const email = cleanField(body.email, 200);
    const phone = cleanField(body.phone, 40);
    const address = cleanField(body.address, 200);
    const city = cleanField(body.city, 100);
    const state = cleanField(body.state, 60);
    const zipCode = cleanField(body.zipCode, 20);
    const serviceId = cleanField(body.serviceId, 60);
    const preferredDate = cleanField(body.preferredDate, 40);
    const preferredTime = cleanField(body.preferredTime, 80);
    const message = cleanField(body.message, 2000);

    const serviceEntry = getResolvedServicePriceLabel(serviceId);
    if (
      fullName.length < 2 ||
      !isValidEmail(email) ||
      !isValidPhone(phone) ||
      !serviceEntry ||
      serviceId === 'custom-multi-service' ||
      !isValidDateString(preferredDate)
    ) {
      res.status(400).json({
        ok: false,
        configured: true,
        error:
          'Please enter a valid full name, email address, 10-digit phone number, and service selection.',
      });
      return;
    }

    const referenceId = `PURE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const bookingItem: StoredBookingRecord = {
      id: crypto.randomUUID(),
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      serviceId,
      serviceName: serviceEntry.name,
      priceLabel: serviceEntry.priceLabel,
      fullName,
      email,
      phone,
      address,
      city,
      state,
      zipCode,
      preferredDate,
      preferredTime,
      message,
      emailNotificationSent: false,
    };

    bookingRecords.unshift(bookingItem);
    if (bookingRecords.length > MAX_STORED_RECORDS) bookingRecords.pop();

    const emailConfig = getEmailConfig();
    if (!emailConfig.configured) {
      res.status(202).json({
        ok: true,
        configured: false,
        emailNotificationSent: false,
        customerConfirmationSent: false,
        referenceId,
        message: `Your booking request for ${serviceEntry.name} (${serviceEntry.priceLabel}) was validated (Reference: ${referenceId}). Automated email notifications are not active until a notification destination is configured—please message us on Instagram to confirm your appointment.`,
      });
      return;
    }

    const resend = new Resend(emailConfig.apiKey);
    const fullLocation = [address, city, state, zipCode].filter(Boolean).join(', ') || 'Not provided';

    const businessHtml = `
      <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto;">
        <div style="background: #0b1e3d; color: #ffffff; padding: 20px 24px;">
          <h1 style="margin: 0; font-size: 18px;">New Booking Request — ${escapeHtml(referenceId)}</h1>
          <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">PURE | AIR DUCT CLEANING USA</p>
        </div>
        <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none;">
          <p style="margin: 0 0 16px;"><strong>Selected Service:</strong> ${escapeHtml(serviceEntry.name)} (${escapeHtml(serviceEntry.priceLabel)})</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Name</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;"><strong>${escapeHtml(fullName)}</strong></td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Phone</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Property Address</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(fullLocation)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Requested Date</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(preferredDate || 'Flexible')}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Requested Time</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(preferredTime || 'Flexible')}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0;">
            <p style="margin: 0 0 6px; font-size: 12px; color: #475569; text-transform: uppercase;">Additional Message</p>
            <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message || 'No additional notes provided.')}</p>
          </div>
        </div>
      </div>
    `;

    try {
      const businessResult = await resend.emails.send({
        from: emailConfig.fromEmail,
        to: [emailConfig.businessEmail],
        replyTo: email,
        subject: sanitizeHeader(`New Booking: ${serviceEntry.name} - ${fullName}`),
        html: businessHtml,
      });

      if (businessResult.error || !businessResult.data?.id) {
        console.error('Resend booking email failure:', businessResult.error?.message || 'Unknown error');
        res.status(502).json({
          ok: false,
          configured: true,
          error:
            'We could not deliver your booking notification right now. Please try again shortly or message us directly on Instagram.',
        });
        return;
      }

      bookingItem.emailNotificationSent = true;
      let customerConfirmationSent = false;
      if (emailConfig.verifiedSenderDomain) {
        const customerHtml = `
          <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto;">
            <div style="background: #0b1e3d; color: #ffffff; padding: 20px 24px;">
              <h1 style="margin: 0; font-size: 18px;">PURE | AIR DUCT CLEANING USA</h1>
              <p style="margin: 6px 0 0; font-size: 13px; color: #93c5fd;">Breathe Cleaner. Live Better!</p>
            </div>
            <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none;">
              <p style="margin: 0 0 14px;">Hello ${escapeHtml(fullName)},</p>
              <p style="margin: 0 0 14px;">Thank you for submitting a booking request (<strong>${escapeHtml(referenceId)}</strong>) with <strong>PURE | AIR DUCT CLEANING USA</strong>.</p>
              <p style="margin: 0 0 8px;"><strong>Service:</strong> ${escapeHtml(serviceEntry.name)} (${escapeHtml(serviceEntry.priceLabel)})</p>
              <p style="margin: 0 0 16px;"><strong>Preferred Schedule:</strong> ${escapeHtml(preferredDate || 'Flexible')} · ${escapeHtml(preferredTime || 'Flexible')}</p>
              <p style="margin: 0 0 14px; font-size: 14px; color: #475569;">Submitting a request does not automatically guarantee an appointment until schedule availability is confirmed.</p>
              <p style="margin: 0; font-size: 14px;">Need to update your request? Message us on Instagram: <a href="${INSTAGRAM_URL}" style="color: #1d4ed8;">@pureairductcleaning_usa</a>.</p>
            </div>
          </div>
        `;

        const customerResult = await resend.emails.send({
          from: emailConfig.fromEmail,
          to: [email],
          subject: sanitizeHeader(
            `Booking Request Received (${referenceId}) - PURE | AIR DUCT CLEANING USA`
          ),
          html: customerHtml,
        });
        customerConfirmationSent = Boolean(!customerResult.error && customerResult.data?.id);
      }

      res.status(200).json({
        ok: true,
        configured: true,
        emailNotificationSent: true,
        referenceId,
        emailId: businessResult.data.id,
        customerConfirmationSent,
        message: `Your booking request for ${serviceEntry.name} (${serviceEntry.priceLabel}) has been delivered successfully.`,
      });
    } catch (err) {
      console.error('Resend booking request exception:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'Unable to reach the email delivery service right now. Please try again shortly or message us on Instagram.',
      });
    }
  });

  // Public Free Quote Submission
  app.post('/api/quotes', submissionRateLimiter, async (req: Request, res: Response) => {
    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    const spamReason = isSpamSubmission(body);
    if (spamReason) {
      res.status(400).json({
        ok: false,
        configured: true,
        error: spamReason,
      });
      return;
    }

    const fullName = cleanField(body.fullName, 120);
    const email = cleanField(body.email, 200);
    const phone = cleanField(body.phone, 40);
    const serviceId = cleanField(body.serviceId, 60);
    const propertyLocation = cleanField(body.propertyLocation, 240);
    const message = cleanField(body.message, 2000);

    const serviceEntry = getResolvedServicePriceLabel(serviceId);
    if (
      fullName.length < 2 ||
      !isValidEmail(email) ||
      !isValidPhone(phone) ||
      !serviceEntry ||
      !propertyLocation
    ) {
      res.status(400).json({
        ok: false,
        configured: true,
        error:
          'Please complete your name, email, 10-digit phone number, service selection, and property location.',
      });
      return;
    }

    const referenceId = `QUOTE-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const quoteItem: StoredQuoteRecord = {
      id: crypto.randomUUID(),
      referenceId,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      serviceId,
      serviceName: serviceEntry.name,
      priceLabel: serviceEntry.priceLabel,
      fullName,
      email,
      phone,
      propertyLocation,
      message,
      emailNotificationSent: false,
    };

    quoteRecords.unshift(quoteItem);
    if (quoteRecords.length > MAX_STORED_RECORDS) quoteRecords.pop();

    const emailConfig = getEmailConfig();
    if (!emailConfig.configured) {
      res.status(202).json({
        ok: true,
        configured: false,
        emailNotificationSent: false,
        customerConfirmationSent: false,
        referenceId,
        message: `Your quote request for ${serviceEntry.name} (${serviceEntry.priceLabel}) was validated (Reference: ${referenceId}). Automated email notifications are not active until a notification destination is configured—please message us on Instagram to follow up.`,
      });
      return;
    }

    const resend = new Resend(emailConfig.apiKey);

    const businessHtml = `
      <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto;">
        <div style="background: #0b1e3d; color: #ffffff; padding: 20px 24px;">
          <h1 style="margin: 0; font-size: 18px;">New Free Quote Request — ${escapeHtml(referenceId)}</h1>
          <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">PURE | AIR DUCT CLEANING USA</p>
        </div>
        <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none;">
          <p style="margin: 0 0 16px;"><strong>Requested Service:</strong> ${escapeHtml(serviceEntry.name)} (${escapeHtml(serviceEntry.priceLabel)})</p>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Name</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;"><strong>${escapeHtml(fullName)}</strong></td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Email</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Customer Phone</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0; color: #475569;">Property Location</td><td style="padding: 8px 0; border-bottom: 1px solid #e2e8f0;">${escapeHtml(propertyLocation)}</td></tr>
          </table>
          <div style="margin-top: 18px; padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0;">
            <p style="margin: 0 0 6px; font-size: 12px; color: #475569; text-transform: uppercase;">Additional Message</p>
            <p style="margin: 0; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message || 'No additional notes provided.')}</p>
          </div>
        </div>
      </div>
    `;

    try {
      const businessResult = await resend.emails.send({
        from: emailConfig.fromEmail,
        to: [emailConfig.businessEmail],
        replyTo: email,
        subject: sanitizeHeader(`New Quote Request: ${serviceEntry.name} - ${fullName}`),
        html: businessHtml,
      });

      if (businessResult.error || !businessResult.data?.id) {
        console.error('Resend quote email failure:', businessResult.error?.message || 'Unknown error');
        res.status(502).json({
          ok: false,
          configured: true,
          error:
            'We could not deliver your quote notification right now. Please try again shortly or message us on Instagram.',
        });
        return;
      }

      quoteItem.emailNotificationSent = true;
      let customerConfirmationSent = false;
      if (emailConfig.verifiedSenderDomain) {
        const customerHtml = `
          <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 640px; margin: 0 auto;">
            <div style="background: #0b1e3d; color: #ffffff; padding: 20px 24px;">
              <h1 style="margin: 0; font-size: 18px;">PURE | AIR DUCT CLEANING USA</h1>
              <p style="margin: 6px 0 0; font-size: 13px; color: #93c5fd;">Breathe Cleaner. Live Better!</p>
            </div>
            <div style="padding: 24px; border: 1px solid #e2e8f0; border-top: none;">
              <p style="margin: 0 0 14px;">Hello ${escapeHtml(fullName)},</p>
              <p style="margin: 0 0 14px;">We received your Free Quote request (<strong>${escapeHtml(referenceId)}</strong>) for <strong>${escapeHtml(serviceEntry.name)}</strong> (${escapeHtml(serviceEntry.priceLabel)}) at <strong>${escapeHtml(propertyLocation)}</strong>.</p>
              <p style="margin: 0 0 14px; font-size: 14px; color: #475569;">Our team will review your property details and follow up with your custom estimate.</p>
              <p style="margin: 0; font-size: 14px;">Message us anytime on Instagram: <a href="${INSTAGRAM_URL}" style="color: #1d4ed8;">@pureairductcleaning_usa</a>.</p>
            </div>
          </div>
        `;

        const customerResult = await resend.emails.send({
          from: emailConfig.fromEmail,
          to: [email],
          subject: sanitizeHeader(
            `Free Quote Request Received (${referenceId}) - PURE | AIR DUCT CLEANING USA`
          ),
          html: customerHtml,
        });
        customerConfirmationSent = Boolean(!customerResult.error && customerResult.data?.id);
      }

      res.status(200).json({
        ok: true,
        configured: true,
        emailNotificationSent: true,
        referenceId,
        emailId: businessResult.data.id,
        customerConfirmationSent,
        message: `Your free quote request for ${serviceEntry.name} has been sent successfully.`,
      });
    } catch (err) {
      console.error('Resend quote request exception:', err instanceof Error ? err.message : err);
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'Unable to reach the email delivery service right now. Please try again shortly or message us on Instagram.',
      });
    }
  });

  app.use('/src/assets/images', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader(
      'Cache-Control',
      process.env.NODE_ENV === 'production'
        ? 'public, max-age=2592000, immutable'
        : 'public, max-age=86400'
    );
    next();
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distPath, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/src/assets',
      express.static(path.join(distPath, 'src/assets'), {
        maxAge: '30d',
        immutable: true,
      })
    );
    app.use(
      express.static(distPath, {
        maxAge: '1h',
        setHeaders: (res, filePath) => {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
