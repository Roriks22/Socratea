import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole1Objectif = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.pole1Objectif}`} aria-labelledby="pole1-objectif-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.spanPole1} ${styles.reveal} ${styles.reveal1}`}>
            Quand cet accompagnement prend tout son sens
          </span>
          <h2 id="pole1-objectif-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Quand attendre la clôture ne suffit plus.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Un recrutement à décider, un investissement à financer, une marge
            qui se tend ou une nouvelle activité à lancer : dans ces moments,
            vous avez besoin de comprendre rapidement ce qui se passe dans votre
            entreprise.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            SOCRATEA vous aide à suivre les bons indicateurs, à repérer les
            écarts et à mesurer les conséquences de vos décisions. Le niveau de
            suivi s’adapte à votre activité : pas de tableau de bord pour le
            principe, seulement des informations qui vous sont réellement
            utiles.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            Vos chiffres doivent vous aider à agir, pas seulement à constater.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Pole1Objectif;
