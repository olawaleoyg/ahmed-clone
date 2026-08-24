import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeading from '../ui/SectionHeading';
import { skillCategories } from '../../data/skills';

/**
 * Skills section with 4-column grid of categorized technology lists.
 * Each category has a monospace uppercase header in its accent color.
 */
export default function Skills() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="skills" className="relative py-24 sm:py-32 edge-glow-top">
      <div className="section-container">
        <SectionHeading title="Technical" accent="Skills" />

        <div
          ref={ref}
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                      transition-all duration-700`}
        >
          {skillCategories.map((category, i) => (
            <div
              key={category.name}
              className="space-y-4"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Category header */}
              <h3
                className={`font-mono text-sm font-bold uppercase tracking-[0.15em]
                           ${category.color} pb-3 border-b border-white/[0.06]`}
              >
                {category.name}
              </h3>

              {/* Skill items */}
              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="text-muted text-sm leading-relaxed hover:text-white
                               transition-colors duration-200 cursor-default"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
