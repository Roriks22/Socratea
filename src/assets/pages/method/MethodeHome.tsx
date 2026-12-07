import Image from "next/image";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const schemaMethodeHome = "/images/schema-methodeHome.webp";
const imageFlux = "/images/methode/Organiser les flux.webp";
const imageControler = "/images/methode/Contrôler et fiabiliser.webp";
const imageProduire = "/images/methode/Produire ou réviser.webp";
const imageRestituer = "/images/methode/Restituer et éclairer.webp";

const MethodeHome = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.methodeHome}`} aria-labelledby="methode-home-title">
      <div className={`${styles.container}`}>
        <div className={`${styles.sectionHome} ${styles.reveal} ${styles.reveal1}`}>
          <span className={`${styles.eyebrow}`}>Le suivi en pratique</span>
          <h2 id="methode-home-title">
            De vos données <br />à une information fiable et utile.
          </h2>
          <p>
            Chaque entreprise a son organisation. Selon la mission confiée,
            SOCRATEA peut produire l’information comptable, réviser les travaux
            réalisés par vos équipes ou intervenir sur un périmètre défini. La
            méthode reste la même : organiser les données, les fiabiliser et
            vous restituer ce qui compte vraiment.
          </p>
        </div>
        <div className={`${styles.methodeBottom}`}>
          <div className={`${styles.processPhoto} ${styles.reveal} ${styles.reveal2}`}>
            <Image src={schemaMethodeHome} alt="Présentation de la méthode" width={1867} height={303} />
          </div>
          <ul className={`${styles.processFlow} ${styles.reveal} ${styles.reveal3}`}>
            <li className={`${styles.processStep}`}>
              <div className={`${styles.stepMarker}`}>
                <span>01</span>
              </div>
              <div className={`${styles.stepContent}`}>
                <div className={`${styles.stepTitle}`}>
                  <div className={`${styles.titleLine}`}></div>
                  <h3>Organiser les flux</h3>
                </div>
                <Image
                  src={imageFlux}
                  alt="Présentation de l'organisation des flux" width={1200} height={420} />
                <p>
                  Nous définissons avec vous comment les pièces, les données et
                  les informations utiles doivent circuler. Elles peuvent
                  provenir de vos outils, de ceux du cabinet ou directement de
                  vos équipes. L’objectif est d’éviter les pertes d’information
                  et de disposer d’une base exploitable.
                </p>
              </div>
            </li>
            <li className={`${styles.processStep}`}>
              <div className={`${styles.stepMarker}`}>
                <span>02</span>
              </div>
              <div className={`${styles.stepContent}`}>
                <div className={`${styles.stepTitle}`}>
                  <div className={`${styles.titleLine}`}></div>
                  <h3>Produire ou réviser</h3>
                </div>
                <Image
                  src={imageProduire}
                  alt="Présentation de la production ou révision" width={1200} height={420} />
                <p>
                  Selon votre organisation, SOCRATEA prend en charge la
                  production comptable ou s’appuie sur les travaux déjà réalisés
                  dans votre entreprise. L’intervention s’adapte à la mission,
                  au fonctionnement de vos équipes et au cadre comptable
                  applicable.
                </p>
              </div>
            </li>
            <li className={`${styles.processStep}`}>
              <div className={`${styles.stepMarker}`}>
                <span>03</span>
              </div>
              <div className={`${styles.stepContent}`}>
                <div className={`${styles.stepTitle}`}>
                  <div className={`${styles.titleLine}`}></div>
                  <h3>Contrôler et fiabiliser</h3>
                </div>
                <Image
                  src={imageControler}
                  alt="Présentation du contrôle et de la fiabilisation" width={1200} height={420} />
                <p>
                  Nous vérifions la cohérence de l’information, analysons les
                  écarts et concentrons les contrôles sur les zones qui méritent
                  une attention particulière. Les anomalies et les points de
                  vigilance sont identifiés avant la restitution.
                </p>
              </div>
            </li>
            <li className={`${styles.processStep}`}>
              <div className={`${styles.stepMarker}`}>
                <span>04</span>
              </div>
              <div className={`${styles.stepContent}`}>
                <div className={`${styles.stepTitle}`}>
                  <div className={`${styles.titleLine}`}></div>
                  <h3>Restituer et éclairer</h3>
                </div>
                <Image
                  src={imageRestituer}
                  alt="Présentation de la restitution et de l'éclairage" width={1200} height={420} />
                <p>
                  Flash mensuel, situation comptable arrêtée, comptes annuels
                  commentés ou analyse ponctuelle : la restitution dépend de vos
                  besoins et du niveau de suivi retenu. Lorsque les conditions
                  sont réunies, le Flash J+5 permet de disposer rapidement des
                  principaux indicateurs. Les éléments importants sont expliqués
                  et remis en perspective pour vous aider à décider.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default MethodeHome;
