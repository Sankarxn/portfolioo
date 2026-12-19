import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SocialLinksList } from './SocialIcons';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-44 lg:pb-28"
    >
      {/* Lightweight Grid & Radial Glow (zero expensive CSS filter blur on mobile) */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[360px] -translate-x-1/2 rounded-full sm:h-[480px] sm:w-[480px]"
        style={{
          background:
            'radial-gradient(circle, rgba(255,138,80,0.18) 0%, rgba(255,138,80,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Status & Location */}
        <div className="mb-6 flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-700/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-900">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-700" />
            </span>
            {personalInfo.availability}
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#14141A]/10 bg-white/90 px-3 py-1 text-xs font-medium text-[#5A5A66]">
            <MapPin className="h-3.5 w-3.5 text-[#B3420D]" aria-hidden="true" />
            {personalInfo.location}
          </span>
        </div>

        {/* Name & Role */}
        <p className="mb-3 font-mono text-xs font-semibold tracking-widest text-[#B3420D] uppercase sm:text-sm">
          {personalInfo.name} · {personalInfo.role}
        </p>

        {/* Immediate-Render Headline (zero opacity-0 LCP block) */}
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#14141A] sm:text-5xl md:text-6xl lg:leading-[1.06]">
          I Build Fast, Clean{' '}
          <span className="text-gradient-accent">Websites &amp; Web Apps.</span>
        </h1>

        {/* Direct, No-Fluff Summary */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5A5A66] sm:text-lg">
          Freelance web developer &amp; website designer in Kannur, Kerala—building fast React
          apps, landing pages, and portfolio websites for clients across India.
        </p>

        {/* Responsive CTAs */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#14141A] px-6 py-3.5 text-sm font-bold text-[#FAF8F5] shadow-lg shadow-[#14141A]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#B3420D] sm:w-auto sm:px-7 sm:text-base"
          >
            <span>View My Work</span>
            <ArrowRight
              className="h-4 w-4 text-[#FF8A50] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#FAF8F5]"
              aria-hidden="true"
            />
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#14141A]/15 bg-white/95 px-6 py-3.5 text-sm font-semibold text-[#14141A] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8A50] hover:bg-white sm:w-auto sm:px-7 sm:text-base"
          >
            <MessageCircle className="h-4 w-4 text-[#B3420D]" aria-hidden="true" />
            <span>Let&apos;s Discuss Your Project</span>
          </a>
        </div>

        {/* Minimal Social Links */}
        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#14141A]/[0.08] pt-6">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#5A5A66] uppercase">
            Links
          </span>
          <SocialLinksList />
        </div>
      </div>
    </section>
  );
}
