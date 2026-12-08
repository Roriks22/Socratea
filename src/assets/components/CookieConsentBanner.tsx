"use client";
import styles from "../styles/StyleAliases.module.scss";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "socratea-cookie-consent";
type ConsentChoice = "accepted" | "refused";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const loadAnalytics = () => {
  if (document.getElementById("socratea-ga-script")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
  });
  window.gtag("consent", "update", {
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", "G-1JV6M6YE3S", {
    anonymize_ip: true,
  });

  const script = document.createElement("script");
  script.id = "socratea-ga-script";
  script.async = true;
  script.src =
    "https://www.googletagmanager.com/gtag/js?id=G-1JV6M6YE3S";
  document.head.appendChild(script);
};

const disableAnalytics = () => {
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag() {
      window.dataLayer.push(arguments);
    };
  window.gtag("consent", "update", {
    analytics_storage: "denied",
  });
  document.getElementById("socratea-ga-script")?.remove();
  document.cookie
    .split(";")
    .forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (name.startsWith("_ga")) {
        document.cookie =
          `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        document.cookie =
          `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.socratea.net`;
      }
    });
};

const CookieConsentBanner = () => {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const storedChoice = window.localStorage.getItem(CONSENT_KEY);
      setChoice(
        storedChoice === "accepted" || storedChoice === "refused"
          ? storedChoice
          : null,
      );
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (choice === "accepted") loadAnalytics();
  }, [choice]);

  const saveChoice = (value: ConsentChoice) => {
    window.localStorage.setItem(CONSENT_KEY, value);

    if (value === "refused") {
      disableAnalytics();
    }

    setChoice(value);
  };

  if (choice) {
    return (
      <button
        type="button"
        className={`${styles.cookieSettingsButton}`}
        onClick={() => {
          disableAnalytics();
          window.localStorage.removeItem(CONSENT_KEY);
          setChoice(null);
        }}
      >
        Paramètres cookies
      </button>
    );
  }

  return (
    <aside
      className={`${styles.cookieConsent}`}
      role="dialog"
      aria-label="Choix concernant les cookies"
      aria-describedby="cookie-consent-description"
    >
      <div className={`${styles.cookieConsentContent}`}>
        <p id="cookie-consent-description">
          Nous utilisons Google Analytics uniquement avec votre accord afin de
          mesurer l'audience du site. Vous pouvez accepter ou refuser ces
          mesures statistiques.
        </p>
        <Link href="/confidentialite/" className={`${styles.cookieConsentPolicy}`}>
          Politique de confidentialité
        </Link>
      </div>
      <div className={`${styles.cookieConsentActions}`}>
        <button type="button" onClick={() => saveChoice("refused")}>
          Refuser
        </button>
        <button
          type="button"
          className={`${styles.cookieConsentAccept}`}
          onClick={() => saveChoice("accepted")}
        >
          Accepter
        </button>
      </div>
    </aside>
  );
};

export default CookieConsentBanner;
