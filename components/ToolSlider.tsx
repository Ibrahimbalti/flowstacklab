'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Check, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { AffiliateButton } from '@/components/AffiliateButton';
import { ToolLogoBadge } from '@/components/ToolLogoBadge';
import { TOOL_PROFILES } from '@/data/tools';

const SLIDE_MS = 5_000;
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

export function ToolSlider() {
  const total = TOOL_PROFILES.length;
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false
  );

  const playing = !stopped && !hovered && !focused && !reducedMotion;

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % total), SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, playing, total]);

  const goTo = (index: number) => setActive((index + total) % total);

  const arrowClass =
    'inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E4DFD9] bg-white text-[#201515] transition-colors hover:border-[#201515] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4F00]';

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Websites we compare"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') goTo(active - 1);
        if (e.key === 'ArrowRight') goTo(active + 1);
      }}
    >
      <div
        className="overflow-hidden border-b border-[#E4DFD9] bg-white"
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
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {TOOL_PROFILES.map((tool, index) => (
            <div
              key={tool.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}: ${tool.name}`}
              inert={index !== active}
              className="grid w-full shrink-0 lg:grid-cols-2"
            >
              <div className="flex flex-col justify-center px-5 py-8 sm:py-10 lg:py-12 lg:pr-10 lg:pl-[max(20px,calc((100vw-1264px)/2+20px))]">
                <div className="flex items-center gap-3">
                  <ToolLogoBadge slug={tool.slug} size="lg" />
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FF4F00]">
                      {tool.category}
                    </p>
                    <p className="font-mono text-[12px] text-[#6F6663]">{tool.website}</p>
                  </div>
                </div>

                <h2 className="mt-4 text-[34px] font-medium leading-[1.05] tracking-[-0.035em] text-[#201515] sm:text-[48px]">
                  {tool.name}
                </h2>
                <p className="mt-2 text-[17px] leading-relaxed text-[#36302E]">{tool.tagline}</p>

                <p className="mt-4 flex flex-wrap items-baseline gap-x-3">
                  <span className="font-mono text-[28px] font-semibold text-[#201515] tabular-nums">
                    {tool.price}
                  </span>
                  <span className="text-[13px] text-[#6F6663]">{tool.priceNote}</span>
                </p>

                <ul className="mt-4 space-y-2 text-[14px] text-[#36302E]">
                  {tool.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4F00]" aria-hidden="true" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <AffiliateButton
                    toolSlug={tool.slug}
                    label={`Visit ${tool.name}`}
                    sourcePage="/"
                    placement={`home_top_slider_${tool.slug}`}
                  />
                  {tool.compareHref ? (
                    <Link
                      href={tool.compareHref}
                      className="text-[14px] font-medium text-[#201515] underline decoration-[#C7BEB7] underline-offset-4 hover:text-[#FF4F00]"
                    >
                      Read the comparison
                    </Link>
                  ) : null}
                </div>
              </div>

              <div className="relative order-first aspect-[16/9] bg-[#F7F5F2] lg:order-last lg:aspect-auto lg:min-h-[520px]">
                <Image
                  src={tool.image}
                  alt=""
                  fill
                  loading={index === 0 ? 'eager' : 'lazy'}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-xl mt-4 flex items-center gap-2">
        <button type="button" onClick={() => goTo(active - 1)} className={arrowClass} aria-label="Previous website">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => goTo(active + 1)} className={arrowClass} aria-label="Next website">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setStopped((s) => !s)}
          className={arrowClass}
          aria-label={stopped ? 'Start automatic slides' : 'Pause automatic slides'}
        >
          {stopped ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
        <span className="ml-auto font-mono text-[12px] text-[#6F6663] tabular-nums">
          {active + 1} / {total}
        </span>
      </div>

      <div className="container-xl mt-3 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-10">
        {TOOL_PROFILES.map((tool, index) => (
          <button
            key={tool.slug}
            type="button"
            onClick={() => goTo(index)}
            aria-current={index === active ? 'true' : undefined}
            className={`flex min-w-[96px] flex-col items-center gap-1.5 rounded-[4px] border px-2 py-2.5 text-[12px] transition-colors lg:min-w-0 ${
              index === active
                ? 'border-[#FF4F00] bg-[#FFF3ED] font-semibold text-[#201515]'
                : 'border-[#E4DFD9] bg-white text-[#36302E] hover:border-[#201515]'
            }`}
          >
            <ToolLogoBadge slug={tool.slug} size="md" />
            <span className="w-full truncate text-center">{tool.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
