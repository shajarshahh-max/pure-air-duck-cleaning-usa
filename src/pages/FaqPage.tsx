import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ExternalLink, Instagram, Search } from 'lucide-react';
import { BRAND, FAQ_ITEMS, type FaqCategoryName } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

type FaqCategoryFilter = 'All' | FaqCategoryName;

const FAQ_CATEGORIES: FaqCategoryFilter[] = [
  'All',
  'Air Duct Cleaning',
  'Dryer Vent Cleaning',
  'Chimney Cleaning',
  'HVAC Cleaning',
  'Pricing',
  'Booking',
  'General Questions',
];

export function FaqPage() {
  usePageMeta(
    `Frequently Asked Questions | ${BRAND.name}`,
    'Search answers to common questions about Air Duct Cleaning ($249), Dryer Vent Cleaning ($199), Chimney Cleaning ($249), HVAC Cleaning ($299), pricing, and booking.'
  );

  const [selectedCategory, setSelectedCategory] = useState<FaqCategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const visibleFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedSearch) return true;
    return (
      item.question.toLowerCase().includes(normalizedSearch) ||
      item.answer.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch)
    );
  });

  return (
    <div className="bg-slate-50 min-h-[75vh]">
      {/* Header */}
      <section className="bg-[#0B1E3D] text-white py-14 sm:py-20 border-b border-slate-800">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-3">
            Frequently Asked Questions
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-4"
          >
            Questions &amp; Answers About Our Cleaning Services
          </h1>
          <p className="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed mb-7">
            Search topics or filter by category covering Air Duct Cleaning, Dryer Vent Cleaning,
            Chimney Cleaning, HVAC Cleaning, pricing, and booking.
          </p>

          {/* Search FAQ Feature */}
          <div className="relative max-w-xl">
            <label htmlFor="faq-search-input" className="sr-only">
              Search frequently asked questions
            </label>
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="faq-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g., dryer vent, $249, booking, Instagram)..."
              className="w-full min-h-[46px] pl-10 pr-4 py-2.5 text-sm text-slate-900 bg-white border border-white/20 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
            />
          </div>
        </div>
      </section>

      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Category Filter Tabs */}
        <div className="mb-8 overflow-x-auto pb-1">
          <div
            role="group"
            aria-label="Filter FAQ categories"
            className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
          >
            {FAQ_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-white text-[#0B1E3D] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {category === 'All' ? 'All Questions' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Expandable Accordion List */}
        {visibleFaqs.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-3">
            <p className="font-display text-lg font-bold text-slate-900">
              No matching questions found
            </p>
            <p className="text-sm text-slate-600">
              Try clearing your search term or selecting All Questions above.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="min-h-[40px] px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
            >
              Reset FAQ Filters
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {visibleFaqs.map((item) => {
              const isExpanded = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isExpanded ? null : item.id)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-700"
                  >
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-700 mb-1">
                        {item.category}
                      </p>
                      <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                        {item.question}
                      </h2>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180 text-blue-700' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isExpanded && (
                    <div
                      id={`${item.id}-panel`}
                      className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Help Banner */}
        <div className="mt-12 bg-[#0B1E3D] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold mb-1.5">
              Still Have a Question?
            </h2>
            <p className="text-sm text-slate-200">
              Send us a message on our official Instagram page or submit a request via our Contact
              page.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg transition-colors"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Ask on Instagram
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 text-sm font-semibold text-[#0B1E3D] bg-white hover:bg-sky-50 rounded-lg transition-colors"
            >
              Go to Contact Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
