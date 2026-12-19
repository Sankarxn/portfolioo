import { ArrowUp } from 'lucide-react';
import { navLinks, personalInfo } from '../data/portfolioData';
import { SocialLinksList } from './SocialIcons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#14141A]/[0.08] bg-[#F2EFE9]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Minimal Branding */}
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-extrabold tracking-tight text-[#14141A]"
            >
              {personalInfo.name}
              <span className="text-[#FF8A50]">.</span>
            </a>
            <p className="mt-2 max-w-sm text-sm text-[#5A5A66]">
              {personalInfo.role} based in {personalInfo.location}. Crafting modern websites and
              MERN stack applications.
            </p>
          </div>

          {/* Quick Navigation */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-[#5A5A66]">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#C94E14]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex flex-wrap items-center gap-4">
            <SocialLinksList />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#14141A]/15 bg-white text-[#14141A] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF8A50] hover:bg-[#14141A] hover:text-[#FAF8F5] cursor-pointer"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#14141A]/[0.08] pt-6 text-xs text-[#5A5A66] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#5A5A66]/90">
            Designed &amp; built with React, Tailwind CSS &amp; Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
