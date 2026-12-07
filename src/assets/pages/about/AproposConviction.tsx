import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const AproposConviction = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.aprpsConviction}`}
      aria-labelledby="apropos-conviction-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>La conviction</span>
          <h2 id="apropos-conviction-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Des comptes fiables, mais pas seulement.
          </h2>
          <p className={`${styles.convictionTexte} ${styles.reveal} ${styles.reveal3}`}>
            Une comptabilité fiable, des obligations fiscales respectées et des
            comptes annuels établis : c’est indispensable. Mais l’information
            financière prend toute sa valeur lorsqu’elle aide le dirigeant à
            comprendre son activité, à anticiper et à décider.
          </p>
          <p className={`${styles.convictionTexte} ${styles.reveal} ${styles.reveal4}`}>
            Trésorerie, marge, activité, principaux écarts : ces repères doivent
            pouvoir être suivis suffisamment régulièrement pour identifier les
            points de vigilance, anticiper les besoins et éclairer les
            décisions.
          </p>
          <p className={`${styles.convictionTexte} ${styles.reveal} ${styles.reveal5}`}>
            C’est la conviction à l’origine de SOCRATEA : associer la rigueur de
            l’expertise comptable à une information plus claire, plus régulière
            et réellement utile au pilotage de l’entreprise.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            Une information fiable n’a de valeur que si elle arrive assez tôt
            pour éclairer une décision.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default AproposConviction;
