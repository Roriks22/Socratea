import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const CabinetsCollaboration = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.cabinetsCollaboration}`}
      aria-labelledby="cabinets-collaboration-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Entre confrères</span>
          <h2 id="cabinets-collaboration-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Votre client reste votre client.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Avant de commencer, nous définissons clairement le périmètre de
            l’intervention, les livrables, les délais, les interlocuteurs et la
            façon dont les échanges seront organisés.
          </p>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Aucun contact direct avec votre client n’a lieu sans votre accord.
            Les informations, les méthodes et les travaux partagés dans le cadre
            de la mission restent confidentiels.
          </p>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Vous gardez la main sur la relation et sur les décisions. SOCRATEA
            intervient là où son regard ou ses compétences peuvent réellement
            vous être utiles.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal4}`}>
            Votre relation client ne change pas. Votre capacité à répondre au
            besoin, oui.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default CabinetsCollaboration;
