import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiOutlineCode } from 'react-icons/hi';

/**
 * Minimal footer with monospace logo, copyright, and social icons.
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.06] bg-primary">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo + copyright */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2">
              <HiOutlineCode className="h-5 w-5 text-accent" />
              <span className="font-mono font-bold text-white">
                Ahmed Kerkeni<span className="text-accent">.</span>
              </span>
            </div>
            <p className="text-muted-dark text-sm">
              © {currentYear} Ahmed Kerkeni. All rights reserved.
            </p>
          </div>

          {/* Social icons */}
          <div className="flex items-center gap-3">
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
          </div>
        </div>
      </div>
    </footer>
  );
}
