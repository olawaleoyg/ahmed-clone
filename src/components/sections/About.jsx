import { FiGithub, FiLinkedin, FiDownload, FiChevronDown } from 'react-icons/fi';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import SectionHeading from '../ui/SectionHeading';
import { personalInfo, education, languages, interests } from '../../data/personal';

/**
 * About section with two-column layout: photo + languages on the left,
 * bio with highlighted keywords, education timeline, and hobbies on the right.
 */
export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  /** Highlight specific keywords in the bio text with accent color */
  const renderBio = (text) => {
    const keywords = personalInfo.highlightedKeywords;
    // Build a regex that matches any keyword, using word boundaries where possible
    const regex = new RegExp(`(${keywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
    const parts = text.split(regex);

    return parts.map((part, i) =>
      keywords.includes(part) ? (
        <span key={i} className="text-accent font-semibold">{part}</span>
      ) : (
        <span key={i}>{part}</span>
      )
    );
  };

  return (
    <section id="about" className="relative py-24 sm:py-32 edge-glow-top">
      <div className="section-container">
        <SectionHeading title="About" accent="Me" />

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                      transition-all duration-700`}
        >
          {/* ── Left Column: Photo + Languages + Social ── */}
          <div className="lg:col-span-4 space-y-8">
            {/* Profile photo */}
            <div className="relative mx-auto lg:mx-0 w-64 h-72 sm:w-72 sm:h-80 rounded-2xl overflow-hidden
                            border border-white/[0.06] glow-border">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-surface to-accent-purple/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>

            {/* Languages card */}
            <div className="glass-card p-6">
              <h3 className="flex items-center gap-2 text-lg font-bold mb-4">
                <span>🌐</span> Languages
              </h3>
              <div className="space-y-3">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center justify-between">
                    <span className="text-white text-sm">{lang.name}</span>
                    <span className="text-xs font-mono px-2.5 py-1 rounded bg-surface-light/60
                                     text-muted border border-white/[0.06]">
                      {lang.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social + Download CV */}
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer"
                 className="p-3 rounded-xl bg-surface border border-white/[0.06] text-muted
                            hover:text-white hover:border-accent/30 transition-all">
                <FiGithub className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                 className="p-3 rounded-xl bg-accent text-white hover:bg-accent-dark transition-all">
                <FiLinkedin className="h-5 w-5" />
              </a>
              <button className="flex items-center gap-2 px-5 py-3 rounded-xl bg-accent text-white
                                 font-medium text-sm hover:bg-accent-dark transition-all">
                <FiDownload className="h-4 w-4" />
                Download CV
                <FiChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* ── Right Column: Bio + Education + Hobbies ── */}
          <div className="lg:col-span-8 space-y-10">
            {/* Bio */}
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              {renderBio(personalInfo.bio)}
            </p>

            {/* Education */}
            <div>
              <h3 className="flex items-center gap-2 text-xl font-bold mb-6">
                <span>🎓</span> Education
              </h3>
              <div className="space-y-6 pl-6 border-l border-white/[0.06]">
                {education.map((edu) => (
                  <div key={edu.degree} className="relative">
                    <div className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent
                                    ring-4 ring-primary" />
                    <span className="text-sm font-mono font-semibold text-accent tracking-wider">
                      {edu.years}
                    </span>
                    <h4 className="text-white font-bold mt-1">{edu.degree}</h4>
                    <p className="text-muted-dark text-sm mt-0.5">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interests & Hobbies */}
            <div>
              <h3 className="flex items-center gap-2 text-xl font-bold mb-4">
                <span>💜</span> Interests & Hobbies
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {interests.map((item) => (
                  <span
                    key={item.label}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/[0.06]
                               bg-surface text-white text-sm hover:border-accent/30
                               hover:bg-accent/5 transition-all duration-300"
                  >
                    <span>{item.emoji}</span> {item.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
