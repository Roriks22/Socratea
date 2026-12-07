import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole2Objectif = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.pole2Objectif}`}
      aria-label="Objectifs de l'automatisation et structuration des flux"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.twoCol}`}>
          <div className={`${styles.reveal} ${styles.reveal1}`}>
            <span className={`${styles.eyebrow} ${styles.spanPole2}`}>
              Comprendre votre fonctionnement
            </span>
            <h3>Partir de ce qui existe vraiment.</h3>
            <p>
              Nous regardons comment l’information circule aujourd’hui : qui
              intervient, quels outils sont utilisés, où apparaissent les
              ressaisies, les blocages ou les erreurs.
            </p>
            <p>
              Cela permet d’identifier ce qui peut être simplifié rapidement et
              ce qui nécessite une réponse plus structurée. Les priorités sont
              définies avec vous, en fonction du gain attendu et de l’effort
              nécessaire.
            </p>
          </div>
          <div className={`${styles.reveal} ${styles.reveal2}`}>
            <span className={`${styles.eyebrow} ${styles.spanPole2}`}>
              Mettre en place la bonne solution
            </span>
            <h3>Faire évoluer sans tout bouleverser.</h3>
            <p>
              Nous privilégions les outils que vous utilisez déjà lorsqu’ils
              répondent au besoin. Lorsque ce n’est pas suffisant, nous pouvons
              connecter des solutions, automatiser un processus ou développer
              une application adaptée.
            </p>
            <p>
              La mise en place est testée et ajustée avec vos équipes, pour que
              la nouvelle organisation s’intègre naturellement à leur quotidien
              et reste simple à faire vivre.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pole2Objectif;
