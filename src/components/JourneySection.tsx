import React from 'react';
import { JOURNEY_CHAPTERS, PERSONAL_INFO } from '../data/cvData';

/** Renders "**phrase**" as emphasis. */
const renderRich = (text: string) =>
  text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="prose-mark">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-title"
      className="section-enter w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0 max-w-2xl xl:max-w-3xl"
    >
      <h2 id="journey-title" className="section-title">
        {PERSONAL_INFO.tagline}
      </h2>

      <ol className="mt-6">
        {JOURNEY_CHAPTERS.map((chapter) => (
          <li key={chapter.id} className="group grid grid-cols-[2.5rem_1fr] sm:grid-cols-[3.5rem_1fr] gap-x-3">
            <span className="text-[14px] leading-6 font-medium text-neutral-600 tabular-nums group-last:font-bold group-last:text-accent">
              {chapter.year}
            </span>
            <div className="relative border-l border-neutral-300 group-last:border-transparent pl-5 pb-4 group-last:pb-0">
              <span
                className="absolute -left-[4.5px] top-2 w-2 h-2 rounded-full bg-neutral-400 group-last:bg-accent-mark"
                aria-hidden="true"
              />
              <h3 className="font-title text-[17px] font-bold text-ink leading-6">
                {chapter.heading}
              </h3>
              <p className="text-[15px] text-neutral-700 leading-6">
                {renderRich(chapter.content)}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-[15px] text-neutral-800">
        Building AI for health, data products, or analytics at scale?{' '}
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent hover:text-accent-strong transition-colors"
          >
            Let’s talk on LinkedIn
          </a>
      </p>
    </section>
  );
};
