import React from 'react';
import { PERSONAL_INFO } from '../data/cvData';
import type { SectionId } from '../types';
import { ArrowUpRight } from './Icons';

interface HeaderProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
}

const NAV_ITEMS: { id: SectionId; label: string }[] = [
  { id: 'journey', label: 'Journey' },
  { id: 'about', label: 'About' },
  { id: 'works', label: 'Writing & Work' },
];

const SOCIAL_LINKS = [
  { label: 'LinkedIn', href: PERSONAL_INFO.linkedin },
  { label: 'GitHub', href: PERSONAL_INFO.github },
];

export const Header: React.FC<HeaderProps> = ({ activeSection, onSelectSection }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    onSelectSection(id);
  };

  return (
    <header className="w-full pt-6 px-5 sm:px-10 lg:px-12 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 lg:gap-6 shrink-0 z-20">
      {/* Name + positioning */}
      <div className="flex flex-col min-w-0">
        <h1 className="font-display font-bold uppercase text-[3.1rem] sm:text-[4.5rem] md:text-[5rem] lg:text-[6rem] xl:text-[7.2rem] tracking-[-0.035em] leading-[0.9] text-ink">
          <a href="#journey" onClick={(e) => handleNav(e, 'journey')}>
            {PERSONAL_INFO.name}
          </a>
        </h1>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-0.5 text-[15px] sm:text-[16px]">
          <span className="font-semibold text-accent">
            {PERSONAL_INFO.role}, {PERSONAL_INFO.employer}
          </span>
          <span className="text-neutral-600">
            {PERSONAL_INFO.location} ({PERSONAL_INFO.timezone})
          </span>
        </p>
      </div>

      <div className="flex flex-wrap lg:flex-col lg:items-end gap-x-8 lg:pt-1 shrink-0 text-[15px]">
        <nav aria-label="Sections" className="flex gap-5 sm:gap-6">
          {NAV_ITEMS.map(({ id, label }) => {
            const active = activeSection === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleNav(e, id)}
                className={`py-2.5 font-semibold whitespace-nowrap transition-colors underline-offset-[6px] decoration-2 ${
                  active
                    ? 'text-accent underline decoration-accent'
                    : 'text-neutral-800 hover:text-accent hover:underline decoration-neutral-300'
                }`}
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex gap-5 sm:gap-6">
          {SOCIAL_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer me"
              className="py-2.5 lg:py-1 inline-flex items-center gap-1 text-neutral-600 hover:text-accent transition-colors"
            >
              {label}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </header>
  );
};
