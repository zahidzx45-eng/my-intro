import { NAV_LINKS, PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#0B0F19] no-print">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>© 2026 {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.</p>
        <div className="flex flex-wrap items-center gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="transition-colors hover:text-[#38BDF8]"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
