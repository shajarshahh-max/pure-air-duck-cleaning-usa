import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Instagram } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { services } = useSiteConfig();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#07152B] text-slate-300 border-t border-slate-800">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Logo, Name & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm"
            >
              <BrandLogo variant="dark-bg" size="md" showTagline />
            </Link>
            <p className="text-sm font-semibold text-white">{BRAND.name}</p>
            <p className="text-sm text-sky-300 font-medium">{BRAND.tagline}</p>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Professional Air Duct, HVAC, Dryer Vent &amp; Chimney Cleaning Services across the
              United States.
            </p>
          </div>

          {/* Dedicated Page Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Company Pages
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/free-quote" className="hover:text-white transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Links to Each Dedicated Service Route */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Our Services (USD)
            </h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={service.route}
                    className="flex items-center justify-between gap-3 hover:text-white transition-colors"
                  >
                    <span>{service.name}</span>
                    <span className="font-display text-xs font-semibold text-sky-300 tabular-nums">
                      {service.priceDisplay}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Instagram Official Contact (No public phone or Gmail) */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white mb-4">
              Connect
            </h3>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">
              Instagram (<span className="text-sky-300 font-medium">{BRAND.instagramHandle}</span>) is
              our primary public contact channel.
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                Instagram
                <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
              </a>
              <Link
                to="/free-quote"
                className="inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors whitespace-nowrap"
              >
                Free Quote
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {currentYear} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-sky-300">{BRAND.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
