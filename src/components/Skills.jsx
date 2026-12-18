import { motion } from 'framer-motion';
import { skillsData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { TechLogo } from './TechIcons';

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="skills-heading"
          eyebrow="Skills & Technologies"
          title="A Reliable Full-Stack Toolkit for"
          highlight="Modern Web Builds."
          description="Focused on proven technologies that keep websites fast, maintainable, and easy to scale as your business grows."
          align="center"
        />

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-5">
          {skillsData.map((skill, index) => (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              whileHover={{ y: -4 }}
              className="group glass-card glass-card-hover relative flex flex-col items-start justify-between rounded-2xl p-5 sm:p-6"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#14141A]/10 bg-[#FAF8F5] p-2.5 transition-transform duration-300 group-hover:scale-110 group-hover:border-[#FF8A50]">
                  <TechLogo id={skill.id} className="h-full w-full" />
                </div>

                <span className="rounded-full bg-[#14141A]/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium text-[#5A5A66] transition-colors group-hover:text-[#C94E14]">
                  {skill.category}
                </span>
              </div>

              <div className="mt-5">
                <h3 className="font-display text-lg font-bold text-[#14141A] transition-colors group-hover:text-[#C94E14]">
                  {skill.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5A5A66] sm:text-sm">
                  {skill.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
