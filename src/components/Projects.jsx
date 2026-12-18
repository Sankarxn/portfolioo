import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarCheck,
  Check,
  ExternalLink,
  FolderGit2,
  MapPin,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

function ResortHubMockup() {
  return (
    <div className="rounded-2xl border border-[#14141A]/[0.08] bg-[#F2EFE9] p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {/* Desktop Preview */}
        <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-[#14141A]/10 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#14141A]/[0.07] bg-[#FAF8F5] px-3 py-2">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#14141A]/20" />
              <span className="h-2 w-2 rounded-full bg-[#14141A]/20" />
              <span className="h-2 w-2 rounded-full bg-[#14141A]/20" />
            </div>
            <span className="font-mono text-[10px] text-[#5A5A66]">resorthub.app</span>
            <span className="rounded bg-[#FF8A50]/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#C94E14]">
              MERN
            </span>
          </div>

          <div className="space-y-3 p-3.5 sm:p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs font-bold text-[#14141A]">ResortHub</span>
              <span className="rounded-full bg-[#14141A] px-2.5 py-0.5 text-[10px] font-semibold text-[#FAF8F5]">
                Book Now
              </span>
            </div>

            <div className="rounded-lg border border-[#14141A]/[0.07] bg-[#FAF8F5] p-3">
              <p className="font-display text-sm font-bold text-[#14141A]">
                Find Your Resort Stay
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2 text-[10px] text-[#5A5A66]">
                <div className="flex items-center gap-1 rounded bg-white px-2 py-1.5 border border-[#14141A]/[0.06]">
                  <MapPin className="h-3 w-3 shrink-0 text-[#D95B1C]" aria-hidden="true" />
                  <span className="truncate">Location</span>
                </div>
                <div className="flex items-center gap-1 rounded bg-white px-2 py-1.5 border border-[#14141A]/[0.06]">
                  <CalendarCheck className="h-3 w-3 shrink-0 text-[#D95B1C]" aria-hidden="true" />
                  <span className="truncate">Dates</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {['Backwater Villa', 'Hilltop Suite'].map((room) => (
                <div
                  key={room}
                  className="rounded-lg border border-[#14141A]/[0.07] bg-[#FAF8F5] p-2"
                >
                  <div className="mb-1.5 h-9 rounded bg-gradient-to-tr from-[#FF8A50]/25 to-[#F2EFE9]" />
                  <p className="truncate text-[11px] font-semibold text-[#14141A]">{room}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Preview */}
        <div className="mx-auto w-full max-w-[220px] shrink-0 overflow-hidden rounded-2xl border-2 border-[#14141A]/20 bg-[#14141A] p-2 shadow-md sm:mx-0 sm:w-40">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/25" aria-hidden="true" />
          <div className="flex h-[calc(100%-0.75rem)] flex-col justify-between space-y-2.5 rounded-xl bg-[#FAF8F5] p-2.5">
            <div className="flex items-center justify-between">
              <span className="font-display text-[11px] font-bold text-[#14141A]">ResortHub</span>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-emerald-700">
                Mobile
              </span>
            </div>

            <div className="rounded-lg bg-gradient-to-br from-[#FF8A50]/25 to-white p-2">
              <p className="text-[10px] font-bold text-[#14141A]">Deluxe Suite</p>
              <p className="mt-0.5 font-mono text-[9px] text-[#C94E14]">Available</p>
            </div>

            <div className="rounded-lg bg-[#14141A] py-1.5 text-center text-[10px] font-bold text-[#FAF8F5]">
              Confirm Booking
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#14141A]/10 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="projects-heading"
          eyebrow="Featured Work"
          title="Built to"
          highlight="Perform in Production."
          description="Real full-stack work demonstrating responsive UI, clean APIs, and scalable architecture."
        />

        <div className="mt-10 space-y-8 sm:mt-12">
          {projectsData.map((project) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.5 }}
              className="glass-card overflow-hidden rounded-3xl p-5 sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                {/* Responsive Preview */}
                <div className="lg:col-span-6">
                  <ResortHubMockup />
                </div>

                {/* Minimal Project Summary */}
                <div className="lg:col-span-6">
                  <span className="inline-block rounded-full border border-[#FF8A50]/40 bg-[#FF8A50]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#C94E14] uppercase">
                    {project.badge}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-extrabold text-[#14141A] sm:text-3xl lg:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#C94E14]">
                    {project.subtitle}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#5A5A66] sm:text-base">
                    {project.description}
                  </p>

                  {/* Key Outcomes */}
                  <ul className="mt-5 space-y-2">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#14141A]/90">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D95B1C]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#14141A]/10 bg-[#FAF8F5] px-2.5 py-1 font-mono text-xs font-medium text-[#14141A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action CTAs */}
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14141A] px-6 py-3 text-sm font-bold text-[#FAF8F5] transition-all hover:-translate-y-0.5 hover:bg-[#D95B1C] sm:w-auto"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="h-4 w-4 text-[#FF8A50]" aria-hidden="true" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#14141A]/15 bg-white px-6 py-3 text-sm font-semibold text-[#14141A] transition-all hover:border-[#FF8A50] sm:w-auto"
                      >
                        <FolderGit2 className="h-4 w-4 text-[#D95B1C]" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}

                    <a
                      href="#contact"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all sm:w-auto ${
                        project.liveDemoUrl
                          ? 'border border-[#14141A]/15 bg-white text-[#14141A] hover:border-[#FF8A50]'
                          : 'bg-[#14141A] text-[#FAF8F5] hover:-translate-y-0.5 hover:bg-[#D95B1C]'
                      }`}
                    >
                      <span>Build Something Similar</span>
                      <ArrowUpRight className="h-4 w-4 text-[#FF8A50]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
