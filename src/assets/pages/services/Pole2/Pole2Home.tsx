import RevealOnScroll from "../../../components/RevealOnScroll";
import styles from "../../../styles/StyleAliases.module.scss";

const Pole2Home = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.pole2Home}`} aria-labelledby="pole2-home-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.prose}`}>
          <span className={`${styles.eyebrow} ${styles.reveal} ${styles.reveal1}`}>Notre approche</span>
          <h2 id="pole2-home-title" className={`${styles.reveal} ${styles.reveal2}`}>
            Simplifier ce qui vous ralentit.
          </h2>
          <p className={`${styles.reveal} ${styles.reveal3}`}>
            Nous ne partons pas d’un outil, mais de votre façon de travailler.
            Nous regardons où l’information se perd, où les équipes
            ressaisissent, où les validations prennent trop de temps. Puis nous
            définissons avec vous la réponse la plus adaptée : faire évoluer un
            processus, connecter des outils, automatiser une tâche ou développer
            une application.
          </p>
          <p className={`${styles.reveal} ${styles.reveal4}`}>
            Chaque solution doit apporter un bénéfice concret : gagner du temps,
            fiabiliser les données ou rendre le travail plus fluide. Si elle ne
            simplifie pas réellement votre quotidien, nous ne la mettons pas en
            place.
          </p>
          <blockquote className={`${styles.reveal} ${styles.reveal5}`}>
            La bonne solution n’est pas la plus complexe. C’est celle qui vous
            simplifie vraiment la vie.
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default Pole2Home;
