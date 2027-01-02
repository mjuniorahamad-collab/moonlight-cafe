"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]:not(.rv-in)");

    // Keep server-rendered content visible until this client enhancement is ready.
    // The CSS hides only elements that still need to be revealed.
    document.documentElement.classList.add("reveal-ready");

    // Never leave content invisible if the browser does not support IntersectionObserver.
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("rv-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Also reveal elements that a fast scroll has already passed.
          // Otherwise they can remain invisible after jumping to the footer.
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add("rv-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
