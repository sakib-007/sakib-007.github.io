import React from 'react';

const Icon: React.FC<{ d: string; className?: string }> = ({ d, className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={`shrink-0 ${className}`}
  >
    <path d={d} />
  </svg>
);

export const ArrowUpRight = () => <Icon d="M4.5 11.5l7-7M6 4.5h5.5V10" className="inline-block w-3.5 h-3.5" />;
export const CloseIcon = () => <Icon d="M3 3l10 10M13 3L3 13" className="w-5 h-5" />;
