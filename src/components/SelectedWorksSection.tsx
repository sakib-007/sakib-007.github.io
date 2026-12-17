import React from 'react';
import { PERSONAL_INFO, SELECTED_WORKS_DATA } from '../data/cvData';
import { ArrowUpRight } from './Icons';

export const SelectedWorksSection: React.FC = () => {
  return (
    <section
      id="works"
      aria-labelledby="works-title"
      className="section-enter w-full h-full flex flex-col justify-center py-1 sm:py-2 lg:py-0 max-w-2xl xl:max-w-3xl"
    >
      <h2 id="works-title" className="section-title">
        Essays on machine learning, and tools I’ve open-sourced
      </h2>

      <ul className="mt-6 border-b border-neutral-200">
        {SELECTED_WORKS_DATA.map((item) => (
          <li key={item.id} className="border-t border-neutral-200">
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid sm:grid-cols-[7rem_1fr_auto] gap-x-4 py-4"
            >
              <span className="text-[14px] leading-6 text-neutral-600">
                <span className="font-semibold text-neutral-800 sm:block">{item.platform}</span>{' '}
                {item.yearOrType}
              </span>
              <span>
                <span className="block font-title text-[17px] font-bold text-ink group-hover:text-accent transition-colors leading-6">
                  {item.title}
                </span>
                <span className="block text-[15px] text-neutral-700 leading-6">{item.description}</span>
              </span>
              <span className="hidden sm:block text-neutral-500 group-hover:text-accent transition-colors">
                <ArrowUpRight />
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-[15px] text-neutral-600">
        More on{' '}
        <a href={PERSONAL_INFO.medium} target="_blank" rel="noopener noreferrer me" className="editorial-link font-semibold text-neutral-900">
          Medium
        </a>{' '}
        and{' '}
        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer me" className="editorial-link font-semibold text-neutral-900">
          GitHub
        </a>
        .
      </p>
    </section>
  );
};
