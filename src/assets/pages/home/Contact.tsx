import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const Contact = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.contact}`} aria-labelledby="contact-main-title">
      <div className={`${styles.container} ${styles.texteContact}`}>
        <span className={`${styles.rdvPris} ${styles.reveal} ${styles.reveal1}`}>PRENDRE RENDEZ-VOUS</span>
        <h2 id="contact-main-title" className={`${styles.reveal} ${styles.reveal2}`}>
          Échangeons sur votre entreprise.{" "}
        </h2>
        <p className={`${styles.reveal} ${styles.reveal3}`}>
          Ce premier échange nous permet de comprendre votre organisation, vos
          besoins et vos attentes. De votre côté, vous découvrez l’approche de
          SOCRATEA et pouvez vérifier qu’elle correspond à ce que vous
          recherchez. Si ce n’est pas le cas, nous vous le dirons et nous vous
          orienterons si nous le pouvons.
        </p>
        <div className={`${styles.btnCreneau} ${styles.revealLeft}`}>
          <a
            href="https://www.cal.eu/socratea"
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.btnReserve}`}
            aria-label="Prendre rendez-vous avec le cabinet d'expertise comptable SOCRATEA"
          >
            Prendre rendez-vous{" "}
            <svg
              aria-hidden="true"
              className={`${styles.arrow}`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
        <div className={`${styles.contactFin} ${styles.reveal} ${styles.reveal5}`}>
          Ou par écrit -
          <a href="mailto:julien.jacquesson@socratea.net">
            julien.jacquesson@socratea.net
          </a>
          <span className={`${styles.sep}`}>|</span>
          <a href="tel:+33768775524">07 68 77 55 24</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
