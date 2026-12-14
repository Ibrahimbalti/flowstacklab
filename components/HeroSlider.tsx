'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDE_MS = 6_000;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

const SLIDES = [
  {
    eyebrow: 'Workflow automation',
    title: 'Price your AI automation stack',
    accent: 'before you subscribe.',
    text: 'Compare n8n Cloud, Make.com and self-hosted n8n side by side for your real workload.',
    image: '/images/hero-automation-stack.jpg',
    imageAlt: 'Workflow automation diagram with linked nodes, servers and charts.',
    primary: { href: '/calculators/n8n-vs-make-pricing', label: 'Open the calculator' },
    secondary: { href: '/compare/n8n-vs-make', label: 'Read the comparison' },
  },
  {
    eyebrow: 'Self-hosting',
    title: 'Run n8n on your own',
    accent: 'low-cost VPS.',
    text: 'Choose a server size, compare hosts and follow the setup steps.',
    image: '/images/guide-vps-hosting.jpg',
    imageAlt: 'Illustration of a Linux VPS with Docker containers running n8n.',
    primary: { href: '/best/vps-to-self-host-n8n', label: 'See the VPS guide' },
    secondary: { href: '/compare/hostinger-vps-vs-digitalocean-for-n8n', label: 'Compare hosts' },
  },
  {
    eyebrow: 'AI voice agents',
    title: 'Price a voice bot',
    accent: 'before you build it.',
    text: 'Estimate voice minutes and automation costs for phone and WhatsApp bots.',
    image: '/images/voice-ai-stack.jpg',
    imageAlt: 'AI voice agent waveform routed to a phone and a WhatsApp message.',
    primary: { href: '/calculators/ai-voice-agent-cost', label: 'Estimate voice cost' },
    secondary: { href: '/best/ai-voice-apis-for-whatsapp-and-phone-bots', label: 'Voice API guide' },
  },
  {
    eyebrow: 'B2B outreach',
    title: 'Know your cold email',
    accent: 'cost per 10,000.',
    text: 'Add up the sending tool, mailboxes and domains for your monthly volume.',
    image: '/images/cold-email-stack.jpg',
    imageAlt: 'Cold email sending inboxes routed to qualified B2B leads.',
    primary: { href: '/calculators/cold-email-stack-cost', label: 'Calculate outreach cost' },
    secondary: { href: '/compare/instantly-vs-smartlead', label: 'Instantly vs Smartlead' },
  },
];

const CHIPS = ['Free calculators', 'No signup needed', 'Rankings cannot be bought'];

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export function HeroSlider() {
  const total = SLIDES.length;
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );
  const playing = !hovered && !focused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % total), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, playing, total]);

  const goTo = (index: number) => setActive((index + total) % total);

  const arrowClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:border-[#FF4F00] hover:bg-[#FF4F00]';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative overflow-hidden bg-[#201515] text-white"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = e.changedTouches[0].clientX - touchStartX.current;
        if (Math.abs(delta) > 50) goTo(active + (delta < 0 ? 1 : -1));
        touchStartX.current = null;
      }}
    >
      <div className="grid">
        {SLIDES.map((slide, index) => {
          const current = index === active;
          const Heading = index === 0 ? 'h1' : 'h2';
          return (
            <div
              key={slide.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
              inert={!current}
              className={`relative flex min-h-[540px] items-center transition-opacity duration-700 [grid-area:1/1] motion-reduce:transition-none lg:min-h-[620px] ${
                current ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                /* priority preloads the LCP image via <link rel="preload">. */
                priority={index === 0}
                loading={index === 0 ? undefined : 'lazy'}
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#201515] via-[#201515]/85 to-[#201515]/30" />

              <div className="container-xl relative w-full pt-16 pb-24">
                <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.14em] text-[#FF8A4C]">
                  <span className="h-px w-8 bg-[#FF4F00]" aria-hidden="true" />
                  {slide.eyebrow}
                </p>
                <Heading className="mt-4 max-w-4xl text-[40px] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[60px] lg:text-[72px]">
                  {slide.title}
                  <span className="block text-[#B83900]">{slide.accent}</span>
                </Heading>
                <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">{slide.text}</p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href={slide.primary.href}
                    className="inline-flex h-12 items-center gap-2 rounded-[6px] bg-[#FF4F00] px-6 text-[15px] font-semibold text-white transition-colors hover:bg-[#E04500]"
                  >
                    {slide.primary.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={slide.secondary.href}
                    className="inline-flex h-12 items-center rounded-[6px] border border-white/40 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#201515]"
                  >
                    {slide.secondary.label}
                  </Link>
                </div>

                <ul className="mt-8 flex flex-wrap gap-2">
                  {CHIPS.map((chip) => (
                    <li
                      key={chip}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[12px] text-white/90"
                    >
                      <Check className="h-3.5 w-3.5 text-[#B83900]" aria-hidden="true" />
                      {chip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>

      <div className="container-xl absolute inset-x-0 bottom-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {SLIDES.map((slide, index) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => goTo(index)}
              aria-label={`Show slide ${index + 1}: ${slide.eyebrow}`}
              aria-current={index === active ? 'true' : undefined}
              className="group py-3"
            >
              <span className="block h-1 w-10 overflow-hidden rounded-full bg-white/30 sm:w-14">
                {index === active ? (
                  <span
                    // Remounting restarts the bar together with the timer.
                    key={`${active}-${playing}`}
                    className={`block h-full bg-[#FF4F00] ${playing ? 'slide-progress' : ''}`}
                    style={playing ? { animationDuration: `${SLIDE_MS}ms` } : undefined}
                  />
                ) : null}
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => goTo(active - 1)} className={arrowClass} aria-label="Previous slide">
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => goTo(active + 1)} className={arrowClass} aria-label="Next slide">
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
