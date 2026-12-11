import { Instagram } from 'lucide-react';
import { BRAND } from '../data/siteData';

export function FloatingInstagramButton() {
  return (
    <a
      href={BRAND.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Follow and message ${BRAND.name} on Instagram (${BRAND.instagramHandle})`}
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 min-h-[46px] px-3.5 sm:px-4 py-2.5 rounded-full bg-[#0B1E3D] hover:bg-blue-700 text-white border border-white/20 shadow-lg hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
    >
      <Instagram className="w-5 h-5 text-sky-300 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
        Instagram
      </span>
    </a>
  );
}
