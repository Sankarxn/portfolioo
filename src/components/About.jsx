import { m } from 'framer-motion';
import { ArrowUpRight, Briefcase, Code2, Download, GraduationCap } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function About() {
  const hasResume = Boolean(personalInfo.resumeUrl);

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Sales-Focused Story Column */}
          <div className="lg:col-span-7">
            <SectionHeader
              id="about-heading"
              eyebrow="About Me"
              title="Business Clarity Meets"
              highlight="Clean Web Execution."
            />

            <m.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-[#5A5A66] sm:text-lg"
            >
              <p>
                I&apos;m <strong className="font-semibold text-[#14141A]">Sankaran</strong>, a
                freelance web developer based in{' '}
                <strong className="font-semibold text-[#14141A]">Kannur, Kerala</strong>,
                specialising in responsive business websites, landing pages and personal
                portfolios. I work remotely with businesses, startups and professionals across
                India and worldwide, helping them build a stronger online presence.
              </p>

              <p>
                Backed by a{' '}
                <strong className="font-semibold text-[#14141A]">
                  B.Com Finance degree from Kannur University
                </strong>
                , a completed{' '}
                <strong className="font-semibold text-[#14141A]">web development internship</strong>
                , and full-stack MERN builds like{' '}
                <strong className="font-semibold text-[#14141A]">ResortHub</strong>, I focus on fast
                load times, clean code, and direct communication from brief to launch.
              </p>
            </m.div>

            {/* Clean Action Row */}
            <m.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#14141A] px-6 py-3 text-sm font-bold text-[#FAF8F5] shadow-lg shadow-[#14141A]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D95B1C]"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="h-4 w-4 text-[#FF8A50]" aria-hidden="true" />
              </a>

              {hasResume && (
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-[#14141A]/15 bg-white/85 px-6 py-3 text-sm font-semibold text-[#14141A] transition-colors hover:border-[#FF8A50] hover:text-[#C94E14]"
                >
                  <Download className="h-4 w-4 text-[#D95B1C]" aria-hidden="true" />
                  <span>Resume (PDF)</span>
                </a>
              )}
            </m.div>
          </div>

          {/* Right Minimal Proof Cards */}
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            <div className="glass-card glass-card-hover rounded-2xl p-5 sm:col-span-2">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A50]/18 text-[#C94E14]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#14141A]">
                    B.Com Finance · Kannur University
                  </h3>
                  <p className="mt-1 text-sm text-[#5A5A66]">
                    Commercial mindset focused on clarity, trust, and conversions.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF8A50]/18 text-[#C94E14]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-[#14141A]">
                Internship Trained
              </h3>
              <p className="mt-1 text-sm text-[#5A5A66]">
                Real-world frontend builds, fixes, and clean code delivery.
              </p>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FF8A50]/18 text-[#C94E14]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-[#14141A]">
                MERN Stack Ready
              </h3>
              <p className="mt-1 text-sm text-[#5A5A66]">
                Built ResortHub end-to-end with React, Node, Express &amp; MongoDB.
              </p>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
