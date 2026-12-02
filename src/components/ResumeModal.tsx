import { useEffect } from 'react';
import { FileDown, Printer, X } from 'lucide-react';
import {
  EDUCATION_TIMELINE,
  LEARNING_GOALS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolioData';
import { downloadTextResumeFile } from './ResumeSection';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    onClose();
    setTimeout(() => {
      window.print();
    }, 60);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs no-print"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-700 bg-[#111827] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              {PROFILE.name} — Resume Preview
            </h2>
            <p className="mt-1 text-xs text-[#38BDF8]">{PROFILE.headline}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume preview"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-400 transition-colors hover:border-slate-600 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div>
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-400">
              Profile &amp; Contact
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              {PROFILE.bio}
            </p>
            <p className="mt-2 font-mono text-xs text-[#38BDF8]">{PROFILE.email}</p>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-400">
              Education
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
              {EDUCATION_TIMELINE.map((edu) => (
                <li key={edu.id}>
                  <span className="font-medium text-white">{edu.degree}</span>{' '}
                  <span className="text-slate-400">· {edu.status}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-400">
              Technical Skills
            </h3>
            <div className="mt-2 space-y-1.5 text-xs text-slate-300">
              {SKILL_GROUPS.map((group) => (
                <p key={group.id}>
                  <span className="font-semibold text-white">{group.title}:</span>{' '}
                  {group.items.map((item) => `${item.name} (${item.proficiency})`).join(', ')}
                </p>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <h3 className="font-display text-xs font-semibold tracking-wide text-slate-400">
              Projects &amp; Objectives
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-300">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <span className="font-semibold text-white">{project.title}:</span>{' '}
                  {project.description}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-400">
              Current focus: {LEARNING_GOALS.join(' ')}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-800 pt-5">
          <button
            type="button"
            onClick={downloadTextResumeFile}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-[#38BDF8] hover:text-white cursor-pointer"
          >
            <FileDown className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
            <span>Download .TXT</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-2 text-xs font-semibold text-[#0B0F19] transition-colors hover:bg-[#7DD3FC] cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
