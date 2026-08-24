/**
 * Rounded pill badge for displaying technology names.
 * Matches the blue-bordered tech tags used throughout ahmedkerkeni.com.
 *
 * @param {Object} props
 * @param {string} props.label - Technology name to display
 * @param {'sm'|'md'} [props.size] - Badge size variant
 */
export default function TechBadge({ label, size = 'md' }) {
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-xs',
    md: 'px-3.5 py-1.5 text-sm',
  };

  return (
    <span
      className={`inline-block rounded-full border border-accent/40 bg-accent/10 
                  text-accent font-medium font-mono uppercase tracking-wider
                  ${sizeClasses[size]}`}
    >
      {label}
    </span>
  );
}
