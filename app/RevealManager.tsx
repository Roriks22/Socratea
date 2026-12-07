"use client";
import styles from "../src/assets/styles/StyleAliases.module.scss";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function RevealManager() {
  const pathname = usePathname();

  useEffect(() => {
    const revealElements = () => {
      document
        .querySelectorAll<HTMLElement>(
          ".reveal, .reveal-left, .reveal-right",
        )
        .forEach((element) => {
          if (element.classList.contains("revealed")) return;
          if (element.classList.contains("reveal-left-revealed")) return;
          if (element.classList.contains("reveal-right-revealed")) return;

          const rect = element.getBoundingClientRect();
          if (rect.top < window.innerHeight * 1.15 && rect.bottom >= 0) {
            if (element.classList.contains("reveal")) {
              element.classList.add("revealed");
            }
            if (element.classList.contains("reveal-left")) {
              element.classList.add("reveal-left-revealed");
            }
            if (element.classList.contains("reveal-right")) {
              element.classList.add("reveal-right-revealed");
            }
          }
        });
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.classList.contains("reveal")) {
            entry.target.classList.add("revealed");
          }
          if (entry.target.classList.contains("reveal-left")) {
            entry.target.classList.add("reveal-left-revealed");
          }
          if (entry.target.classList.contains("reveal-right")) {
            entry.target.classList.add("reveal-right-revealed");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" },
    );

    const observeElements = () => {
      document
        .querySelectorAll<HTMLElement>(
          ".reveal:not(.revealed), .reveal-left:not(.reveal-left-revealed), .reveal-right:not(.reveal-right-revealed)",
        )
        .forEach((element) => intersectionObserver.observe(element));
      revealElements();
    };

    observeElements();
    const frame = window.requestAnimationFrame(observeElements);
    const timer = window.setTimeout(observeElements, 150);

    const mutationObserver = new MutationObserver(observeElements);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    window.addEventListener("scroll", revealElements, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("scroll", revealElements);
    };
  }, [pathname]);

  return null;
}
