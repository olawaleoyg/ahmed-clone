import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/**
 * Project card with gradient background, category badge, title, description, and tech tags.
 * Features hover lift and glow effects matching ahmedkerkeni.com's project grid.
 *
 * @param {Object} props
 * @param {Object} props.project - Project data object
 * @param {number} props.index - Card index for staggered animations
 */
export default function ProjectCard({ project, index }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <div
      ref={ref}
      className={`group relative overflow-hidden rounded-2xl bg-surface border border-white/[0.06]
                  transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl
                  hover:shadow-accent/10 hover:border-accent/20
                  ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Screenshot placeholder with gradient */}
      <div className={`relative h-48 sm:h-52 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        {/* Decorative grid pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-4 grid-rows-3 h-full gap-1 p-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="rounded bg-white/10 animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        </div>

        {/* Category badge overlay */}
        <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-mono font-semibold
                         uppercase tracking-wider rounded bg-surface/80 backdrop-blur-sm
                         border border-white/10 text-white">
          {project.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-muted text-sm leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono uppercase tracking-wider
                         rounded border border-white/10 text-muted-dark bg-surface-light/50"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 3 && (
            <span className="px-2.5 py-1 text-xs font-mono text-muted-dark">
              +{project.techStack.length - 3}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
