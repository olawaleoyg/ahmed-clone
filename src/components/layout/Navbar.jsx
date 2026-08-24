import { useState, useEffect } from 'react';
import { FiGithub, FiLinkedin, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';
import { HiOutlineCode } from 'react-icons/hi';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Fixed navbar with glassmorphism effect, logo, section links, social icons,
 * and mobile hamburger drawer. Tracks active section via scroll spy.
 */
export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  // Detect scroll position for background blur
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy for active section highlighting
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' }
    );

    navLinks.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
                  ${isScrolled
                    ? 'bg-primary/80 backdrop-blur-xl border-b border-white/[0.06] shadow-lg shadow-black/20'
                    : 'bg-transparent'
                  }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center gap-2 group"
          >
            <HiOutlineCode className="h-6 w-6 text-accent group-hover:text-white transition-colors" />
            <span className="font-mono font-bold text-lg text-white">
              Ahmed Kerkeni<span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                className={`text-sm font-medium transition-colors duration-200
                           ${activeSection === href ? 'text-white' : 'text-muted hover:text-white'}`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Social icons + Theme toggle (desktop) */}
          <div className="hidden md:flex items-center gap-1">
            <span className="w-px h-5 bg-white/10 mx-3" aria-hidden="true" />
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FiGithub className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-muted hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="h-5 w-5" />
            </a>
            <button
              className="p-2 text-muted hover:text-white transition-colors ml-1"
              aria-label="Toggle theme"
            >
              <FiSun className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-muted hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300
                    ${mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="bg-primary/95 backdrop-blur-xl border-t border-white/[0.06] px-6 py-4 space-y-1">
          {navLinks.map(({ label, href }) => (
            <button
              key={href}
              onClick={() => handleNavClick(href)}
              className={`block w-full text-left px-4 py-3 rounded-lg text-sm font-medium
                         transition-colors
                         ${activeSection === href
                           ? 'text-white bg-accent/10'
                           : 'text-muted hover:text-white hover:bg-white/5'
                         }`}
            >
              {label}
            </button>
          ))}
          <div className="flex items-center gap-4 pt-4 px-4 border-t border-white/[0.06] mt-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">
              <FiGithub className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-muted hover:text-white">
              <FiLinkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
