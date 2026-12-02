"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/portfolio";
import { CloseIcon, GitHubIcon, LinkedInIcon, MenuIcon } from "./Icons";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
] as const;

const SECTION_IDS = ["about", "services", "skills", "projects", "contact"] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("/");

  const isProjectsRoute = pathname.startsWith("/projects");

  useEffect(() => {
    const updateNavState = () => {
      setScrolled(window.scrollY > 24);

      if (isProjectsRoute) {
        setActiveHref("/projects");
        return;
      }

      if (pathname !== "/") {
        setActiveHref("");
        return;
      }

      // If scrolled to the very bottom, highlight Contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        if (document.getElementById("contact")) {
          setActiveHref("/#contact");
          return;
        }
      }

      let current = "/";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = id === "projects" ? "/projects" : `/#${id}`;
        }
      }

      setActiveHref(current);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("hashchange", updateNavState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("hashchange", updateNavState);
    };
  }, [pathname, isProjectsRoute]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-earth/60 bg-charcoal/90"
          : "border-b border-earth/35 bg-charcoal/70"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-10 lg:px-12">
        {/* Monogram */}
        <Link
          href="/"
          className="group inline-flex items-baseline gap-3 text-amber transition-opacity duration-200 hover:opacity-85"
          aria-label="Paven S. — Home"
        >
          <span className="border border-earth px-2.5 py-1 font-serif text-xl font-semibold tracking-wider text-amber transition-colors duration-300 group-hover:border-amber group-hover:bg-earth/20">
            {PROFILE.monogram}
          </span>
          <span className="hidden font-mono text-[11px] uppercase tracking-[0.22em] text-amber/70 sm:inline">
            Paven S.
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = isProjectsRoute
              ? item.href === "/projects"
              : activeHref === item.href;

            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => {
                  if (pathname === "/" || item.href === "/projects") {
                    setActiveHref(item.href);
                  }
                }}
                className={`relative py-1 font-mono text-xs uppercase tracking-[0.18em] transition-colors duration-200 ${
                  active
                    ? "text-amber"
                    : "text-amber/70 hover:text-amber"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 h-px bg-amber transition-all duration-300 ${
                    active ? "w-full" : "w-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* External icons & mobile trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            className="hidden border border-amber bg-amber px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-charcoal transition-colors duration-200 hover:bg-charcoal hover:text-amber sm:inline-flex"
          >
            Hire Me
          </Link>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-9 w-9 items-center justify-center border border-earth/60 text-amber/85 transition-colors duration-200 hover:border-amber hover:bg-earth/20 hover:text-amber"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-9 w-9 items-center justify-center border border-earth/60 text-amber/85 transition-colors duration-200 hover:border-amber hover:bg-earth/20 hover:text-amber"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center border border-earth/60 text-amber transition-colors duration-200 hover:border-amber md:hidden cursor-pointer"
          >
            {menuOpen ? (
              <CloseIcon className="h-4 w-4" />
            ) : (
              <MenuIcon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="border-t border-earth/45 bg-charcoal px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-earth/30">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-amber/85 transition-colors hover:text-amber"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
