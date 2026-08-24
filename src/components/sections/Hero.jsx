import { personalInfo } from '../../data/personal';
import TechBadge from '../ui/TechBadge';
import { FiArrowRight } from 'react-icons/fi';

/**
 * Full-viewport hero section with gradient headline, status badge,
 * tech pills, and dual CTA buttons. Radial blue glow at edges.
 */
export default function Hero() {
  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center
                 px-6 sm:px-8 pt-20 pb-16 overflow-hidden"
    >
      {/* Background radial glows */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-purple/5 rounded-full blur-3xl animate-glow-pulse" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      </div>

      {/* Status badge */}
      <div className="relative animate-fade-in" style={{ animationDelay: '0.1s' }}>
        <span className="inline-block px-4 py-1.5 text-xs font-mono font-semibold uppercase tracking-[0.2em]
                         border border-accent/30 rounded-full text-white/80 bg-accent/5">
          {personalInfo.status}
        </span>
      </div>

      {/* Headline */}
      <h1
        className="relative mt-8 sm:mt-10 text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                   font-extrabold leading-tight tracking-tight max-w-4xl animate-fade-in-up"
      >
        Building the{' '}
        <span className="gradient-text">future</span>
        <br className="hidden sm:block" />
        {' '}of digital
        <br className="hidden sm:block" />
        {' '}experiences.
      </h1>

      {/* Subtitle */}
      <p
        className="relative mt-6 sm:mt-8 text-muted text-base sm:text-lg max-w-2xl leading-relaxed
                   animate-fade-in"
        style={{ animationDelay: '0.3s' }}
      >
        I&apos;m <span className="text-white font-semibold">{personalInfo.name}</span>,{' '}
        {personalInfo.heroDescription.replace(`I'm ${personalInfo.name}, `, '')}
      </p>

      {/* Tech badges */}
      <div
        className="relative mt-8 flex flex-wrap justify-center gap-2.5 max-w-xl animate-fade-in"
        style={{ animationDelay: '0.5s' }}
      >
        {personalInfo.heroBadges.map((badge) => (
          <TechBadge key={badge} label={badge} />
        ))}
      </div>

      {/* CTA buttons */}
      <div
        className="relative mt-10 flex flex-col sm:flex-row items-center gap-4 animate-fade-in"
        style={{ animationDelay: '0.7s' }}
      >
        <button onClick={() => scrollTo('#projects')} className="btn-primary">
          View Work <FiArrowRight className="h-4 w-4" />
        </button>
        <button onClick={() => scrollTo('#contact')} className="btn-outline">
          Contact Me
        </button>
      </div>
    </section>
  );
}
