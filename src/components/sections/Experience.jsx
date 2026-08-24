import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeading from '../ui/SectionHeading';
import TimelineItem from '../ui/TimelineItem';
import { experienceEntries } from '../../data/experience';

/**
 * Experience section with vertical timeline layout.
 * Includes section heading with subtitle and staggered timeline entries.
 */
export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="relative py-24 sm:py-32 edge-glow-top">
      <div className="section-container">
        <div
          ref={ref}
          className={`flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-16
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                      transition-all duration-700`}
        >
          <SectionHeading title="Experience" />
          <p className="text-muted text-base sm:text-lg max-w-md lg:text-right leading-relaxed">
            A timeline of my professional journey and key contributions to the tech industry.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl">
          {experienceEntries.map((entry, i) => (
            <TimelineItem
              key={entry.id}
              entry={entry}
              index={i}
              isLast={i === experienceEntries.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
