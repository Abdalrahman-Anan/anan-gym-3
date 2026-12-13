"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./experience-section.module.css";

type Locale = "en" | "ar";
type ExperienceSectionProps = Readonly<{ locale: Locale }>;
type ExperienceCard = Readonly<{
  id: "strength" | "cardio" | "group" | "training" | "recovery";
  number: string;
  image: string;
  title: string;
}>;

const copy: Record<Locale, { eyebrow: string; title: [string, string]; description: string; cards: ExperienceCard[] }> = {
  en: {
    eyebrow: "08 — THE REAL FITNESS EXPERIENCE",
    title: ["MORE THAN", "A WORKOUT."],
    description: "Every level is earned on a real floor, with real coaches and space to recover.",
    cards: [
      { id: "strength", number: "01", image: "/images/home/experience/strength-floor.png", title: "Strength floor" },
      { id: "cardio", number: "02", image: "/images/home/experience/cardio-deck.png", title: "Cardio deck" },
      { id: "training", number: "04", image: "/images/home/experience/personal-training.png", title: "Personal training" },
      { id: "group", number: "03", image: "/images/home/experience/group-classes.png", title: "Group classes" },
      { id: "recovery", number: "05", image: "/images/home/experience/recovery-lounge.png", title: "Recovery lounge" },
    ],
  },
  ar: {
    eyebrow: "08 — تجربة اللياقة الحقيقية",
    title: ["أكثر من", "مجرد تمرين."],
    description: "كل مستوى تكسبه على أرض حقيقية، مع مدربين حقيقيين ومساحة للاستشفاء.",
    cards: [
      { id: "strength", number: "01", image: "/images/home/experience/strength-floor.png", title: "صالة القوة" },
      { id: "cardio", number: "02", image: "/images/home/experience/cardio-deck.png", title: "منطقة الكارديو" },
      { id: "training", number: "04", image: "/images/home/experience/personal-training.png", title: "التدريب الشخصي" },
      { id: "group", number: "03", image: "/images/home/experience/group-classes.png", title: "الكلاسات الجماعية" },
      { id: "recovery", number: "05", image: "/images/home/experience/recovery-lounge.png", title: "صالة الاستشفاء" },
    ],
  },
};

const ambientImages = {
  en: {
    light: {
      desktop: "/images/home/experience/ambient-desktop-en-light.svg",
      mobile: "/images/home/experience/ambient-mobile-en-light.svg",
    },
    dark: {
      desktop: "/images/home/experience/ambient-desktop-en-dark.svg",
      mobile: "/images/home/experience/ambient-mobile-en-dark.svg",
    },
  },
  ar: {
    light: {
      desktop: "/images/home/experience/ambient-desktop-ar-light.svg",
      mobile: "/images/home/experience/ambient-mobile-ar-light.svg",
    },
    dark: {
      desktop: "/images/home/experience/ambient-desktop-ar-dark.svg",
      mobile: "/images/home/experience/ambient-mobile-ar-dark.svg",
    },
  },
} as const;

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const isArabic = locale === "ar";
  const content = copy[locale];
  const ambient = ambientImages[locale];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reveal = () => setVisible(true);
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
      aria-labelledby="experience-title"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="experience"
      onPointerEnter={() => setVisible(true)}
      ref={sectionRef}
    >
      <div
        aria-hidden="true"
        className={styles.ambient}
        style={{
          "--ambient-desktop-light": `url("${ambient.light.desktop}")`,
          "--ambient-mobile-light": `url("${ambient.light.mobile}")`,
          "--ambient-desktop-dark": `url("${ambient.dark.desktop}")`,
          "--ambient-mobile-dark": `url("${ambient.dark.mobile}")`,
        } as CSSProperties}
      />

      <header className={styles.heading}>
        <p className={styles.eyebrow}><span aria-hidden="true" />{content.eyebrow}</p>
        <h2 id="experience-title"><span>{content.title[0]}</span><span>{content.title[1]}</span></h2>
        <p className={styles.description}>{content.description}</p>
      </header>

      <div className={styles.gallery}>
        {content.cards.map((card) => (
          <figure className={`${styles.card} ${styles[card.id]}`} key={card.id}>
            <Image
              alt=""
              aria-hidden="true"
              className={styles.photo}
              fill
              sizes={card.id === "strength" || card.id === "group" || card.id === "recovery"
                ? "(max-width: 700px) calc(100vw - 40px), (max-width: 960px) 100vw, 50vw"
                : "(max-width: 700px) calc(50vw - 28px), (max-width: 960px) 50vw, 32vw"}
              src={card.image}
            />
            <figcaption className={styles.caption}>
              <span className={styles.number}>{card.number}</span>
              <span>{card.title}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
