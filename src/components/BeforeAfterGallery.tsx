import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryPair } from '../data/siteData';
import { SafeImage } from './SafeImage';

function GalleryComparisonCard({ pair }: { pair: GalleryPair }) {
  const [sliderPosition, setSliderPosition] = useState(50);

  return (
    <article className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      {/* Interactive Before / After Slider Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden select-none bg-slate-900">
        <SafeImage
          src={pair.afterImage}
          alt={pair.afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
          fallbackTitle={pair.title}
          sizes="(max-width: 1023px) 100vw, 560px"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <SafeImage
            src={pair.beforeImage}
            alt={pair.beforeAlt}
            className="w-full h-full object-cover"
            fallbackTitle={pair.title}
            sizes="(max-width: 1023px) 100vw, 560px"
          />
        </div>

        {/* Vertical Divider Line + Handle */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-sm pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-slate-300 shadow-md flex items-center justify-center text-blue-700">
            <SlidersHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Before / After Labels */}
        <div className="absolute top-3 left-3 pointer-events-none px-2.5 py-1 rounded bg-slate-950/80 text-white text-xs font-semibold">
          Before
        </div>
        <div className="absolute top-3 right-3 pointer-events-none px-2.5 py-1 rounded bg-blue-700/90 text-white text-xs font-semibold">
          After
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={sliderPosition}
          aria-label={`Compare before and after demonstration for ${pair.title}`}
          onChange={(e) => setSliderPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
        />
      </div>

      {/* Card Body & Quick Controls */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700 mb-1">{pair.serviceCategory}</p>
          <h3 className="font-display text-xl font-bold text-slate-900 mb-1.5">{pair.title}</h3>
          <p className="text-xs font-medium text-slate-500 mb-3">{pair.demonstrationNote}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{pair.summary}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <span className="text-xs font-medium text-slate-500">Quick View</span>
          <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setSliderPosition(100)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                sliderPosition >= 85
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Before
            </button>
            <button
              type="button"
              onClick={() => setSliderPosition(50)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                sliderPosition > 15 && sliderPosition < 85
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Split View
            </button>
            <button
              type="button"
              onClick={() => setSliderPosition(0)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                sliderPosition <= 15
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              After
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export function BeforeAfterGallery() {
  return (
    <section id="gallery" className="py-20 sm:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-700 mb-3">
              Before &amp; After Gallery
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]"
            >
              Air Duct, Dryer Vent, Chimney &amp; HVAC Cleaning Demonstrations
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Interactive demonstration comparisons illustrating before-and-after cleaning results
            across all four services until actual company project photography is uploaded.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {GALLERY_ITEMS.map((pair) => (
            <GalleryComparisonCard key={pair.id} pair={pair} />
          ))}
        </div>
      </div>
    </section>
  );
}
