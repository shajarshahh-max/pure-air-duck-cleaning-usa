import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, CheckCircle2, Clock, Shield, Sparkles } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';

const FEATURE_ICONS = [Sparkles, Shield, CheckCircle2, Clock, Building2];

interface WhyChooseUsSectionProps {
  onGetFreeQuote?: () => void;
  showCtaLink?: boolean;
}

export function WhyChooseUsSection({
  onGetFreeQuote,
  showCtaLink = false,
}: WhyChooseUsSectionProps) {
  return (
    <section id="why-choose-us" className="py-20 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-700 mb-3">
              Why Choose PURE
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]"
            >
              Five Pillars of Reliable Service &amp; Clean Workmanship
            </h2>
          </div>

          {showCtaLink ? (
            <Link
              to="/free-quote"
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap self-start md:self-auto"
            >
              Get a Free Quote
            </Link>
          ) : (
            <button
              type="button"
              onClick={onGetFreeQuote}
              className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0B1E3D] hover:bg-blue-700 rounded-lg transition-colors duration-150 whitespace-nowrap self-start md:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              Get a Free Quote
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`${spanClass} bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-700">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{item.description}</p>
                </div>

                <p className="text-xs font-medium text-blue-700 pt-3 border-t border-slate-200/80">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
