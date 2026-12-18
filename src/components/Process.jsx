import { motion } from 'framer-motion';
import { Code, Compass, MessageSquare, Rocket } from 'lucide-react';
import { processSteps } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const stepIcons = [MessageSquare, Compass, Code, Rocket];

export default function Process() {
  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#14141A]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="process-heading"
          eyebrow="My Working Process"
          title="From First Message to"
          highlight="Smooth Launch in 4 Steps."
          description="A simple, predictable workflow so you always know where your project stands—without technical guesswork."
          align="center"
        />

        <div className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, index) => {
            const Icon = stepIcons[index] || Rocket;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group glass-card glass-card-hover relative flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#D95B1C]">
                      {item.step}.
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#14141A]/10 bg-[#FAF8F5] text-[#5A5A66] transition-colors group-hover:border-[#FF8A50] group-hover:text-[#C94E14]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#14141A] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5A5A66]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 h-0.5 w-12 rounded-full bg-[#14141A]/10 transition-all duration-300 group-hover:w-full group-hover:bg-[#FF8A50]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
