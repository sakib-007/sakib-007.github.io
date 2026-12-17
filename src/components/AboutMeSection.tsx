import React from 'react';
import { ABOUT_ME_DATA, PERSONAL_INFO } from '../data/cvData';
import { ArrowUpRight } from './Icons';

export const AboutMeSection: React.FC = () => {
  const { openSource } = ABOUT_ME_DATA;
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-enter w-full h-full flex flex-col justify-center py-2 sm:py-3 lg:py-1 max-w-2xl xl:max-w-3xl"
    >
      <h2
        id="about-title"
        className="section-title"
      >
        {ABOUT_ME_DATA.subtitle}
      </h2>

      <div className="space-y-4 mt-5 mb-6">
        <p className="text-[16px] text-neutral-800 leading-relaxed">{ABOUT_ME_DATA.careerParagraph}</p>
        <p className="text-[16px] text-neutral-800 leading-relaxed">{ABOUT_ME_DATA.educationParagraph}</p>
      </div>

      <ul className="flex flex-wrap gap-x-5 gap-y-1 mb-8" aria-label="Areas of focus">
        {ABOUT_ME_DATA.focus.map((f) => (
          <li key={f} className="text-[15px] font-medium text-neutral-600 flex items-center gap-2">
            <span className="w-1 h-1 rounded-full bg-accent-mark" aria-hidden="true" />
            {f}
          </li>
        ))}
      </ul>

      <article className="py-5 border-y border-neutral-200">
        <h3 className="font-title text-lg sm:text-xl font-bold text-ink">
          <a
            href={openSource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link"
          >
            {openSource.name} <ArrowUpRight />
            <span className="sr-only"> (GitHub, opens in a new tab)</span>
          </a>
        </h3>
        <p className="text-[15px] text-neutral-700 leading-relaxed mt-1">{openSource.description}</p>
      </article>

      <p className="mt-6 text-[15px] text-neutral-800">
        Open to conversations about AI product, health-tech and data strategy.{' '}
        <a
          href={PERSONAL_INFO.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent underline underline-offset-4 decoration-accent/40 hover:decoration-accent hover:text-accent-strong transition-colors"
        >
          Message me on LinkedIn
        </a>
      </p>
    </section>
  );
};
