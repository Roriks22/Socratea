"use client";
import styles from "../../styles/StyleAliases.module.scss";

import { useRouter } from "next/navigation";
import RevealOnScroll from "../../components/RevealOnScroll";

const ContactFAQ = () => {
  const router = useRouter();
  RevealOnScroll();
  return (
    <section className={`${styles.contactFaq}`} aria-labelledby="faq-contact-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionContactFaq} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>Questions fréquentes</span>
          <h2 id="faq-contact-title">Une question avant de nous contacter ?</h2>
          <p>
            Retrouvez les réponses les plus fréquentes sur notre page dédiée.
          </p>
        </div>
        <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
          <button
            className={`${styles.btn} ${styles.btnSecondary}`}
            onClick={() => router.push("/questions-frequentes/")}
          >
            Consulter les questions fréquentes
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

export default ContactFAQ;
