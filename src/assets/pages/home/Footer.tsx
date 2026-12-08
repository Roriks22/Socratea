"use client";
import styles from "../../styles/StyleAliases.module.scss";

import Image from "next/image";


import Link from "next/link";
import { usePathname } from "next/navigation";
const logo = "/images/socratea-logo.webp";
import RevealOnScroll from "../../components/RevealOnScroll";

const Footer = () => {
  RevealOnScroll();
  const pathname = usePathname();

  const handleScrollTop = (path: string) => {
    if (pathname === path) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };
  return (
    <footer className={`${styles.footer}`}>
      <div className={`${styles.container}`}>
        <div className={`${styles.footerTop}`}>
          <div className={`${styles.footerBrand} ${styles.reveal} ${styles.reveal1}`}>
            <Link href="/" onClick={() => handleScrollTop("/")}>
              <Image
                src={logo}
                alt="Logo du cabinet d'expertise comptable SOCRATEA" width={631} height={598} />
              <span>SOCRATEA</span>
            </Link>
            <p>
              SOCRATEA est un cabinet d’expertise comptable qui sécurise vos
              obligations, vous aide à piloter votre activité et adapte ses
              outils à votre organisation.
            </p>
            <p>
              Installé près d’Amiens, le cabinet accompagne des entreprises
              partout en France grâce à une organisation dématérialisée.
            </p>
            <a
              href="https://www.linkedin.com/in/julien-jacquesson-b72870a9/"
              className={`${styles.footerLinkedin}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className={`${styles.faBrands} ${styles.faLinkedin}`} aria-hidden="true"></i>Suivre
              sur LinkedIn
            </a>
          </div>
          <div className={`${styles.footerColBottom} ${styles.reveal} ${styles.reveal2}`}>
            <div className={`${styles.footerCol}`}>
              <h2>Cabinet</h2>
              <ul>
                <li>
                  <Link
                    href="/methode/"
                    onClick={() => handleScrollTop("/methode")}
                  >
                    Notre méthode
                  </Link>
                </li>
                <li>
                  <Link
                    href="/apropos/"
                    onClick={() => handleScrollTop("/apropos")}
                  >
                    À propos
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact/"
                    onClick={() => handleScrollTop("/contact")}
                  >
                    Contact
                  </Link>
                </li>
                <li>
                  <Link
                    href="/questions-frequentes/"
                    onClick={() => handleScrollTop("/questions-frequentes")}
                  >
                    Questions fréquentes
                  </Link>
                </li>
              </ul>
            </div>
            <div className={`${styles.footerCol}`}>
              <h2>Services</h2>
              <ul>
                <li>
                  <Link
                    href="/services/comptabilite/"
                    onClick={() => handleScrollTop("/services/comptabilite")}
                  >
                    Comptabilité et pilotage
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/automatisation/"
                    onClick={() => handleScrollTop("/services/automatisation")}
                  >
                    Automatisation <br />
                    et structuration des flux
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/paie/"
                    onClick={() => handleScrollTop("/services/paie")}
                  >
                    Social et paie
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/juridique/"
                    onClick={() => handleScrollTop("/services/juridique")}
                  >
                    Juridique
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pour-les-cabinets/"
                    onClick={() => handleScrollTop("/pour-les-cabinets")}
                  >
                    Pour les cabinets
                  </Link>
                </li>
              </ul>
            </div>
            <div className={`${styles.footerCol}`}>
              <h2>Contact</h2>
              <ul>
                <li>
                  <address>
                    21, rue Charlemagne <br />
                    80480 Vers-sur-Selle
                  </address>
                </li>
                <li>
                  <a href="mailto:julien.jacquesson@socratea.net">
                    julien.jacquesson@socratea.net
                  </a>
                </li>
                <li className={`${styles.telephone}`}>
                  <a href="tel:+33768775524">07 68 77 55 24</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className={`${styles.footerBottom}`}>
          <div className={`${styles.footerCredit}`}>
            <span className={`${styles.ordreMention}`}>
              © 2026 SOCRATEA. Tous droits réservés.
            </span>
            {/* <span className={`${styles.ordreMention}`}>
              SOCRATEA EURL . Expert-comptable inscrit à l'ordre - Région
              Hauts-de-France
            </span> */}
          </div>
          <div className={`${styles.footerLegal}`}>
            <Link
              href="/mentions-legales/"
              onClick={() => handleScrollTop("/mentions-legales")}
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite/"
              onClick={() => handleScrollTop("/confidentialite")}
            >
              Politique de confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
