"use client";
import styles from "../styles/StyleAliases.module.scss";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const RouteScrollManager = () => {
  const pathname = usePathname();
  useEffect(() => {
    const scrollToHash = () => {
      const hash = window.location.hash;
      if (!hash) return false;
      const element = document.querySelector(hash);

      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 50);
        return true;
      }
      return false;
    };

    if (!scrollToHash()) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    }

    if (pathname !== "/") {
      window.setTimeout(() => {
        const main = document.querySelector("main");
        if (main) {
          main.setAttribute("tabindex", "-1");
          main.focus({ preventScroll: true });
        }
      }, 0);
    }

    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, [pathname]);

  return null;
};

export default RouteScrollManager;
