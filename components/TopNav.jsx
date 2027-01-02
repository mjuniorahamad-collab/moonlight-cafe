"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";

const LINKS = [
  ["/", "Home"],
  ["/menu", "Menu"],
  ["/celebrations", "Celebrations"],
  ["/gallery", "Gallery"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

export default function TopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;

    const nav = mobileNavRef.current;
    nav?.querySelector("a")?.focus();

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !nav) return;

      const items = [toggleRef.current, ...Array.from(nav.querySelectorAll("a"))].filter(
        (element) => element && !element.disabled
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function onPointerDown(event) {
      if (
        !nav?.contains(event.target) &&
        !toggleRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="topnav noprint">
      <div className="topnav-inner">
        <Link href="/" className="brand" aria-label="Ajay Moonlit Resort and Restaurant home">
          <BrandMark />
          <span className="brand-copy">
            <span className="brand-name">
              Ajay <b>Moonlit</b>
            </span>
            <span className="brand-sub">Resort & Restaurant</span>
          </span>
        </Link>
        <nav className="navrow" aria-label="Main navigation">
          {LINKS.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={isActive(href) ? "active" : undefined}
              aria-current={isActive(href) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button
          ref={toggleRef}
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? "Close" : "Menu"}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            {open ? (
              <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Mobile navigation"
          ref={mobileNavRef}
        >
          {LINKS.map(([href, label], index) => (
            <Link
              key={href}
              href={href}
              className={isActive(href) ? "active" : undefined}
              aria-current={isActive(href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span>0{index + 1}</span>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
