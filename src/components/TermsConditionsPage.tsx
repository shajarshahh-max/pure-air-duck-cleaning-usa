import { Link } from 'react-router-dom';
import { ArrowLeft, Instagram } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TermsConditionsPage() {
  usePageMeta(
    `Terms & Conditions | ${BRAND.name}`,
    'Terms & Conditions for PURE | AIR DUCT CLEANING USA covering website usage, service pricing, booking requests, cancellations, and liability.'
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
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-slate-600">
            <strong className="text-slate-900">{BRAND.name}</strong> · Effective Date:{' '}
            <span className="font-medium text-slate-800">[Insert Effective Date]</span> · Governing
            State Law:{' '}
            <span className="font-medium text-slate-800">[Insert Governing State]</span>
          </p>
          <p className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
            <strong>Notice:</strong> These Terms &amp; Conditions are an editable template that must
            be reviewed and customized for your specific state laws and company operations before
            publication.
          </p>
        </header>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed">
          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              1. Website Usage Terms
            </h2>
            <p>
              By accessing or using this website for {BRAND.name}, you agree to use its booking and
              quote forms solely for lawful, legitimate service inquiries. You agree not to submit
              false contact details, automated spam, or attempt to interfere with website
              availability.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              2. Service Descriptions
            </h2>
            <p>
              Service descriptions for Air Duct Cleaning, Dryer Vent Cleaning, Chimney Cleaning, and
              HVAC Cleaning outline the standard scope of work provided. Demonstration images shown
              in the Gallery represent typical cleaning outcomes and are provided for illustrative
              reference.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              3. Displayed Service Pricing
            </h2>
            <p>
              Starting prices displayed on this website—Air Duct Cleaning ($249 USD), Dryer Vent
              Cleaning ($199 USD), Chimney Cleaning ($249 USD), and HVAC Cleaning ($299 USD)—are
              listed in United States Dollars for standard service scopes. Final project scope and
              confirmation of pricing are reviewed prior to commencing work based on system
              configuration and accessibility.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              4. Booking Requests and Appointment Confirmation
            </h2>
            <p>
              <strong>
                Submitting a booking form or quote form on this website constitutes a service
                request only and does not automatically guarantee an appointment.
              </strong>{' '}
              All appointments are subject to technician availability, service area coverage, and
              confirmation from our scheduling team.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              5. Cancellations and Rescheduling
            </h2>
            <p>
              If you need to reschedule or cancel a confirmed appointment, please notify our team as
              soon as possible via our official Instagram profile or in reply to your confirmation
              email. [Insert advance-notice window or custom scheduling terms before publication.]
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              6. Service Availability
            </h2>
            <p>
              Service availability depends on location, property type, safe equipment access, and
              weather or operational conditions. We reserve the right to decline or reschedule
              requests where safe access to ductwork, vents, chimneys, or HVAC units is unavailable.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              7. Customer Responsibilities
            </h2>
            <p>
              Customers are responsible for providing accurate property location details, ensuring
              adult access to the premises during the scheduled window, and clearing fragile items
              from immediate register, furnace, laundry, or fireplace work areas prior to arrival.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              8. Payment Terms
            </h2>
            <p>
              [Insert your accepted payment methods and payment timing—for example, payment upon
              completion of service—before publishing this website.] No online payments are
              collected directly through this website&apos;s booking request forms.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              9. Limitation of Liability
            </h2>
            <p>
              To the fullest extent permitted by applicable law in [Insert Governing State],{' '}
              {BRAND.name} shall not be liable for pre-existing mechanical defects, damaged or
              improperly installed ductwork, or indirect consequential damages arising from website
              use or pre-existing HVAC/chimney conditions.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-bold text-slate-900 mb-2">
              10. Changes to Terms
            </h2>
            <p>
              We may update these Terms &amp; Conditions periodically by posting the revised
              document on this page with an updated effective date. Questions regarding these terms
              can be directed to our official Instagram page.
            </p>
            <div className="mt-5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
                Contact Us on Instagram
              </a>
            </div>
          </section>
        </div>
      </div>
    </article>
  );
}
