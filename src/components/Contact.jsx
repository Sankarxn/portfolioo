import { useEffect, useState } from 'react';
import { m } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { personalInfo, servicesData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import { SocialLinksList } from './SocialIcons';

export default function Contact({ selectedService }) {
  const [chosenTopic, setChosenTopic] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setChosenTopic(selectedService);
    }
  }, [selectedService]);

  const composedMessage = chosenTopic
    ? `Hi ${personalInfo.name}, I visited your portfolio and would like to discuss ${chosenTopic}.`
    : personalInfo.whatsappMessage;

  const whatsappUrl = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    composedMessage
  )}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      {/* Lightweight Radial Glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[540px] -translate-x-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,138,80,0.16) 0%, rgba(255,138,80,0) 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          id="contact-heading"
          eyebrow="Let's Talk"
          title="Ready to Start Your Project?"
          highlight="Message Me on WhatsApp."
          description="Skip long contact forms—start a direct conversation on WhatsApp to share your idea, ask questions, and get a clear project plan."
          align="center"
        />

        {/* Primary Direct WhatsApp Conversion Card */}
        <m.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="glass-card relative mt-12 overflow-hidden rounded-3xl p-6 text-center sm:p-10 lg:p-12"
        >
          {/* Optional Topic Quick-Pick (auto-updates WhatsApp greeting) */}
          <div className="mx-auto max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#5A5A66] uppercase">
              Optional: Pick what you need (pre-fills your message)
            </p>
            <div className="mt-3.5 flex flex-wrap justify-center gap-2.5">
              {servicesData.map((service) => {
                const isSelected = chosenTopic === service.title;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() =>
                      setChosenTopic((prev) => (prev === service.title ? '' : service.title))
                    }
                    className={`min-h-[40px] rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#B3420D] bg-[#FF8A50]/18 text-[#B3420D]'
                        : 'border-[#14141A]/12 bg-white/90 text-[#5A5A66] hover:border-[#FF8A50] hover:text-[#14141A]'
                    }`}
                  >
                    {service.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Direct WhatsApp Button (WCAG AA contrast >= 4.5:1) */}
          <div className="mt-8 flex flex-col items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-emerald-700 px-8 py-4 text-base font-bold text-white shadow-xl shadow-emerald-700/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-800 sm:px-10 sm:py-5 sm:text-lg"
            >
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
              <span>Chat with Me on WhatsApp</span>
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <p className="mt-4 text-xs text-[#5A5A66] sm:text-sm">
              Friendly reply · No obligation · Clear scope &amp; transparent pricing
            </p>
          </div>

          {/* Supporting Secondary Channels */}
          <div className="mt-10 grid gap-4 border-t border-[#14141A]/[0.08] pt-8 text-left sm:grid-cols-2">
            {/* Email Copy Card */}
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#14141A]/[0.08] bg-[#FAF8F5] p-4">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF8A50]/18 text-[#C94E14]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] font-medium text-[#5A5A66] uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                      chosenTopic ? `Project Inquiry: ${chosenTopic}` : 'Website Project Inquiry'
                    )}&body=${encodeURIComponent(composedMessage)}`}
                    className="block truncate text-sm font-semibold text-[#14141A] hover:text-[#C94E14]"
                  >
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#14141A]/12 bg-white px-3 py-1.5 text-xs font-medium text-[#5A5A66] transition-colors hover:border-[#FF8A50] hover:text-[#14141A] cursor-pointer"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                    <span className="text-emerald-700">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-3 rounded-2xl border border-[#14141A]/[0.08] bg-[#FAF8F5] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#C94E14] shadow-2xs">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] font-medium text-[#5A5A66] uppercase">
                  Service Area
                </p>
                <p className="text-sm font-semibold text-[#14141A]">
                  {personalInfo.location} · Online &amp; Remote Worldwide
                </p>
              </div>
            </div>
          </div>

          {/* Social Profiles Row */}
          <div className="mt-6 flex flex-col items-center justify-center gap-3">
            <p className="font-mono text-[11px] font-semibold tracking-wider text-[#5A5A66] uppercase">
              Connect Elsewhere
            </p>
            <SocialLinksList showLabels />
          </div>
        </m.div>
      </div>
    </section>
  );
}
