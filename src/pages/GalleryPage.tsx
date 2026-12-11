import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Expand, Info, X } from 'lucide-react';
import {
  BRAND,
  GALLERY_ITEMS,
  GALLERY_PHOTOS,
  type GalleryFilterCategory,
  type GalleryPhotoItem,
} from '../data/siteData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { BeforeAfterGallery } from '../components/BeforeAfterGallery';
import { SafeImage } from '../components/SafeImage';

const FILTER_CATEGORIES: GalleryFilterCategory[] = [
  'All',
  'Air Duct Cleaning',
  'Dryer Vent Cleaning',
  'Chimney Cleaning',
  'HVAC Cleaning',
  'Before & After',
];

export function GalleryPage() {
  const { config } = useSiteConfig();

  usePageMeta(
    `Gallery | ${BRAND.name}`,
    'View Air Duct Cleaning, Dryer Vent Cleaning, Chimney Cleaning, HVAC Cleaning, and Before & After comparison galleries.'
  );

  const [activeCategory, setActiveCategory] = useState<GalleryFilterCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const combinedPhotos: GalleryPhotoItem[] = [
    ...config.customGalleryItems,
    ...GALLERY_PHOTOS,
  ];

  const filteredPhotos: GalleryPhotoItem[] =
    activeCategory === 'All'
      ? combinedPhotos
      : activeCategory === 'Before & After'
        ? []
        : combinedPhotos.filter((photo) => photo.category === activeCategory);

  const showBeforeAfter = activeCategory === 'All' || activeCategory === 'Before & After';

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      {/* Page Header */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
            Visual Gallery &amp; Transformations
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            Air Duct, Dryer Vent, Chimney &amp; HVAC Gallery
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-6">
            Explore service categories and interactive Before &amp; After comparisons. Click any
            photo below for a full-size lightbox preview.
          </p>

          <div className="inline-flex items-start gap-2.5 p-4 rounded-lg bg-white/10 border border-white/15 max-w-3xl text-xs sm:text-sm text-sky-100 leading-relaxed">
            <Info className="w-4 h-4 text-sky-300 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Demonstration Images Notice:</strong> Representative demonstration visuals are
              clearly labeled until genuine company field project photographs are uploaded.
            </span>
          </div>
        </div>
      </section>

      {/* Category Filter Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 overflow-x-auto">
          <div
            role="group"
            aria-label="Gallery Categories"
            className="inline-flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg"
          >
            {FILTER_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === category
                    ? 'bg-white text-[#0B1E3D] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Grid Section */}
      {filteredPhotos.length > 0 && (
        <section className="py-14 sm:py-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
                  {activeCategory === 'All'
                    ? 'All Service Photos'
                    : `${activeCategory} Gallery`}
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Click any image card to open an enlarged lightbox preview.
                </p>
              </div>
              <Link
                to="/services"
                className="text-sm font-semibold text-blue-700 hover:underline whitespace-nowrap"
              >
                View Service Pricing
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-left bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-blue-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <SafeImage
                      src={photo.image}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      fallbackTitle={photo.title}
                      priority={idx < 3}
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 380px"
                    />
                    <div className="absolute bottom-3 right-3 px-2.5 py-1.5 rounded-md bg-slate-950/75 text-white text-xs font-medium inline-flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                      <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                      Preview
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-blue-700 mb-1">{photo.category}</p>
                      <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                        {photo.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                        {photo.caption}
                      </p>
                    </div>
                    <p className="text-[11px] font-medium text-slate-500 pt-3 border-t border-slate-100">
                      {photo.demonstrationLabel}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Interactive Before & After Comparison Section */}
      {showBeforeAfter && (
        <div>
          <BeforeAfterGallery />
          {GALLERY_ITEMS.length > 0 && activeCategory === 'Before & After' && (
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 text-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors"
              >
                Schedule Your Cleaning Request
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Accessible Image Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-4"
        >
          <div className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0B1E3D] text-white">
              <div>
                <p className="text-xs text-sky-300 font-medium">{activePhoto.category}</p>
                <h3 className="font-display text-base sm:text-lg font-bold">{activePhoto.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-200 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-slate-900 aspect-[16/10] w-full flex items-center justify-center">
              <SafeImage
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-full h-full object-contain"
                fallbackTitle={activePhoto.title}
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/70 hover:bg-slate-950 text-white inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
              <div>
                <p className="text-sm text-slate-700">{activePhoto.caption}</p>
                <p className="text-xs text-slate-500 mt-1">{activePhoto.demonstrationLabel}</p>
              </div>
              <span className="text-xs font-medium text-slate-500 tabular-nums shrink-0">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
