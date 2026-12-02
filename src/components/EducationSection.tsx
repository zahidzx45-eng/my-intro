import { EDUCATION_TIMELINE } from '../data/portfolioData';

export function EducationSection() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl border-t border-slate-800/70 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div>
        <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Education
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Academic progression toward Artificial Intelligence, Machine Learning, and software engineering.
        </p>
      </div>

      <ol className="relative mt-10 ml-3 border-l border-slate-800 pl-7 sm:ml-4 sm:pl-9">
        {EDUCATION_TIMELINE.map((item) => {
          const isPursuing = item.status === 'Currently Pursuing';
          return (
            <li key={item.id} className="relative pb-10 last:pb-0">
              {/* Timeline Anchor Marker */}
              <span
                aria-hidden="true"
                className={`absolute -left-[35px] top-6 h-3 w-3 rounded-full border-2 sm:-left-[43px] ${
                  isPursuing
                    ? 'border-[#38BDF8] bg-[#0B0F19]'
                    : 'border-slate-600 bg-[#111827]'
                }`}
              />

              <article className="rounded-xl border border-slate-800/90 bg-[#111827] p-6 transition-colors duration-150 hover:border-slate-700">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.degree}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-medium whitespace-nowrap shrink-0">
                    <span className={isPursuing ? 'text-[#38BDF8]' : 'text-slate-300'}>
                      {item.status}
                    </span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <span className="text-slate-400">{item.timeframe}</span>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.details}
                </p>
              </article>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
