"use client";
import styles from "../../styles/StyleAliases.module.scss";

import { useRouter } from "next/navigation";
import RevealOnScroll from "../../components/RevealOnScroll";

const ServicesCabinets = () => {
  const router = useRouter();
  RevealOnScroll();
  return (
    <section
      className={`${styles.servicesCabinets}`}
      aria-labelledby="services-cabinets-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionServicesCabinets} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>Vous êtes expert-comptable ?</span>
          <h2 id="services-cabinets-title">
            Certaines expertises peuvent aussi être mises au service de votre
            cabinet.
          </h2>
          <p>
            Renfort sur un dossier, analyse de données, automatisation de
            processus ou développement d’une application adaptée : SOCRATEA peut
            intervenir ponctuellement aux côtés de votre équipe.
          </p>
        </div>
        <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
          <button
            className={`${styles.btn} ${styles.btnSecondary}`}
            onClick={() => router.push("/pour-les-cabinets/")}
          >
            Découvrir l’accompagnement des cabinets
            <svg
              className={`${styles.arrow}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              aria-hidden="true"
              focusable="false"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesCabinets;
