"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./achievements-section.module.css";

type Locale = "en" | "ar";
type AchievementsSectionProps = Readonly<{ locale: Locale }>;
type Badge = { id: string; title: string; mark: string };

function BadgeArtwork({ badge }: Readonly<{ badge: Badge }>) {
  const originalArtwork = badge.id === "cardio-master" || badge.id === "early-riser";

  return (
    <span aria-hidden="true" className={`${styles.badgeArtwork} ${styles[badge.id]}`}>
      {originalArtwork ? (
        <picture><source media="(max-width: 700px)" srcSet={`/images/home/achievements/${badge.id}-mobile.svg`} /><Image alt="" className={styles.badgeArtworkImage} height={132} src={`/images/home/achievements/${badge.id}.svg`} width={132} /></picture>
      ) : <span className={styles.badgeMark}>{badge.mark}</span>}
    </span>
  );
}

const achievements: Record<Locale, { eyebrow: string; first: string; middle: string; last: string; badges: Badge[]; rarity: string; description: string; earned: string }> = {
  en: {
    eyebrow: "07 — ACHIEVEMENT COLLECTION",
    first: "YOUR PROGRESS",
    middle: "DESERVES",
    last: "TO BE SEEN.",
    badges: [
      { id: "first-move", title: "FIRST MOVE", mark: "1" },
      { id: "seven-day-streak", title: "7-DAY STREAK", mark: "7" },
      { id: "cardio-master", title: "CARDIO MASTER", mark: "bolt" },
      { id: "strength-builder", title: "STRENGTH BUILDER", mark: "+20" },
      { id: "early-riser", title: "EARLY RISER", mark: "sun" },
      { id: "no-limits", title: "NO LIMITS", mark: "∞" },
    ],
    rarity: "Common",
    description: "Logged your first session.",
    earned: "Earned 02 Jan",
  },
  ar: {
    eyebrow: "07 — مجموعة الإنجازات",
    first: "تقدّمك",
    middle: "يستاهل",
    last: "يبان.",
    badges: [
      { id: "first-move", title: "أول حركة", mark: "1" },
      { id: "seven-day-streak", title: "7 أيام متواصلة", mark: "7" },
      { id: "cardio-master", title: "سيّد الكارديو", mark: "bolt" },
      { id: "strength-builder", title: "باني القوة", mark: "+20" },
      { id: "early-riser", title: "صاحي بدري", mark: "sun" },
      { id: "no-limits", title: "بلا حدود", mark: "∞" },
    ],
    rarity: "عادي",
    description: "سجّلت أول جلسة لك.",
    earned: "حُصل عليها 02 يناير",
  },
};

export function AchievementsSection({ locale }: AchievementsSectionProps) {
  const isArabic = locale === "ar";
  const t = achievements[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [selected, setSelected] = useState("first-move");
  const activeBadge = t.badges.find((badge) => badge.id === selected) ?? t.badges[0];
  const hasFirstMoveDetails = activeBadge.id === "first-move";

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="achievements-title" className={`${styles.section} ${visible ? styles.visible : ""}`} dir={isArabic ? "rtl" : "ltr"} id="achievements" ref={sectionRef}>
      <div className={styles.layout}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}><span />{t.eyebrow}</p>
          <h2 id="achievements-title">
            <span>{t.first}{!isArabic ? " " : " "}<i className={`${styles.inlineBadge} ${styles.blueBadge}`}>1</i></span>
            <span>{t.middle}{isArabic ? " " : " "}<i className={`${styles.inlineBadge} ${styles.lavenderBadge}`}>7</i>{isArabic ? " " : " "}{t.last}</span>
          </h2>
        </header>

        <div aria-label={isArabic ? "شارات الإنجازات" : "Achievement badges"} className={styles.shelf}>
          {t.badges.map((badge) => (
            <button aria-pressed={selected === badge.id} className={`${styles.badge} ${selected === badge.id ? styles.selected : ""}`} key={badge.id} onClick={() => setSelected(badge.id)} type="button">
              <BadgeArtwork badge={badge} />
              <span className={styles.badgeTitle}>{badge.title}</span>
            </button>
          ))}
        </div>

        <article aria-live="polite" className={styles.detail} key={activeBadge.id}>
          <div className={styles.detailArt}><BadgeArtwork badge={activeBadge} /></div>
          {hasFirstMoveDetails ? <span className={styles.rarity}>{t.rarity}</span> : null}
          <h3>{activeBadge.title}</h3>
          {hasFirstMoveDetails ? <p>{t.description}</p> : null}
          {hasFirstMoveDetails ? <span className={styles.earned}><i aria-hidden="true">✓</i>{t.earned}</span> : null}
        </article>
      </div>
    </section>
  );
}
