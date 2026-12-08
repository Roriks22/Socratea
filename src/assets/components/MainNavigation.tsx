"use client";
import styles from "../styles/StyleAliases.module.scss";

import Image from "next/image";


import Link from "next/link";
import { usePathname } from "next/navigation";
const logo = "/images/socratea-logo.webp";
import { useEffect, useState } from "react";

const MainNavigation = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScrollTop = (path: string) => {
    if (pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const media = window.matchMedia("(min-width: 901px)");

    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    media.addEventListener("change", handleChange);

    return () => {
      media.removeEventListener("change", handleChange);
    };
  }, []);

  return (
    <header className={`${styles.header}`}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link href="/" className={`${styles.socratea}`} onClick={() => handleScrollTop("/")}>
          <Image
            src={logo}
            alt="Logo du cabinet d'expertise comptable SOCRATEA" width={631} height={598} />
          SOCRATEA
        </Link>
        <nav className={`${styles.nav}`} aria-label="Navigation principale">
          <ul className={`${styles.navLinks}`}>
            <li>
              <Link href="/methode/" onClick={() => handleScrollTop("/methode")}>
                Méthode
              </Link>
            </li>
            <li>
              <Link href="/services/" onClick={() => handleScrollTop("/services")}>
                Services
              </Link>
            </li>
            <li>
              <Link href="/apropos/" onClick={() => handleScrollTop("/apropos")}>
                À propos
              </Link>
            </li>
            <li>
              <Link href="/contact/" onClick={() => handleScrollTop("/contact")}>
                Contact
              </Link>
            </li>
          </ul>
          <a
            href="https://www.cal.eu/socratea"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.navCta}`}
          >
            Prendre rendez-vous
          </a>
          <button
            type="button"
            aria-controls="mobile-navigation"
            className={`${styles.menuToggle} ${menuOpen ? styles.active : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={
              menuOpen
                ? "Fermer le menu de navigation"
                : "Ouvrir le menu de navigation"
            }
            aria-expanded={menuOpen}
          >
            <svg
              aria-hidden="true"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </nav>
      </div>
      <div
        id="mobile-navigation"
        className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}
      >
        <ul>
          <li>
            <Link href="/methode/" onClick={() => setMenuOpen(false)}>
              Méthode
            </Link>
          </li>
          <li>
            <Link href="/services/" onClick={() => setMenuOpen(false)}>
              Services
            </Link>
          </li>
          <li>
            <Link href="/apropos/" onClick={() => setMenuOpen(false)}>
              À propos
            </Link>
          </li>
          <li>
            <Link href="/contact/" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
          <li>
            <a
              href="https://www.cal.eu/socratea"
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.navCta}`}
            >
              Prendre rendez-vous
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
};

export default MainNavigation;
