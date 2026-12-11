import { Link } from 'react-router-dom';
import { ArrowLeft, Instagram } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function PrivacyPolicyPage() {
  usePageMeta(
    `Privacy Policy | ${BRAND.name}`,
    'Privacy Policy for PURE | AIR DUCT CLEANING USA explaining customer booking information, email handling, data protection, and privacy rights.'
  );

  return (
    <article className="bg-white min-h-[75vh] py-12 sm:py-16">
      <div className="max-w-[840px] mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900 mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </Link>

        <header className="pb-8 border-b border-slate-200 mb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Legal Documentation · Editable Template
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D] mb-3">
            Privacy Policy
          </h1>
          <p className="text-sm text-slate-600">
            <strong className="text-slate-900">{BRAND.name}</strong> · Effective Date:{' '}
            <span className="font-medium text-slate-800">[Insert Effective Date]</span> · Legal
            Jurisdiction:{' '}
            <span className="font-medium text-slate-800">[Insert Business State / Entity Details]</span>
          </p>
          <p className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong>Notice:</strong> This Privacy Policy is an editable template designed for{' '}
            {BRAND.name}. Please review and update all bracketed placeholders with your legal
            business entity details and applicable state privacy requirements before public launch.
          </p>
        </header>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Information Collected From Customers
            </h2>
            <p>
              When you submit a booking request or free quote request on our website, we collect
              only the information you voluntarily provide, including your full name, email address,
              telephone number for appointment coordination, property street address, city, state,
              ZIP code, selected cleaning service, preferred appointment date and time window, and
              any project notes you include.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. Personal Information Handling
            </h2>
            <p>
              We use your personal information solely to review your service inquiry, prepare a
              service estimate, coordinate scheduling availability, and respond to your questions.
              We do not sell or rent customer contact details to third-party marketing brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. Booking Form Information
            </h2>
            <p>
              Information submitted through our individual service booking forms (Air Duct
              Cleaning, Dryer Vent Cleaning, Chimney Cleaning, or HVAC Cleaning) or our Get a Free
              Quote page is transmitted over an encrypted HTTPS connection to our backend server and
              forwarded privately to our internal business inbox.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              4. Email Communication
            </h2>
            <p>
              When you submit a booking or quote form and a verified sender domain is configured,
              our system sends a confirmation email to the email address you provided summarizing
              your request. [Insert opt-out or retention period details as applicable to your
              business practices.]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              5. Data Protection
            </h2>
            <p>
              We restrict access to submitted customer inquiries to authorized personnel handling
              scheduling and quotes. API keys and private business inbox addresses are stored strictly
              in server-side environment configuration and are never exposed in public browser code.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              6. Third-Party Service Providers
            </h2>
            <p>
              To deliver booking notifications and confirmation emails reliably, form submissions are
              processed through our transactional email provider (Resend) and website hosting
              infrastructure. If you click an external link to our official Instagram page, your
              interaction is governed by Instagram&apos;s own privacy policy and terms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              7. Cookies and Website Analytics
            </h2>
            <p>
              This website uses essential browser functionality required to render pages and process
              form submissions. [Insert details here if you later connect Google Analytics, Meta
              Pixel, or additional cookies, along with your cookie consent preferences.]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              8. Customer Privacy Rights
            </h2>
            <p>
              Depending on your U.S. state of residence, you may have the right to request access to,
              correction of, or deletion of personal information you submitted through our forms.
              [Insert state-specific statutory disclosures if required in your operating
              jurisdictions.]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              9. Contact Through Official Instagram Profile
            </h2>
            <p className="mb-4">
              For privacy questions, data removal inquiries, or general assistance, please contact us
              through our official Instagram profile:
            </p>
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Contact {BRAND.instagramHandle} on Instagram
            </a>
          </section>
        </div>
      </div>
    </article>
  );
}
