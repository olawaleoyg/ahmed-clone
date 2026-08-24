/**
 * Reusable section heading with accent-colored keyword and blue underline bar.
 * Matches ahmedkerkeni.com's "About Me", "Selected Projects" heading style.
 *
 * @param {Object} props
 * @param {string} props.title - The plain text portion
 * @param {string} [props.accent] - The accent-colored word
 * @param {'left'|'center'} [props.align] - Text alignment
 */
export default function SectionHeading({ title, accent, align = 'left' }) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const barAlign = align === 'center' ? 'mx-auto' : '';

  return (
    <div className={`mb-12 ${alignClass}`}>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
        {title}{' '}
        {accent && <span className="text-accent">{accent}</span>}
      </h2>
      <div
        className={`mt-4 h-1 w-12 rounded-full bg-accent ${barAlign}`}
        aria-hidden="true"
      />
    </div>
  );
}
