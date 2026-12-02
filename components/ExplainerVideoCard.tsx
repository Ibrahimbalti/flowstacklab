import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';

interface ExplainerVideoCardProps {
  /** Optional local MP4 path in /public/videos/... or YouTube embed URL once exported from NotebookLM */
  videoSrc?: string;
  youtubeEmbedUrl?: string;
  posterImage?: string;
  title?: string;
  subtitle?: string;
  durationLabel?: string;
}

export const DEFAULT_EXPLAINER_YOUTUBE_ID = '3claxbY5Ugg';
export const DEFAULT_EXPLAINER_YOUTUBE_EMBED = `https://www.youtube-nocookie.com/embed/${DEFAULT_EXPLAINER_YOUTUBE_ID}?rel=0&modestbranding=1`;
export const DEFAULT_EXPLAINER_YOUTUBE_WATCH = `https://youtu.be/${DEFAULT_EXPLAINER_YOUTUBE_ID}`;

export function ExplainerVideoCard({
  videoSrc,
  youtubeEmbedUrl = process.env.NEXT_PUBLIC_EXPLAINER_YOUTUBE_URL ||
    DEFAULT_EXPLAINER_YOUTUBE_EMBED,
  posterImage = '/images/hero-automation-stack.jpg',
  title = 'Watch: The Automation Cost Trap — n8n vs Make.com & VPS Economics',
  subtitle = 'An 8-minute visual walkthrough powered by Google NotebookLM breaking down per-operation vs per-execution pricing, 4 GB VPS sizing, and how agencies save $2,500+/year.',
  durationLabel = '8 min visual briefing',
}: ExplainerVideoCardProps) {
  return (
    <section
      aria-label="Visual Video Walkthrough"
      className="border-y border-[#E4DFD9] bg-[#F7F5F2] py-16 lg:py-24"
    >
      <div className="container-xl">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-[#FF4F00]">
              VIDEO OVERVIEW &middot; {durationLabel.toUpperCase()}
            </p>
            <h2 className="mt-3 text-[30px] font-medium leading-[1.1] tracking-[-0.03em] text-[#201515] sm:text-[38px]">
              {title}
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#36302E]">{subtitle}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/calculators/n8n-vs-make-pricing"
                className="group inline-flex h-11 items-center gap-2 rounded-[4px] bg-[#FF4F00] px-5 text-[14px] font-medium text-white transition-colors hover:bg-[#E04500]"
              >
                <span>Test numbers in calculator</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={DEFAULT_EXPLAINER_YOUTUBE_WATCH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-[4px] border border-[#201515] bg-transparent px-4 text-[14px] font-medium text-[#201515] transition-colors hover:bg-white"
              >
                Watch on YouTube
              </a>
              <a
                href="/llms-full.txt"
                className="inline-flex h-11 items-center px-2 text-[14px] font-medium text-[#6F6663] underline decoration-[#C7BEB7] underline-offset-4 transition-colors hover:text-[#201515]"
              >
                Read source brief
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[16px] bg-gradient-to-br from-[#FFD6BF] via-[#FFEDE2] to-[#FFC8A8] p-3 sm:p-5">
              <div className="overflow-hidden rounded-[10px] border border-[#E4DFD9] bg-[#201515]">
                {youtubeEmbedUrl ? (
                  <div className="relative aspect-video w-full">
                    <iframe
                      src={youtubeEmbedUrl}
                      title={title}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                ) : videoSrc ? (
                  <video
                    controls
                    preload="metadata"
                    poster={posterImage}
                    className="aspect-video w-full bg-[#201515] object-cover"
                  >
                    <source src={videoSrc} type="video/mp4" />
                    Your browser does not support HTML5 video playback.
                  </video>
                ) : (
                  <Link
                    href="/calculators/n8n-vs-make-pricing"
                    className="group relative block aspect-video w-full overflow-hidden"
                  >
                    <Image
                      src={posterImage}
                      alt="FlowStackLab AI workflow automation architecture diagram"
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#201515]/35 p-6 text-center transition-colors group-hover:bg-[#201515]/25">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FF4F00] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </span>
                      <span className="mt-4 rounded-full bg-[#201515]/85 px-4 py-1.5 font-mono text-[12px] text-[#FFFDF9]">
                        NotebookLM Video Overview Slot &middot; Drop MP4 in /public/videos/overview.mp4
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
