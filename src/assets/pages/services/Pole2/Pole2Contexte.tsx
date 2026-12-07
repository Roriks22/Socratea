import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole2Contexte = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.pole2Contexte}`} aria-labelledby="pole2-contexte-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.pole2Texte}`}>
          <span className={`${styles.eyebrow} ${styles.spanPole2} ${styles.reveal} ${styles.reveal1}`}>
            Facturation électronique
          </span>
          <h2 id="pole2-contexte-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Bien plus qu’un changement de format.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            La facturation électronique ne consiste pas seulement à choisir une
            plateforme agréée. Elle amène aussi à revoir la façon dont les
            factures sont créées, reçues, contrôlées, validées et intégrées dans
            vos outils.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA vous aide à adapter ces circuits à votre organisation, à
            limiter les doubles saisies et à fiabiliser les données. L’objectif
            n’est pas d’ajouter une complexité supplémentaire, mais de rendre le
            traitement des factures plus simple et plus fiable au quotidien.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pole2Contexte;
