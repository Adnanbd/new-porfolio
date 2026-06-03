export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only fixed left-3 top-3 z-[200] rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-lg focus:not-sr-only focus:outline-none focus:ring-2 focus:ring-accent-glow focus:ring-offset-2 focus:ring-offset-bg"
    >
      Skip to content
    </a>
  );
}
