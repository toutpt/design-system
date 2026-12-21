/** Shared spinner glyph for loading states (Button, IconButton). */
export function SpinnerIcon() {
  return (
    <svg viewBox="0 0 20 20" focusable="false">
      <circle
        cx="10"
        cy="10"
        r="8"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="75 25"
      />
    </svg>
  );
}
