import { useState } from 'react';
import { ExternalLink, GitBranch, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { isPlaceholderLink } from '../utils/portfolioValidation';
import { SafeImage } from './SafeImage';

export function ProjectsSection() {
  const [selectedNotice, setSelectedNotice] = useState<{
    project: ProjectItem;
    actionType: 'GitHub Repo' | 'Live Demo';
  } | null>(null);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    project: ProjectItem,
    url: string,
    actionType: 'GitHub Repo' | 'Live Demo'
  ) => {
    if (isPlaceholderLink(url)) {
      event.preventDefault();
      setSelectedNotice({ project, actionType });
    }
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Featured Projects
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Database-driven web applications built to solve real scheduling and academic administration workflows.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="flex flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#111827] transition-colors duration-200 hover:border-[#38BDF8]/50"
          >
            <div className="aspect-video w-full overflow-hidden border-b border-slate-800/80 bg-[#0B0F19]">
              <SafeImage
                src={project.imagePath}
                alt={project.imageAlt}
                fallbackTitle={project.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                {/* Unboxed Tech Stack Metadata */}
                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-400">
                  {project.techStack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2">
                      {idx > 0 && (
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                      )}
                      <span className="text-[#38BDF8]">{tech}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
                <a
                  href={project.githubUrl}
                  onClick={(e) => handleLinkClick(e, project, project.githubUrl, 'GitHub Repo')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors duration-150 hover:border-[#38BDF8] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0"
                >
                  <GitBranch className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  <span>GitHub Repo</span>
                </a>

                <a
                  href={project.demoUrl}
                  onClick={(e) => handleLinkClick(e, project, project.demoUrl, 'Live Demo')}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0F19] transition-colors duration-150 hover:bg-[#7DD3FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Placeholder Link Details Dialog */}
      {selectedNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-link-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs no-print"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-slate-700 bg-[#111827] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#38BDF8]">
                  {selectedNotice.actionType}
                </p>
                <h3
                  id="project-link-dialog-title"
                  className="mt-1 font-display text-lg font-semibold text-white"
                >
                  {selectedNotice.project.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                aria-label="Close project link notice"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {selectedNotice.project.architectureNote}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              This {selectedNotice.actionType.toLowerCase()} link currently uses a placeholder URL (<code className="font-mono text-[#38BDF8]">#</code>). Update <code className="font-mono text-slate-200">src/data/portfolioData.ts</code> before deploying to Vercel to point directly to your live URL.
            </p>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="min-h-[40px] rounded-lg bg-[#38BDF8] px-4 py-2 text-xs font-semibold text-[#0B0F19] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
