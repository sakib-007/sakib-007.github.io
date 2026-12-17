import React from 'react';
import { FeaturedBadge } from './FeaturedBadge';
import portraitJpg from '../assets/images/sakib-hossain-portrait.jpg';
import portraitWebp from '../assets/images/sakib-hossain-portrait.webp';

export const PORTRAIT_SRC = { jpg: portraitJpg, webp: portraitWebp, width: 840, height: 1024 };
export const PORTRAIT_ALT =
  'Black-and-white portrait of Sakib Hossain, AI product lead and data analytics manager in Dhaka';

interface PortraitViewProps {
  onOpenLightbox?: () => void;
  onOpenWork?: () => void;
}

export const PortraitView: React.FC<PortraitViewProps> = ({ onOpenLightbox, onOpenWork }) => {
  return (
    <figure className="relative m-0 w-full h-full flex items-end [@media(max-height:820px)]:lg:items-start [@media(max-height:820px)]:lg:pt-10 justify-end">
      <div className="relative">
        <div className="absolute -top-9 -left-4 sm:-top-11 sm:-left-11 z-30">
          <FeaturedBadge onClick={onOpenWork} />
        </div>

        <button
          type="button"
          onClick={onOpenLightbox}
          aria-haspopup="dialog"
          aria-label="Enlarge portrait"
          className="block cursor-zoom-in"
        >
          <picture>
            <source srcSet={PORTRAIT_SRC.webp} type="image/webp" />
            <img
              src={PORTRAIT_SRC.jpg}
              alt={PORTRAIT_ALT}
              width={PORTRAIT_SRC.width}
              height={PORTRAIT_SRC.height}
              fetchPriority="high"
              decoding="async"
              className="block w-auto h-auto sm:max-h-[72vh] max-w-full sm:max-w-[420px] lg:max-w-[34vw] bg-neutral-100"
            />
          </picture>
        </button>
      </div>
    </figure>
  );
};
