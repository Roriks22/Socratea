import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const AproposLocal = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.aprpsLocal}`} aria-labelledby="apropos-local-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionLocal}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Notre présence</span>
          <h2 id="apropos-local-title" className={`${styles.reveal} ${styles.reveal2}`}>
            La proximité,
            <br />
            ne se mesure pas en kilomètres.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            SOCRATEA est installé près d’Amiens. Nous privilégions une relation
            directe, des échanges réguliers et des rencontres en présentiel
            chaque fois qu’elles apportent une vraie valeur.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            Notre organisation dématérialisée nous permet également
            d’accompagner des entreprises partout en France. Rendez-vous sur
            place, téléphone ou visioconférence : le mode d’échange s’adapte à
            votre organisation et à vos besoins.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AproposLocal;
