import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

/** Error type for contact form validation */
class ContactFormError extends Error {
  /**
   * @param {string} field - The field that failed validation
   * @param {string} message - Human-readable error message
   */
  constructor(field, message) {
    super(message);
    this.name = 'ContactFormError';
    this.field = field;
  }
}

/**
 * Validates contact form fields and returns a typed error or null.
 * @param {{ name: string, email: string, message: string }} formData
 * @returns {ContactFormError | null}
 */
function validateContactForm({ name, email, message }) {
  if (!name.trim()) {
    return new ContactFormError('name', 'Name is required');
  }
  if (!email.trim()) {
    return new ContactFormError('email', 'Email is required');
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new ContactFormError('email', 'Please enter a valid email address');
  }
  if (!message.trim()) {
    return new ContactFormError('message', 'Message is required');
  }
  return null;
}

/**
 * Contact section with "Let's Collaborate" heading and glassmorphic contact form.
 * Features bottom-line input styling and typed validation errors.
 */
export default function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFieldErrors({});

    const validationError = validateContactForm(formData);
    if (validationError) {
      setFieldErrors({ [validationError.field]: validationError.message });
      return;
    }

    // In production, this would POST to an API
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const inputBaseClass = `w-full bg-transparent border-b border-white/10 py-3 text-white
                          placeholder:text-muted-dark focus:border-accent focus:outline-none
                          transition-colors duration-300`;

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-container">
        <div
          ref={ref}
          className={`max-w-2xl mx-auto text-center
                      ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                      transition-all duration-700`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">Let&apos;s Collaborate</h2>
          <p className="mt-4 text-muted text-base sm:text-lg">
            Have a project in mind or want to discuss modern backend architecture? Drop me a line.
          </p>

          {/* Form card */}
          <div className="mt-10 glass-card p-8 sm:p-10 text-left glow-border-hover">
            {submitted ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-4">✅</div>
                <p className="text-white text-lg font-semibold">Message sent!</p>
                <p className="text-muted text-sm mt-1">I&apos;ll get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      className={`${inputBaseClass} ${fieldErrors.name ? 'border-red-400' : ''}`}
                    />
                    {fieldErrors.name && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={`${inputBaseClass} ${fieldErrors.email ? 'border-red-400' : ''}`}
                    />
                    {fieldErrors.email && (
                      <p className="text-red-400 text-xs mt-1">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-muted mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputBaseClass} resize-none ${fieldErrors.message ? 'border-red-400' : ''}`}
                  />
                  {fieldErrors.message && (
                    <p className="text-red-400 text-xs mt-1">{fieldErrors.message}</p>
                  )}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary"
                >
                  Send Message <FiSend className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
