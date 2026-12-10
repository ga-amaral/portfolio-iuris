"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { nav, site, type NavItem } from "@/data/site-content";
import { pushDataLayer } from "@/lib/analytics";

function resolveNavTarget(href: string, pathname: string | null) {
  const isAnchor = href.startsWith("#");
  const isHome = pathname === "/";
  return {
    resolvedHref: isAnchor ? (isHome ? href : `/${href}`) : href,
    isActive: !isAnchor && Boolean(pathname?.startsWith(href)),
    useAnchorTag: isAnchor && isHome,
  };
}

function HeaderNavLink({
  item,
  pathname,
  className,
  activeClassName,
  inactiveClassName,
  onClick,
}: {
  item: NavItem;
  pathname: string | null;
  className: string;
  activeClassName: string;
  inactiveClassName: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
}) {
  const { resolvedHref, isActive, useAnchorTag } = resolveNavTarget(item.href, pathname);
  const linkClassName = cn(className, isActive ? activeClassName : inactiveClassName);

  if (useAnchorTag) {
    return (
      <a
        href={resolvedHref}
        className={linkClassName}
        onClick={onClick ? (e) => onClick(e, resolvedHref) : undefined}
      >
        {item.label}
      </a>
    );
  }

  return (
    <Link
      href={resolvedHref}
      aria-current={isActive ? "page" : undefined}
      className={linkClassName}
      onClick={onClick ? (e) => onClick(e, resolvedHref) : undefined}
    >
      {item.label}
    </Link>
  );
}

function HeaderContent({ pathname }: { pathname: string | null }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isHome = pathname === "/";

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const buttonRef = React.useRef<HTMLButtonElement>(null);

  const goTo = (e: React.MouseEvent<HTMLElement>, href: string) => {
    setIsOpen(false);
    if (!href.startsWith("#")) return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    history.replaceState(null, "", href);
    requestAnimationFrame(() =>
      target.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      })
    );
  };

  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled || isOpen
          ? "bg-[#040814]/85 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      )}
      role="banner"
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        aria-label="Navegação principal"
      >
        <div className="flex h-16 items-center justify-between">
          <Link
            href="/"
            aria-label="Iuris Mídia - página inicial"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3"
          >
            <span className="font-display text-xl font-bold tracking-tight text-white">
              {site.name}
            </span>
          </Link>

          <div className="hidden md:flex md:items-center md:gap-8">
            {nav.map((item) => (
              <HeaderNavLink
                key={item.href}
                item={item}
                pathname={pathname}
                className="text-sm font-medium transition-colors"
                activeClassName="relative text-white after:absolute after:-bottom-1 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-purple-400"
                inactiveClassName="text-white/75 hover:text-white"
              />
            ))}
            <Button
              size="sm"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => pushDataLayer({ event: "whatsapp_click", link_location: "header" })}
            >
              Falar no WhatsApp
            </Button>
          </div>

          <button
            ref={buttonRef}
            className="md:hidden p-2 rounded-lg text-muted-foreground hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <motion.div
          id="mobile-menu"
          className="md:hidden overflow-hidden transition-opacity duration-200"
          initial={false}
          animate={{
            opacity: isOpen ? 1 : 0,
            height: isOpen ? "auto" : 0,
          }}
          transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }}
          style={{ overflow: "hidden" }}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <div className="py-4 space-y-3 border-t border-white/5">
            {nav.map((item) => (
              <HeaderNavLink
                key={item.href}
                item={item}
                pathname={pathname}
                className="block px-2 py-2 text-base font-medium transition-colors"
                activeClassName="rounded-md border-l-2 border-purple-400 bg-purple-500/10 pl-3 text-white"
                inactiveClassName="text-muted-foreground hover:text-white"
                onClick={goTo}
              />
            ))}
            <Button
              className="w-full mt-2"
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setIsOpen(false);
                pushDataLayer({ event: "whatsapp_click", link_location: "header_mobile" });
              }}
            >
              Falar no WhatsApp
            </Button>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}

function HeaderWithPathname() {
  const pathname = usePathname();
  return <HeaderContent pathname={pathname} />;
}

export default function Header() {
  return (
    <React.Suspense fallback={<HeaderContent pathname={null} />}>
      <HeaderWithPathname />
    </React.Suspense>
  );
}