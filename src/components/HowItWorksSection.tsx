import { motion } from 'motion/react';
import { CalendarCheck2, CheckCircle2, ClipboardList, Sparkles } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/siteData';

const STEP_ICONS = [ClipboardList, CalendarCheck2, CheckCircle2, Sparkles];

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 mb-2">
            Simple 4-Step Process
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1E3D]"
          >
            How Our Cleaning Process Works
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Clear scheduling from choosing your service through final walk-through—no hidden fees or
            confusing packages.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Desktop horizontal connector line behind icons */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-slate-300 z-0"
          />

          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = STEP_ICONS[idx % STEP_ICONS.length];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-lg bg-[#0B1E3D] text-white flex items-center justify-center shadow-xs">
                      <Icon className="w-5 h-5 text-sky-300" aria-hidden="true" />
                    </div>
                    <span className="font-display text-sm font-bold text-blue-700 tabular-nums">
                      Step {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
