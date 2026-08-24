import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/**
 * Single timeline entry for the Experience section.
 * Displays a date badge, role, company, and bullet points with left-border styling.
 *
 * @param {Object} props
 * @param {Object} props.entry - Experience data entry
 * @param {number} props.index - Entry index for staggered animation
 * @param {boolean} props.isLast - Whether this is the final entry
 */
export default function TimelineItem({ entry, index, isLast }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={`relative pl-8 sm:pl-12 pb-12
                  ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}
                  transition-all duration-700`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-accent shadow-lg shadow-accent/30" />

      {/* Timeline line (hidden on last item) */}
      {!isLast && (
        <div className="absolute left-[5px] top-5 bottom-0 w-0.5 bg-white/[0.06]" />
      )}

      {/* Date badge */}
      <span className="inline-block text-sm font-mono font-semibold text-accent tracking-wider uppercase mb-2">
        {entry.dateRange}
      </span>

      {/* Role and company */}
      <h3 className="text-xl font-bold text-white">{entry.title}</h3>
      <p className="text-muted text-sm mt-1">
        {entry.company} · <span className="text-muted-dark">{entry.location}</span>
      </p>

      {/* Bullet points */}
      <ul className="mt-4 space-y-2">
        {entry.bullets.map((bullet, i) => (
          <li key={i} className="text-muted text-sm leading-relaxed flex items-start gap-2">
            <span className="mt-1.5 h-1 w-1 rounded-full bg-muted-dark flex-shrink-0" />
            {bullet}
          </li>
        ))}
      </ul>
    </div>
  );
}
