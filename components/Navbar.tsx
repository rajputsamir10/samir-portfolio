"use client";

import { useEffect, useMemo, useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

import { navLinks } from "@/lib/siteData";
import { cn, scrollToId } from "@/lib/utils";

/**
 * Sticky navigation with active section indicator and mobile drawer.
 */
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");

  const allSections = useMemo(
    () => ["hero", ...navLinks.map((link) => link.id)],
    [],
  );

  useEffect(() => {
    const onScroll = (): void => {
      let current = "hero";

      allSections.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) {
          return;
        }

        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = id;
        }
      });

      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [allSections]);

  const onLinkClick = (id: string): void => {
    setIsOpen(false);
    scrollToId(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-brand-brown/20 bg-brand-black/75 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onLinkClick("hero")}
          className="inline-flex items-center gap-2 text-left"
          aria-label="Go to top"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full border border-brand-green/60 bg-brand-brown/40 font-heading text-lg font-semibold text-white">
            SS
          </span>
          <span>
            <span className="block font-heading text-sm uppercase tracking-[0.2em] text-brand-sand">
              Samir Singh
            </span>
            <span className="block text-xs text-brand-muted">Discipline Meets Innovation</span>
          </span>
        </button>

        <nav className="hidden items-center gap-2 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onLinkClick(link.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition",
                  isActive
                    ? "bg-brand-green text-white"
                    : "text-brand-sand hover:bg-brand-green/20 hover:text-white",
                )}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onLinkClick("contact")}
          className="hidden h-11 items-center gap-2 rounded-full border border-brand-brown bg-brand-brown/20 px-4 text-sm font-medium text-brand-sand transition hover:bg-brand-brown/35 lg:inline-flex"
        >
          Let us talk <FiArrowRight />
        </button>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-brand-brown/70 text-brand-sand lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {isOpen ? (
        <nav className="border-t border-brand-brown/25 bg-brand-black px-4 py-4 lg:hidden">
          <div className="mx-auto grid max-w-6xl gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onLinkClick(link.id)}
                className={cn(
                  "h-11 rounded-xl px-4 text-left text-sm",
                  activeId === link.id
                    ? "bg-brand-green text-white"
                    : "text-brand-sand hover:bg-brand-green/15",
                )}
              >
                {link.label}
              </button>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
