import { motion } from 'framer-motion';
import { Briefcase, Compass, GraduationCap } from 'lucide-react';
import { timelineData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const iconByType = {
  Experience: Briefcase,
  Education: GraduationCap,
  'Continuous Growth': Compass,
};

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#14141A]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="experience-heading"
          eyebrow="Experience & Education"
          title="Grounded in Practice,"
          highlight="Driven by Learning."
          description="My path combines real-world internship experience, a commerce and finance degree from Kannur University, and continuous hands-on software engineering."
        />

        {/* Modern Vertical Timeline */}
        <div className="relative mt-14 pl-7 sm:pl-10">
          {/* Vertical Spine */}
          <div
            className="absolute top-2 bottom-2 left-2.5 w-px bg-gradient-to-b from-[#FF8A50] via-[#14141A]/15 to-transparent sm:left-4"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const Icon = iconByType[item.type] || Briefcase;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-70px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative"
                >
                  {/* Glowing Timeline Node */}
                  <div
                    className="absolute -left-7 top-6 flex h-5 w-5 items-center justify-center rounded-full border border-[#FF8A50] bg-[#FAF8F5] shadow-[0_0_14px_rgba(255,138,80,0.4)] sm:-left-10 sm:h-8 sm:w-8"
                    aria-hidden="true"
                  >
                    <Icon className="h-2.5 w-2.5 text-[#C94E14] sm:h-3.5 sm:w-3.5" />
                  </div>

                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#FF8A50]/40 bg-[#FF8A50]/15 px-3 py-1 font-mono text-xs font-semibold text-[#C94E14]">
                        {item.type}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#5A5A66]">
                        {item.period}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[#14141A] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#C94E14]">
                      {item.organization}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#5A5A66] sm:text-base">
                      {item.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {item.highlights.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#14141A]/[0.08] bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-[#14141A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
