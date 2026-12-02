type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1, "aria-hidden": true, focusable: false } as const;

export const MenuIcon = ({ className = "w-(--icon)" }: P) => (
  <svg viewBox="0 0 24 12" className={className} {...base}><path d="M0 1.5h24M0 10.5h24" /></svg>
);
export const CloseIcon = ({ className = "w-(--icon)" }: P) => (
  <svg viewBox="0 0 20 20" className={className} {...base}><path d="m2 2 16 16M18 2 2 18" /></svg>
);
export const ArrowIcon = ({ className = "w-(--icon)" }: P) => (
  <svg viewBox="0 0 22 10" className={className} {...base}><path d="M0 5h21M17 1l4 4-4 4" /></svg>
);
