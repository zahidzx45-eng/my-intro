import { FileDown, Printer } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  LEARNING_GOALS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { buildResumeSummaryText } from '../utils/portfolioValidation';

export function downloadTextResumeFile() {
  const content = buildResumeSummaryText({
    name: PROFILE.name,
    headline: PROFILE.headline,
    email: PROFILE.email,
    bio: PROFILE.bio,
    learningGoals: LEARNING_GOALS,
    skillGroups: SKILL_GROUPS,
    projects: PROJECTS,
    education: EDUCATION_TIMELINE,
  });

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Mohammed_Zahid_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function ResumeSection() {
  return (
    <section
      id="resume"
      className="mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end no-print">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Resume
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Formatted summary of academic background, technical skills, projects, and learning objectives—ready for instant PDF export.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={downloadTextResumeFile}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#111827] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors duration-150 hover:border-[#38BDF8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileDown className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Download .TXT</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2.5 text-xs font-semibold text-[#0B0F19] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Download / Print Resume</span>
          </button>
        </div>
      </div>

      {/* Printable Interactive Resume Preview Card */}
      <article className="print-only-sheet mt-8 rounded-xl border border-slate-800 bg-[#111827] p-6 sm:p-10">
        {/* Resume Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight text-white">
              {PROFILE.name}
            </h3>
            <p className="print-accent mt-1 text-sm font-medium text-[#38BDF8]">
              {PROFILE.headline}
            </p>
          </div>
          <div className="print-muted flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-300">
            <span>{PROFILE.email}</span>
            <span aria-hidden="true">·</span>
            <span>B.Tech AIML (Section C)</span>
          </div>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Education & Skills */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white">
                Education
              </h4>
              <ul className="mt-3 space-y-3">
                {EDUCATION_TIMELINE.map((edu) => (
                  <li key={edu.id} className="border-b border-slate-800/70 pb-3 last:border-b-0 last:pb-0">
                    <p className="text-sm font-medium text-slate-100">{edu.degree}</p>
                    <p className="print-muted mt-0.5 text-xs text-slate-400">
                      {edu.status} · {edu.timeframe}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white">
                Technical Skills
              </h4>
              <div className="mt-3 space-y-3">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.id}>
                    <p className="print-accent text-xs font-semibold text-[#38BDF8]">
                      {group.title}
                    </p>
                    <p className="print-muted mt-1 text-xs leading-relaxed text-slate-300">
                      {group.items.map((item) => `${item.name} (${item.proficiency})`).join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Projects & Learning Objectives */}
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white">
                Featured Projects
              </h4>
              <div className="mt-3 space-y-4">
                {PROJECTS.map((project) => (
                  <div key={project.id} className="border-b border-slate-800/70 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-semibold text-white">{project.title}</p>
                      <span className="print-muted font-mono text-[11px] text-slate-400">
                        {project.techStack.join(' / ')}
                      </span>
                    </div>
                    <p className="print-muted mt-1.5 text-xs leading-relaxed text-slate-300">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display text-sm font-semibold tracking-wide text-white">
                Learning Objectives
              </h4>
              <ul className="mt-3 space-y-2">
                {LEARNING_GOALS.map((goal, idx) => (
                  <li key={goal} className="print-muted flex gap-2.5 text-xs leading-relaxed text-slate-300">
                    <span className="print-accent font-mono text-[#38BDF8] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
