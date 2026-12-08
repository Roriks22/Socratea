import Image from "next/image";
import Link from "next/link";
import RevealOnScroll from "../../components/RevealOnScroll";
import styles from "../../styles/StyleAliases.module.scss";
const serviceComptabilite = "/images/service-comptabilite.webp";
const serviceAutomatisation = "/images/service-automatisation.webp";
const serviceSocial = "/images/service-social.webp";
const serviceJuridique = "/images/service-juridique.webp";

const Services = () => {
  RevealOnScroll();
  return (
    <section className={`${styles.services}`} aria-labelledby="services-title">
      <div className={`${styles.container} ${styles.servicesDeroulement}`}>
        <div className={`${styles.servicesHeader} ${styles.reveal} ${styles.reveal1}`}>
          <span>Nos expertises</span>
          <h2 id="services-title">
            Un accompagnement construit
            <br />
            autour de votre entreprise.
          </h2>
          <p>
            La comptabilité constitue le socle de notre intervention. Autour
            d’elle, SOCRATEA adapte ses interventions à vos besoins : pilotage,
            organisation des flux, paie ou juridique. Vous bénéficiez ainsi d’un
            accompagnement cohérent, sans multiplier les interlocuteurs.
          </p>
        </div>
        <div className={`${styles.servicesFooter}`}>
          <div className={`${styles.poleServices} ${styles.reveal} ${styles.reveal2}`}>
            <div className={`${styles.poleTexte}`}>
              <span>01</span>
              <h3>Comptabilité et pilotage</h3>
              <Image
                src={serviceComptabilite}
                alt="Comptabilité et pilotage d'entreprise - Cabinet SOCRATEA"
                loading="lazy" width={1600} height={1600} />
              <p>
                Comptabilité, fiscalité, comptes annuels, suivi de trésorerie,
                marge, activité : nous sécurisons vos obligations tout en vous
                donnant des repères utiles pour piloter votre entreprise.
              </p>
              <Link href="/services/comptabilite/" className={`${styles.serviceLink}`}>
                Découvrir la comptabilité et le pilotage
                <i className={`${styles.faSolid} ${styles.faArrowRight}`} aria-hidden="true"></i>
              </Link>
            </div>
          </div>

          <div className={`${styles.poleServices} ${styles.reveal} ${styles.reveal3}`}>
            <div className={`${styles.poleTexte}`}>
              <span>02</span>
              <h3>Automatisation et structuration des flux</h3>
              <Image
                src={serviceAutomatisation}
                alt="Automatisation et structuration des flux - Cabinet SOCRATEA"
                loading="lazy" width={1600} height={1600} />
              <p>
                Nous simplifions vos processus, limitons les ressaisies et
                faisons mieux circuler l’information. Connexion de vos outils,
                automatisation de tâches ou développement d’applications :
                chaque solution répond à un besoin concret.
              </p>
              <Link href="/services/automatisation/" className={`${styles.serviceLink}`}>
                Découvrir l'automatisation des flux
                <i className={`${styles.faSolid} ${styles.faArrowRight}`} aria-hidden="true"></i>
              </Link>
            </div>
          </div>
          <div className={`${styles.poleServices} ${styles.reveal} ${styles.reveal4}`}>
            <div className={`${styles.poleTexte}`}>
              <span>03</span>
              <h3>Social et paie</h3>
              <Image
                src={serviceSocial}
                alt="Social et paie - Cabinet SOCRATEA"
                loading="lazy" width={1600} height={1600} />
              <p>
                Bulletins de paie, déclarations sociales, collecte des variables
                et respect des échéances : votre gestion sociale s’appuie sur
                une organisation claire et un suivi régulier.
              </p>
              <Link href="/services/paie/" className={`${styles.serviceLink}`}>
                Découvrir le social et la paie
                <i className={`${styles.faSolid} ${styles.faArrowRight}`} aria-hidden="true"></i>
              </Link>
            </div>
          </div>
          <div className={`${styles.poleServices} ${styles.reveal} ${styles.reveal5}`}>
            <div className={`${styles.poleTexte}`}>
              <span>04</span>
              <h3>Juridique</h3>
              <Image
                src={serviceJuridique}
                alt="Juridique - Cabinet SOCRATEA"
                loading="lazy" width={1600} height={1600} />

              <p>
                Approbation des comptes, secrétariat juridique courant ou
                opérations ponctuelles : nous vous accompagnons dans les
                principales étapes de la vie de votre entreprise, en lien avec
                vos autres conseils lorsque cela est nécessaire.
              </p>
              <Link href="/services/juridique/" className={`${styles.serviceLink}`}>
                Découvrir notre accompagnement juridique
                <i className={`${styles.faSolid} ${styles.faArrowRight}`} aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
