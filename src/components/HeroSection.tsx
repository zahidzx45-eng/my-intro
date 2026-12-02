import { ArrowDownRight, Download } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export function HeroSection({ onOpenResumeModal }: HeroSectionProps) {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8"
    >
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Typographic Hierarchy */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-sm font-medium tracking-wide text-[#38BDF8]">
              {PROFILE.sectionTag}
            </p>
            <h1 className="mt-3 text-balance font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {PROFILE.name}
            </h1>
            <p className="mt-4 text-lg font-medium text-slate-200 sm:text-xl">
              {PROFILE.headline}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
              {PROFILE.bio}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-6 py-2.5 text-sm font-semibold text-[#0B0F19] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto whitespace-nowrap shrink-0"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-6 py-2.5 text-sm font-semibold text-slate-100 transition-colors duration-150 hover:border-[#38BDF8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          </div>
        </div>

        {/* Right Column: Matching-Height Editorial Visual Container */}
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-xl border border-slate-800 bg-[#111827]">
            <SafeImage
              src={PROFILE.heroImage}
              alt={PROFILE.heroImageAlt}
              fallbackTitle="Mohammed Zahid · Developer Workspace"
              className="h-72 w-full object-cover sm:h-80 lg:h-full"
            />
          </div>
        </div>
      </div>

      {/* Full-Width Summary Strip Below Hero Split */}
      <div className="mt-12 grid grid-cols-1 divide-y divide-slate-800/80 border-y border-slate-800/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="py-5 sm:pr-6">
          <p className="text-xs font-medium text-slate-400">Core Programming</p>
          <p className="mt-1 font-display text-base font-semibold text-white">
            C, Python &amp; Logic Building
          </p>
        </div>
        <div className="py-5 sm:px-6">
          <p className="text-xs font-medium text-slate-400">Web Development</p>
          <p className="mt-1 font-display text-base font-semibold text-white">
            React, TypeScript &amp; Database Systems
          </p>
        </div>
        <div className="py-5 sm:pl-6">
          <p className="text-xs font-medium text-slate-400">Academic Focus</p>
          <p className="mt-1 font-display text-base font-semibold text-white">
            B.Tech Artificial Intelligence &amp; ML
          </p>
        </div>
      </div>
    </section>
  );
}
