import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const CabinetsObjectifs = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.cabinetsObjectifs}`}
      aria-labelledby="cabinets-objectifs-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionCabinetsObjectifs} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow} ${styles.spanCabinet}`}>
            Quelques exemples concrets
          </span>
          <h2 id="cabinets-objectifs-title">
            Des besoins précis, <br />
            des réponses adaptées.
          </h2>
        </div>
        <div className={`${styles.processFlow}`}>
          <div className={`${styles.processStep} ${styles.reveal} ${styles.reveal2}`}>
            <h3>Exploiter et fiabiliser les données</h3>
            <p>
              Rapprocher plusieurs sources, contrôler la cohérence des
              informations, traiter des volumes importants ou transformer des
              données difficiles à utiliser en une base réellement exploitable.
            </p>
          </div>
          <div className={`${styles.processStep} ${styles.reveal} ${styles.reveal3}`}>
            <h3>Construire un pilotage adapté</h3>
            <p>
              Mettre en place des indicateurs, un tableau de bord ou une analyse
              permettant à votre client de mieux suivre son activité, ses
              marges, sa trésorerie ou sa rentabilité.
            </p>
          </div>
          <div className={`${styles.processStep} ${styles.reveal} ${styles.reveal4}`}>
            <h3>Simplifier les processus du cabinet</h3>
            <p>
              Réduire les doubles saisies, organiser la collecte des
              informations, automatiser des contrôles ou fluidifier les circuits
              de validation et de suivi.
            </p>
          </div>
          <div className={`${styles.processStep} ${styles.reveal} ${styles.reveal5}`}>
            <h3>Développer une application sur mesure</h3>
            <p>
              Créer un outil adapté à un besoin interne précis : suivi des
              dossiers, collecte auprès des clients, gestion des demandes,
              contrôles, planification ou centralisation de l’information.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CabinetsObjectifs;
