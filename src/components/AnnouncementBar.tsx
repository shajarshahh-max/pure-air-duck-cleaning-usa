import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

const DISMISS_STORAGE_KEY = 'pure_announcement_dismissed_v1';

export function AnnouncementBar() {
  const { config } = useSiteConfig();
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.sessionStorage.getItem(DISMISS_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (!config.announcementBar.enabled || dismissed) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage access failures
    }
  };

  return (
    <div
      role="region"
      aria-label="Promotional announcement"
      className="bg-[#07152B] text-white border-b border-white/10"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 min-h-[38px] py-1.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
        <div className="flex-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span className="font-medium text-slate-100">{config.announcementBar.text}</span>
          {config.announcementBar.linkTo && config.announcementBar.linkText && (
            <Link
              to={config.announcementBar.linkTo}
              className="inline-flex items-center gap-1 font-semibold text-sky-300 hover:text-white underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors"
            >
              {config.announcementBar.linkText}
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss announcement bar"
          className="inline-flex items-center justify-center min-w-[28px] min-h-[28px] rounded text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
