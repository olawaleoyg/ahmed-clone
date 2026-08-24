/**
 * Filter tab button for project category filtering.
 * Active state shows blue background, inactive shows ghost style.
 *
 * @param {Object} props
 * @param {string} props.label - Tab label text
 * @param {boolean} props.isActive - Whether this tab is selected
 * @param {() => void} props.onClick - Click handler
 */
export default function FilterTab({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300
                  ${
                    isActive
                      ? 'bg-accent text-white shadow-lg shadow-accent/25'
                      : 'bg-surface-light/50 text-muted hover:text-white hover:bg-surface-light border border-white/[0.06]'
                  }`}
    >
      {label}
    </button>
  );
}
