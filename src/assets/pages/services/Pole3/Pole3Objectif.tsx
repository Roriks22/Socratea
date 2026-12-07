import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole3Objectif = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.pole3Objectif}`} aria-labelledby="pole3-objectif-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.spanPole3} ${styles.reveal} ${styles.reveal1}`}>
            Un accompagnement qui vous aide au quotidien
          </span>
          <h2 id="pole3-objectif-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Des situations variées, un suivi qui reste clair.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Recrutements, temps partiel, primes, absences, évolutions de contrat
            ou départs : la paie se complexifie vite dès que l’équipe grandit ou
            que les situations changent.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA vous aide à organiser les informations, à respecter les
            échéances et à repérer les points qui nécessitent votre attention.
            Vous gardez une gestion claire, sans avoir à traiter seul chaque
            situation particulière.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pole3Objectif;
