import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';

import bddImage1 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.00/WhatsApp Image 2026-12-04 at 13.14.01.jpeg';
import bddImage2 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.00/WhatsApp Image 2026-12-04 at 13.14.02.jpeg';
import bddImage3 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.00/WhatsApp Image 2026-12-04 at 13.14.02 (1).jpeg';
import bddImage4 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.08/WhatsApp Image 2026-12-04 at 13.14.03.jpeg';
import bddImage5 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.08/WhatsApp Image 2026-12-04 at 13.14.03 (1).jpeg';
import bddImage6 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.08/WhatsApp Image 2026-12-04 at 13.14.03 (2).jpeg';
import bddImage7 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.08/WhatsApp Image 2026-12-04 at 13.14.04.jpeg';
import bddImage8 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.08/WhatsApp Image 2026-12-04 at 13.14.04 (1).jpeg';
import bddImage9 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.12/WhatsApp Image 2026-12-04 at 13.13.38.jpeg';
import bddImage10 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.12/WhatsApp Image 2026-12-04 at 13.13.39.jpeg';
import bddImage11 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.12/WhatsApp Image 2026-12-04 at 13.13.40.jpeg';
import bddImage12 from '../src/assets/images/WhatsApp Unknown 2026-12-04 at 13.17.12/WhatsApp Image 2026-12-04 at 13.13.41.jpeg';
import bddImage13 from '../src/assets/images/WhatsApp Image 2026-12-04 at 13.14.00.jpeg';

const BLOOD_FLOW_IMAGES = [
  bddImage1,
  bddImage2,
  bddImage3,
  bddImage4,
  bddImage5,
  bddImage6,
  bddImage7,
  bddImage8,
  bddImage9,
  bddImage10,
  bddImage11,
  bddImage12,
  bddImage13,
];

interface ProjectImageCarouselProps {
  project: Project;
}

const ProjectImageCarousel: React.FC<ProjectImageCarouselProps> = ({ project }) => {
  const images = project.id === 'blood-flow-detector' ? BLOOD_FLOW_IMAGES : [project.image];
  const [activeIndex, setActiveIndex] = useState(0);
  const hasMultipleImages = images.length > 1;

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % images.length);
  };

  return (
    <div className="relative h-full w-full">
      <img
        src={images[activeIndex]}
        alt={`${project.title}${hasMultipleImages ? ` — project photo ${activeIndex + 1} of ${images.length}` : ''}`}
        className="h-full w-full object-cover object-center"
      />

      {hasMultipleImages && (
        <>
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Show previous Blood Flow Detector photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-obsidian-950/80 p-2 text-white shadow-lg transition hover:bg-emerald-500/80 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Show next Blood Flow Detector photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-white/20 bg-obsidian-950/80 p-2 text-white shadow-lg transition hover:bg-emerald-500/80 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-obsidian-950/75 px-2.5 py-1.5" aria-label={`Photo ${activeIndex + 1} of ${images.length}`}>
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show project photo ${index + 1}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                className={`h-1.5 rounded-full transition-all ${index === activeIndex ? 'w-4 bg-emerald-400' : 'w-1.5 bg-white/55 hover:bg-white'}`}
              />
            ))}
          </div>
          <span className="absolute right-3 top-3 rounded bg-obsidian-950/75 px-2 py-1 text-[10px] font-mono text-white/90" aria-live="polite">
            {activeIndex + 1} / {images.length}
          </span>
        </>
      )}
    </div>
  );
};

export default ProjectImageCarousel;
