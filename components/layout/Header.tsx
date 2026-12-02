"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, type Ref } from "react";
import { HomeHeader } from "@/components/home/HomeHeader";
import { Logo } from "@/components/Logo";
import { useStore } from "@/components/providers/store";
import { MenuIcon } from "@/components/ui/icons";
import { mainNav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  if (pathname === "/") return <HomeHeader />;
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg">
      <HeaderRow>
        <Link href="/" aria-label={`${site.name}, home`} className="block w-(--header-logo-w)">
          <Logo className="block w-full" />
        </Link>
      </HeaderRow>
    </header>
  );
}

/** Nav row shared by both headers. `children` fills the top-left logo slot. */
export function HeaderRow({ children, slotRef }: { children?: ReactNode; slotRef?: Ref<HTMLDivElement> }) {
  const { cart, openPanel } = useStore();
  const pathname = usePathname();
  const count = cart?.quantity ?? 0;
  return (
    <div className="px-gutter flex h-(--header-h) items-center justify-between">
      <div ref={slotRef} className="w-(--header-logo-w)" style={{ aspectRatio: "1 / var(--logo-ratio)" }}>{children}</div>
      <nav aria-label="Main" className="flex items-center gap-6 md:gap-8">
        {mainNav.map((l) => (
          <Link key={l.href} href={l.href} aria-current={pathname === l.href ? "page" : undefined}
            className="label draw -my-2 hidden py-2 aria-[current]:bg-size-[100%_1px] md:block">
            {l.label}
          </Link>
        ))}
        <button type="button" className="label draw -my-2 py-2" onClick={() => openPanel("cart")} aria-haspopup="dialog">
          Cart ({count})
        </button>
        <button type="button" className="-m-3 p-3 md:hidden" onClick={() => openPanel("menu")} aria-label="Open menu" aria-haspopup="dialog">
          <MenuIcon />
        </button>
      </nav>
    </div>
  );
}
