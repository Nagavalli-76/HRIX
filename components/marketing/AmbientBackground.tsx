/**
 * Clean sitewide background surface. No radial glows or multi-colour gradients.
 */
export function AmbientBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-50 bg-canvas"
    />
  );
}
