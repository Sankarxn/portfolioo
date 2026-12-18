import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Gauge,
  Globe,
  Sparkles,
  UserSquare2,
  Wrench,
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const serviceIconMap = {
  'landing-page': Sparkles,
  'personal-portfolio': UserSquare2,
  'speed-optimization': Gauge,
  'bug-fixing': Wrench,
  'domain-hosting': Globe,
};

export default function Services({ onSelectService }) {
  const handleInquire = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-20 sm:py-28">
      {/* Subtle section divider */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#14141A]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="services-heading"
          eyebrow="Services"
          title="Focused Web Services with"
          highlight="Clear Outputs."
          description="Landing pages, portfolio websites, speed optimization, and clean fixes—built in Kannur for clients across Kerala and beyond."
        />

        {/* Responsive 5-Card Bento Grid: 1 col (mobile), 2 cols (tablet), 2+3 balanced rows (desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
          {servicesData.map((service, index) => {
            const Icon = serviceIconMap[service.id] || Sparkles;
            const spanClass =
              index < 2
                ? 'lg:col-span-3'
                : index === servicesData.length - 1
                ? 'sm:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`group glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#FF8A50]/35 bg-[#FF8A50]/15 text-[#C94E14] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-[#14141A]/10 bg-[#FAF8F5] px-3 py-1 font-mono text-[11px] font-medium text-[#5A5A66]">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-[#14141A] sm:text-2xl">
                    {service.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#5A5A66]">
                    {service.outcome}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#14141A]/[0.08] pt-4">
                  <p className="mb-2.5 font-mono text-[10px] font-semibold tracking-wider text-[#5A5A66] uppercase">
                    Outputs
                  </p>
                  <ul className="space-y-1.5">
                    {service.outputs.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-medium text-[#14141A]/90 sm:text-sm"
                      >
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#D95B1C]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleInquire(service.title)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C94E14] transition-colors hover:text-[#14141A] cursor-pointer"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
