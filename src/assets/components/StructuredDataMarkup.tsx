import styles from "../styles/StyleAliases.module.scss";
const SITE_URL = "https://www.socratea.net";
const SITE_NAME = "SOCRATEA";
const SITE_DESCRIPTION =
  "SOCRATEA accompagne les dirigeants en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.";

const StructuredDataMarkup = () => {
  const structuredData = {
    "@context": "https://schema.org",

    "@graph": [
      /*
       * ORGANIZATION
       */
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,

        name: "SOCRATEA",
        legalName: "SOCRATEA",

        url: `${SITE_URL}/`,

        logo: `${SITE_URL}/favicon.svg`,
        image: `${SITE_URL}/og-socratea.jpg`,

        description: SITE_DESCRIPTION,

        telephone: "+33768775524",
        email: "julien.jacquesson@socratea.net",
        taxID: "FR77108033028",
        vatID: "FR77108033028",
        hasMap: "https://www.google.com/maps/search/?api=1&query=21+rue+Charlemagne+80480+Vers-sur-Selle",
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "SIREN",
            value: "108033028",
          },
        ],

        sameAs: ["https://www.linkedin.com/in/julien-jacquesson-b72870a9/"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "21 rue Charlemagne",
          postalCode: "80480",
          addressLocality: "Vers-sur-Selle",
          addressRegion: "Somme",
          addressCountry: "FR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 49.8427,
          longitude: 2.2444,
        },

        areaServed: {
          "@type": "AdministrativeArea",
          name: "Amiens et Somme",
        },
      },

      /*
       * ACTIVITÉ PROFESSIONNELLE
       *
       * L'adresse personnelle n'est pas exposée ici
       * car SOCRATEA ne reçoit pas de clients à domicile.
       */
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#professionalservice`,

        name: "SOCRATEA - Expert-comptable près d'Amiens",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/og-socratea.jpg`,

        telephone: "+33768775524",
        email: "julien.jacquesson@socratea.net",
        taxID: "FR77108033028",
        vatID: "FR77108033028",

        description:
          "Cabinet d'expertise comptable accompagnant les dirigeants en comptabilité, fiscalité, pilotage, paie, juridique et automatisation.",

        areaServed: {
          "@type": "GeoCircle",
          name: "Amiens, Somme et entreprises partout en France",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 49.8427,
            longitude: 2.2444,
          },
          geoRadius: "100 km",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "21 rue Charlemagne",
          postalCode: "80480",
          addressLocality: "Vers-sur-Selle",
          addressRegion: "Somme",
          addressCountry: "FR",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 49.8427,
          longitude: 2.2444,
        },

        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",

            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],

            opens: "08:00",
            closes: "19:00",
          },
        ],

        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
      },

      /*
       * WEBSITE
       */
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,

        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,

        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },

        inLanguage: "fr-FR",
      },

      {
        "@type": "Person",
        "@id": `${SITE_URL}/#julien-jacquesson`,
        name: "Julien Jacquesson",
        jobTitle: "Expert-comptable, gérant de SOCRATEA",
        worksFor: {
          "@id": `${SITE_URL}/#organization`,
        },
        telephone: "+33768775524",
        email: "julien.jacquesson@socratea.net",
        sameAs: ["https://www.linkedin.com/in/julien-jacquesson-b72870a9/"],
        identifier: [
          {
            "@type": "PropertyValue",
            propertyID: "Ordre des experts-comptables",
            value: "29-00001346-01",
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredDataMarkup;
