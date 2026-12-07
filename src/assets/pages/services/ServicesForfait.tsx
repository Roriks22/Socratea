import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const ServicesForfait = () => {
  RevealOnScroll();
  return (
    <section
      className={`${styles.servicesForfait}`}
      aria-labelledby="services-forfait-title"
    >
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionForfait} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>Votre accompagnement</span>
          <h2 id="services-forfait-title">
            Une mission définie pour vous,
            <br />
            pas une formule toute faite.
          </h2>
          <p>
            Nous partons de votre organisation, de vos outils et de vos
            priorités pour construire une mission réellement adaptée. Ce qui est
            pris en charge, le rythme des échanges et les honoraires sont posés
            clairement dès le départ. Et si votre entreprise change,
            l’accompagnement peut changer avec elle.
          </p>
        </div>
        <ul className={`${styles.twoCol} ${styles.reveal} ${styles.reveal2}`}>
          <li className={`${styles.col}`}>
            <h3>Un cadre clair dès le départ</h3>
            <p>
              Comptabilité, pilotage, paie, juridique, automatisation : nous
              définissons ensemble les sujets sur lesquels vous avez besoin de
              nous et le niveau d’accompagnement attendu. Vous savez ce qui est
              prévu et comment les honoraires sont construits.
            </p>
          </li>
          <li className={`${styles.col}`}>
            <h3>Quand vos besoins évoluent</h3>
            <p>
              Un recrutement, un financement, une nouvelle entité, de nouveaux
              indicateurs ou une application à mettre en place : nous adaptons
              la mission lorsque cela devient utile. Nous en parlons avec vous
              et chiffrons l’intervention avant de commencer.
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default ServicesForfait;
