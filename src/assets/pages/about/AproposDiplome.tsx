import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const AproposDiplome = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.aprpsDiplome}`}>
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionDiplome} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>Pour rappel</span>
          <h3>Les éléments qui engagent.</h3>
        </div>
        <div className={`${styles.credentialsGrid} ${styles.reveal} ${styles.reveal2}`}>
          <div className={`${styles.credential}`}>
            <div className={`${styles.label}`}>Diplôme</div>
            <div className={`${styles.value}`}>
              Diplôme d'expertise comptable <br />
              (DEC)
            </div>
          </div>
          <div className={`${styles.credential}`}>
            <div className={`${styles.label}`}>Inscription</div>
            <div className={`${styles.value}`}>
              Conseil régional de l'Ordre des Experts-Comptables Hauts-de-France
            </div>
          </div>
          <div className={`${styles.credential}`}>
            <div className={`${styles.label}`}>Responsabilité civile</div>
            <div className={`${styles.value}`}>
              Assurance RCP conforme aux exigences de la profession
            </div>
          </div>
          <div className={`${styles.credential}`}>
            <div className={`${styles.label}`}>Siège social</div>
            <div className={`${styles.value}`}>
              21, rue Charlemagne 80480 Vers-sur-SElle (Somme)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AproposDiplome;
