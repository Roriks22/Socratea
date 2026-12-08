import RevealOnScroll from "../../components/RevealOnScroll";
import Link from "next/link";
import styles from "../../styles/StyleAliases.module.scss";

const FAQFooter = () => {
  RevealOnScroll();

  return (
    <section className={`${styles.faqFooter}`} aria-labelledby="faq-footer-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionFaqFooter}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Restons en contact</span>
          <h2 id="faq-footer-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Vous avez une autre question ?
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Chaque entreprise a son histoire, son organisation et ses priorités.
            Le plus simple reste souvent d’en parler.
          </p>
        </div>
        <div className={`${styles.heroCtaGroup} ${styles.revealLeft}`}>
          <Link href="/contact/#agenda" className={`${styles.btn} ${styles.btnPrimary}`}>
            Prendre rendez-vous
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
          </Link>

          <Link href="/contact/#formulaire" className={`${styles.btn} ${styles.btnSecondary} ${styles.onDark}`}>
            Nous écrire
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQFooter;
