"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./global-cta.module.css";

type Locale = "en" | "ar";
type GlobalCTAProps = Readonly<{ locale: Locale }>;
type AmbientStyle = CSSProperties & Record<`--${string}`, string>;

const copy: Record<Locale, { level: string; title: [string, string]; action: string }> = {
  en: { level: "LV. 13", title: ["YOUR NEXT LEVEL", "IS WAITING."], action: "JOIN ANAN GYM" },
  ar: { level: "المستوى 13", title: ["مستواك التالي", "ينتظرك."], action: "انضم لعنان جيم" },
};

const ambient = {
  en: {
    lightDesktop: "/images/shared/global-cta/ambient-desktop-en-light.svg",
    lightMobile: "/images/shared/global-cta/ambient-mobile-en-light.svg",
  },
  ar: {
    lightDesktop: "/images/shared/global-cta/ambient-desktop-ar-light.svg",
    lightMobile: "/images/shared/global-cta/ambient-mobile-ar-light.svg",
  },
} as const;

export function GlobalCTA({ locale }: GlobalCTAProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const strings = copy[locale];
  const art = ambient[locale];
  const artStyle: AmbientStyle = {
    "--ambient-desktop-light": `url("${art.lightDesktop}")`,
    "--ambient-mobile-light": `url("${art.lightMobile}")`,
    "--ambient-desktop-dark": "url(\"/images/shared/global-cta/ambient-desktop-dark.svg\")",
    "--ambient-mobile-dark": "url(\"/images/shared/global-cta/ambient-mobile-dark.svg\")",
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reveal = () => setVisible(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        reveal();
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    const fallbackTimer = window.setTimeout(reveal, 6000);
    observer.observe(section);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  return (
    <section
      aria-labelledby="global-cta-title"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      id="global-cta"
      lang={locale}
      onPointerEnter={() => setVisible(true)}
      ref={sectionRef}
    >
      <div aria-hidden="true" className={styles.ambient} style={artStyle} />
      <div className={styles.stage}>
        <p aria-hidden="true" className={styles.graphic}>13</p>
        <div className={styles.copy}>
          <span className={styles.level}>{strings.level}</span>
          <h2 id="global-cta-title">
            <span>{strings.title[0]}</span>
            <span>{strings.title[1]}</span>
          </h2>
          <a className={styles.action} href={`/${locale}#membership`}>
            <span>{strings.action}</span>
            <span aria-hidden="true" className={styles.arrow} />
          </a>
        </div>
      </div>
    </section>
  );
}
