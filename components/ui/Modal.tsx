"use client";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

// tabindex="-1" elements are focusable by script only, so they are excluded.
const FOCUSABLE =
  'a[href]:not([tabindex="-1"]),button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])';

type Props = {
  open: boolean;
  onClose: () => void;
  label: string;
  /** right = side panel with dimmed overlay; full = whole screen */
  variant: "right" | "full";
  className?: string;
  children: ReactNode;
};

const noop = () => () => {};
let locks = 0;

// Safari focuses an ancestor instead of the clicked button, so remember the button itself to restore focus on close.
let lastPressed: HTMLElement | null = null;
if (typeof document !== "undefined")
  document.addEventListener("click", (e) => {
    lastPressed = e.target instanceof Element ? e.target.closest<HTMLElement>("button, a") : null;
  }, true);

/** Shared dialog behavior: focus trap, Esc, scroll lock, focus restore. */
export function Modal(props: Props) {
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;
  return createPortal(<AnimatePresence>{props.open && <Panel {...props} />}</AnimatePresence>, document.body);
}

function Panel({ onClose, label, variant, className = "", children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });

  useEffect(() => {
    const panel = ref.current!;
    const active = document.activeElement as HTMLElement | null;
    const opener = active && !active.contains(lastPressed) ? active : lastPressed ?? active;
    panel.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); close.current(); return; }
      if (e.key !== "Tab") return;
      // Move focus ourselves on every Tab: Safari skips buttons and links by default, so relying on
      // native tabbing and only wrapping at the ends would let focus leave the dialog.
      e.preventDefault();
      const items = [...panel.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const at = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (at <= 0 ? items.length - 1 : at - 1) : (at + 1) % items.length;
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);

    const root = document.documentElement;
    if (locks++ === 0) {
      document.body.style.paddingRight = `${window.innerWidth - root.clientWidth}px`;
      root.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      if (--locks === 0) { root.style.overflow = ""; document.body.style.paddingRight = ""; }
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const side = variant === "right";
  return (
    <div className="fixed inset-0 z-[100]">
      {side && (
        <m.div
          className="absolute inset-0 bg-scrim" onClick={onClose} aria-hidden="true"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
        />
      )}
      <m.div
        ref={ref} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}
        className={`absolute inset-y-0 overscroll-contain bg-bg text-ink outline-none ${side ? "right-0" : "inset-x-0"} ${className}`}
        initial={side ? { x: "100%" } : { opacity: 0 }}
        animate={side ? { x: 0 } : { opacity: 1 }}
        exit={side ? { x: "100%" } : { opacity: 0 }}
        transition={{ duration: side ? 0.6 : 0.45 }}
      >
        {children}
      </m.div>
    </div>
  );
}
