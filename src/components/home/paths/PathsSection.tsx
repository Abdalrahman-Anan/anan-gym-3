"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./paths-section.module.css";

type Locale = "en" | "ar";
type PathKey = "strength" | "endurance" | "balance" | "energy";
type PathsSectionProps = Readonly<{ locale: Locale }>;

const pathData: Record<Locale, { eyebrow: string; title: string; paths: Record<PathKey, { label: string; title: string; body: string; xp: string; cta: string }> }> = {
  en: {
    eyebrow: "03 — CHOOSE YOUR PATH",
    title: "WHAT MOVES YOU?",
    paths: {
      strength: { label: "STRENGTH", title: "Build your power.", body: "Progressive lifting blocks, form checks and a coach who tracks your numbers.", xp: "×1.2 XP on lifts", cta: "CHOOSE PATH" },
      endurance: { label: "ENDURANCE", title: "Push your limits.", body: "Cardio ladders and run clubs that stretch your engine week after week.", xp: "×1.2 XP on cardio", cta: "CHOOSE PATH" },
      balance: { label: "BALANCE", title: "Find your rhythm.", body: "Mobility, yoga flow and recovery sessions that keep you moving well.", xp: "×1.2 XP on mobility", cta: "CHOOSE PATH" },
      energy: { label: "ENERGY", title: "Move with confidence.", body: "High-energy classes that mix strength, cardio and play.", xp: "×1.2 XP on classes", cta: "CHOOSE PATH" },
    },
  },
  ar: {
    eyebrow: "03 — اختر مسارك",
    title: "وش يحرّكك؟",
    paths: {
      strength: { label: "القوة", title: "ابنِ قوّتك.", body: "برامج رفع متدرّجة، ومتابعة للأداء، ومدرّب يسجّل أرقامك.", xp: "×1.2 نقاط على الأوزان", cta: "اختر المسار" },
      endurance: { label: "التحمّل", title: "تجاوز حدودك.", body: "تمارين كارديو متصاعدة ونوادي جري تطوّر لياقتك أسبوع بعد أسبوع.", xp: "×1.2 نقاط على الكارديو", cta: "اختر المسار" },
      balance: { label: "التوازن", title: "اعثر على إيقاعك.", body: "مرونة ويوغا وجلسات استشفاء تخليك تتحرك براحة.", xp: "×1.2 نقاط على المرونة", cta: "اختر المسار" },
      energy: { label: "الطاقة", title: "تحرّك بثقة.", body: "كلاسات مليانة طاقة تجمع القوة والكارديو والمتعة.", xp: "×1.2 نقاط على الكلاسات", cta: "اختر المسار" },
    },
  },
};

const paths: PathKey[] = ["strength", "endurance", "balance", "energy"];

export function PathsSection({ locale }: PathsSectionProps) {
  const isArabic = locale === "ar";
  const data = pathData[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState<PathKey>("strength");

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.16 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="paths-title" className={`${styles.section} ${visible ? styles.visible : ""}`} dir={isArabic ? "rtl" : "ltr"} id="paths" ref={sectionRef}>
      <header className={styles.heading}>
        <p className={styles.eyebrow}><span />{data.eyebrow}</p>
        <h2 id="paths-title">{data.title}</h2>
      </header>
      <div className={styles.panels}>
        {paths.map((key, index) => {
          const item = data.paths[key];
          const selected = key === active;
          return (
            <article className={`${styles.panel} ${selected ? styles.selected : ""} ${styles[key]}`} key={key}>
              <button aria-expanded={selected} aria-label={`${item.label}${selected ? "" : isArabic ? "، اختر المسار" : ", select path"}`} className={styles.panelButton} onClick={() => setActive(key)} type="button">
                <span className={styles.panelNumber}>0{index + 1}</span>
                <Image alt="" aria-hidden="true" className={`${styles.icon} ${selected ? styles.iconLarge : ""}`} height={selected ? 84 : 28} src={`/images/home/paths/${key}.svg`} width={selected ? 84 : 28} />
                <span className={styles.label}>{item.label}</span>
                {selected ? (
                  <span className={styles.detail}>
                    <span className={styles.detailTitle}>{item.title}</span>
                    <span className={styles.description}>{item.body}</span>
                    <span className={styles.detailActions}>
                      <span className={styles.cta}>{item.cta}<b aria-hidden="true">{isArabic ? "←" : "→"}</b></span>
                      <span className={styles.xp}>{item.xp}</span>
                    </span>
                  </span>
                ) : null}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
