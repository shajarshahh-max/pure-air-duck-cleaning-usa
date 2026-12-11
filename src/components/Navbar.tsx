import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  ExternalLink,
  Instagram,
  Menu,
  X,
} from 'lucide-react';
import { BRAND } from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const { services } = useSiteConfig();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesSubmenuOpen, setServicesSubmenuOpen] = useState(false);
  const [isFloatingButton, setIsFloatingButton] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const isServicesActive = pathname === '/services' || pathname.startsWith('/services/');

  // Close drawer cleanly on route navigation
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Switch the right-side header menu button into a fixed floating button when the header scrolls out of view
  useEffect(() => {
    const updateFloatingState = () => {
      if (!headerRef.current) return;
      const rect = headerRef.current.getBoundingClientRect();
      setIsFloatingButton(rect.bottom <= 16);
    };

    updateFloatingState();
    window.addEventListener('scroll', updateFloatingState, { passive: true });
    window.addEventListener('resize', updateFloatingState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateFloatingState);
      window.removeEventListener('resize', updateFloatingState);
    };
  }, []);

  // Lock body scroll and handle Escape key when side drawer is open
  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 50);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [drawerOpen]);

  const drawerLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
      isActive
        ? 'bg-blue-700 text-white shadow-xs'
        : 'text-[#0B1E3D] hover:bg-blue-50 hover:text-blue-700'
    }`;

  const renderMenuButton = (floating: boolean) => (
    <button
      type="button"
      aria-expanded={drawerOpen}
      aria-controls="site-side-drawer"
      aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
      onClick={() => setDrawerOpen((prev) => !prev)}
      className={
        floating
          ? 'fixed top-4 right-4 sm:right-6 z-40 inline-flex items-center gap-2.5 min-h-[46px] px-3.5 sm:px-4 rounded-xl bg-[#0B1E3D]/95 backdrop-blur-md text-white border border-sky-400/40 shadow-lg hover:bg-blue-700 hover:border-white/50 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2'
          : 'inline-flex items-center gap-2.5 min-h-[46px] px-3.5 sm:px-4 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 hover:border-sky-300/60 shadow-xs transition-all duration-150 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300'
      }
    >
      {drawerOpen ? (
        <X className="w-5 h-5 shrink-0" aria-hidden="true" />
      ) : (
        <Menu className="w-5 h-5 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline font-display text-xs font-bold uppercase tracking-wider whitespace-nowrap">
        Menu
      </span>
    </button>
  );

  return (
    <>
      <header
        ref={headerRef}
        className="relative z-30 w-full bg-gradient-to-r from-[#07152B] via-[#0B1E3D] to-[#133A7C] text-white border-b-2 border-sky-400/35 shadow-md"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 sm:py-4 flex items-center justify-between gap-4">
          {/* Prominent Brand Zone: Official Logo + Large Bold Company Name */}
          <Link
            to="/"
            onClick={() => setDrawerOpen(false)}
            className="inline-flex items-center gap-3 sm:gap-4 min-w-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-lg py-0.5"
          >
            <BrandLogo variant="dark-bg" size="lg" iconOnlyOnFallback />
            <span className="font-display font-extrabold tracking-tight leading-tight min-w-0">
              <span className="block sm:inline text-base sm:text-xl md:text-2xl lg:text-[28px] text-white group-hover:text-sky-100 transition-colors">
                PURE <span className="text-sky-400 font-semibold mx-0.5 sm:mx-1.5">|</span>
              </span>{' '}
              <span className="block sm:inline text-[11px] min-[400px]:text-xs sm:text-xl md:text-2xl lg:text-[28px] tracking-wide sm:tracking-tight text-sky-100 sm:text-white group-hover:text-white transition-colors">
                AIR DUCT CLEANING <span className="text-sky-300">USA</span>
              </span>
            </span>
          </Link>

          {/* Right Header Controls: Instagram Icon + Hamburger Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow PURE Air Duct Cleaning USA on Instagram (${BRAND.instagramHandle})`}
              title={`Instagram (${BRAND.instagramHandle})`}
              className="hidden sm:inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 text-sky-200 hover:text-white border border-white/20 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              <Instagram className="w-5 h-5" aria-hidden="true" />
            </a>

            {!isFloatingButton ? (
              renderMenuButton(false)
            ) : (
              <div className="w-[46px] sm:w-[94px] h-[46px] shrink-0" aria-hidden="true" />
            )}
          </div>
        </div>
      </header>

      {/* Fixed Floating Menu Button while user scrolls down the page */}
      {isFloatingButton && !drawerOpen && renderMenuButton(true)}

      {/* Animated Side Drawer Navigation */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Site Navigation Menu">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#07152B]/65 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Drawer Panel */}
            <motion.aside
              id="site-side-drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full max-w-[360px] h-full bg-white text-slate-900 shadow-2xl border-l border-slate-200 flex flex-col"
            >
              {/* Drawer Header */}
              <div className="bg-gradient-to-r from-[#07152B] via-[#0B1E3D] to-[#133A7C] text-white px-5 py-4 flex items-center justify-between gap-3 border-b border-blue-800/40 shrink-0">
                <Link
                  to="/"
                  onClick={() => setDrawerOpen(false)}
                  className="inline-flex items-center gap-2.5 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 rounded-md"
                >
                  <BrandLogo variant="dark-bg" size="sm" iconOnlyOnFallback />
                  <span className="font-display text-xs sm:text-sm font-bold tracking-tight text-white truncate">
                    {BRAND.name}
                  </span>
                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl bg-white/12 hover:bg-white/25 text-white border border-white/20 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>

              {/* Drawer Navigation Links (Exact Order: Home, Services, Gallery, Contact, About, Reviews, FAQ, Get a Free Quote) */}
              <nav
                aria-label="Primary Drawer Navigation"
                className="flex-1 overflow-y-auto px-4 py-5 space-y-1.5"
              >
                <NavLink to="/" end onClick={() => setDrawerOpen(false)} className={drawerLinkClass}>
                  <span>Home</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>

                {/* Services Link + Optional Expandable Service Detail Links */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <NavLink
                      to="/services"
                      end
                      onClick={() => setDrawerOpen(false)}
                      className={`flex-1 flex items-center justify-between min-h-[48px] px-4 py-3 rounded-xl text-base font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 ${
                        isServicesActive
                          ? 'bg-blue-700 text-white shadow-xs'
                          : 'text-[#0B1E3D] hover:bg-blue-50 hover:text-blue-700'
                      }`}
                    >
                      <span>Services</span>
                    </NavLink>
                    <button
                      type="button"
                      aria-expanded={servicesSubmenuOpen}
                      aria-label="Toggle individual service pages"
                      onClick={() => setServicesSubmenuOpen((prev) => !prev)}
                      className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:text-blue-700 hover:bg-blue-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          servicesSubmenuOpen ? 'rotate-180 text-blue-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {servicesSubmenuOpen && (
                    <div className="mt-1.5 ml-3 pl-3 border-l border-slate-200 space-y-1">
                      {services.map((service) => (
                        <Link
                          key={service.id}
                          to={service.route}
                          onClick={() => setDrawerOpen(false)}
                          className="min-h-[42px] flex items-center justify-between gap-2 px-3 py-2 text-sm font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-lg transition-colors"
                        >
                          <span className="truncate">{service.name}</span>
                          <span className="font-display text-xs font-bold text-blue-700 tabular-nums shrink-0">
                            {service.priceDisplay}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <NavLink
                  to="/gallery"
                  onClick={() => setDrawerOpen(false)}
                  className={drawerLinkClass}
                >
                  <span>Gallery</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>

                <NavLink
                  to="/contact"
                  onClick={() => setDrawerOpen(false)}
                  className={drawerLinkClass}
                >
                  <span>Contact</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>

                <NavLink
                  to="/about"
                  onClick={() => setDrawerOpen(false)}
                  className={drawerLinkClass}
                >
                  <span>About</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>

                <NavLink
                  to="/reviews"
                  onClick={() => setDrawerOpen(false)}
                  className={drawerLinkClass}
                >
                  <span>Reviews</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>

                <NavLink
                  to="/faq"
                  onClick={() => setDrawerOpen(false)}
                  className={drawerLinkClass}
                >
                  <span>FAQ</span>
                  <ArrowRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </NavLink>
              </nav>

              {/* Drawer Footer Actions: Free Quote + Official Instagram */}
              <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2.5 shrink-0">
                <Link
                  to="/free-quote"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setDrawerOpen(false)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#0B1E3D] bg-white hover:bg-blue-50 border border-slate-200 rounded-xl transition-colors"
                >
                  <Instagram className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                  <span>Instagram ({BRAND.instagramHandle})</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
