import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";

const Home = () => {
  RevealOnScroll();

  return (
    <section className={`${styles.entrepriseRecherche}`} aria-labelledby="home-title">
      <div className={`${styles.container} ${styles.home}`}>
        <div className={`${styles.homeTop} ${styles.reveal} ${styles.reveal1}`}>
          <span>Vos enjeux</span>
          <h2 id="home-title">
            Votre entreprise évolue. <br />
            Vos besoins aussi.
          </h2>
          <p>
            Tenir une comptabilité fiable et respecter ses obligations reste
            essentiel. Mais lorsque l’activité se développe, d’autres besoins
            apparaissent : comprendre plus rapidement ses résultats, maîtriser
            des flux plus complexes et faire évoluer une organisation qui montre
            ses limites.
          </p>
        </div>
        <div className={`${styles.homeBottom}`}>
          <div className={`${styles.entrepriseConcerne} ${styles.reveal} ${styles.reveal2}`}>
            <h3>Vos chiffres arrivent trop tard</h3>
            <p>
              Vous découvrez parfois vos résultats trop tard pour ajuster vos
              décisions. Trésorerie, marge, activité : vous avez besoin de
              repères plus réguliers pour comprendre votre situation et réagir
              au bon moment.
            </p>
          </div>

          <div className={`${styles.entrepriseConcerne} ${styles.reveal} ${styles.reveal3}`}>
            <h3>
              Votre entreprise grandit. Vos décisions ne peuvent plus attendre
              la clôture annuelle.
            </h3>
            <p>
              Vous avez besoin d'une lecture régulière de votre trésorerie et de
              votre marge. Vous devez préparer des financements, arbitrer des
              investissements, ajuster votre modèle. Vous attendez un
              interlocuteur qui comprenne ce qui est en jeu.
            </p>
          </div>
          <div className={`${styles.entrepriseConcerne} ${styles.reveal} ${styles.reveal4}`}>
            <h3>Votre activité se complexifie</h3>
            <p>
              Plusieurs entités, des flux croisés, des interlocuteurs qui se
              multiplient : ce qui fonctionnait bien à une certaine taille
              devient difficile à tenir. Vous avez besoin d’une organisation
              comptable et financière qui suive votre rythme sans perdre en
              fiabilité.
            </p>
          </div>
          <div className={`${styles.entrepriseConcerne} ${styles.reveal} ${styles.reveal5}`}>
            <h3>Votre organisation vous fait perdre du temps</h3>
            <p>
              Documents transmis par plusieurs canaux, ressaisies, fichiers
              dispersés, tâches répétitives : vos équipes passent trop de temps
              à faire circuler l’information, alors qu’elle devrait être plus
              simple à collecter, à contrôler et à exploiter.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
