"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./identity-section.module.css";

type Locale = "en" | "ar";
type IdentitySectionProps = Readonly<{ locale: Locale }>;

const copy = {
  en: {
    eyebrow: "02 — YOUR DIGITAL IDENTITY",
    titleA: "YOUR IDENTITY.",
    titleB: "YOUR JOURNEY.",
    body: "Your card grows with every session: level, XP, path and badges in one place. Tap it to flip.",
    flip: "Flip digital identity card",
    card: "ANAN ID",
    level: "LEVEL",
    momentum: "Momentum",
    member: "Faisal Al-Harbi",
    since: "@faisal.moves · Since 2025",
    strength: "Strength",
    collection: "Your collection",
    streak: "7-day streak",
    stats: ["First visit", "7-day streak", "+20"],
    levelTag: "Level 12",
    streakTag: "7-day streak",
    backQuests: "3 of 5 quests",
    backEarned: "640 XP earned",
  },
  ar: {
    eyebrow: "02 — هويتك الرقمية",
    titleA: "هويّتك.",
    titleB: "ورحلتك.",
    body: "بطاقتك تكبر مع كل جلسة: مستواك، نقاطك، مسارك وإنجازاتك في مكان واحد. اضغط عليها وشوف الوجه الثاني.",
    flip: "اقلب بطاقة هويتك الرقمية",
    card: "ANAN ID",
    level: "المستوى",
    momentum: "الزخم",
    member: "فيصل الحربي",
    since: "@faisal.moves · عضو منذ 2025",
    strength: "القوة",
    collection: "إنجازاتك",
    streak: "إنجاز 7 أيام",
    stats: ["أول زيارة", "7 أيام متواصلة", "+20"],
    levelTag: "المستوى 12",
    streakTag: "7 أيام متواصلة",
    backQuests: "3 من 5 مهام",
    backEarned: "640 نقطة مكتسبة",
  },
} as const;

export function IdentitySection({ locale }: IdentitySectionProps) {
  const isArabic = locale === "ar";
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="identity-title"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="identity"
      ref={sectionRef}
    >
      <div className={styles.ambient} aria-hidden="true">
        <Image alt="" fill priority={false} sizes="100vw" src="/images/home/identity/ambient.png" />
      </div>
      <div className={styles.layout}>
        <header className={styles.copy}>
          <p className={styles.eyebrow}><span />{t.eyebrow}</p>
          <h2 id="identity-title"><span>{t.titleA}</span><span>{t.titleB}</span></h2>
          <p className={styles.description}>{t.body}</p>
          <div className={styles.tags}>
            <span>{t.levelTag}</span>
            <span>{t.streakTag}</span>
          </div>
        </header>

        <div className={styles.cardStage}>
          <button
            aria-label={t.flip}
            aria-pressed={flipped}
            className={`${styles.cardFlip} ${flipped ? styles.flipped : ""}`}
            onClick={() => setFlipped((current) => !current)}
            type="button"
          >
            <span className={styles.cardInner}>
              <span className={`${styles.cardFace} ${styles.front}`}>
                <span className={styles.cardHeader}><span>{t.card}</span><span className={styles.chip} /></span>
                <span className={styles.level}><strong>12</strong><span><small>{t.level}</small><b>{t.momentum}</b></span></span>
                <span className={styles.xpTrack}><span /></span>
                <span className={styles.memberRow}><span><b>{t.member}</b><small>{t.since}</small></span><span className={styles.path}>{t.strength}</span></span>
                <span className={styles.cardFooter}><span>+120 XP</span><span>✦</span></span>
              </span>
              <span className={`${styles.cardFace} ${styles.back}`}>
                <span className={styles.backHeading}>{t.collection}</span>
                <span className={styles.badgeGrid}>
                  {t.stats.map((stat, index) => <span className={styles.badge} key={stat}><Image alt="" aria-hidden="true" className={styles.badgeMark} height={42} src={`/images/home/identity/badge-${["first-visit", "streak", "xp"][index]}.svg`} width={42} /><b>{stat}</b></span>)}
                </span>
                <span className={styles.streak}><b>7</b><span>{t.streak}</span><i>✦</i></span>
                <span className={styles.backFooter}><span>{t.backQuests}</span><b>{t.backEarned}</b></span>
                <span aria-hidden="true" className={styles.qr}>
                  {["01101", "10110", "11011", "01101", "10110"].flatMap((row, rowIndex) => row.split("").map((pixel, columnIndex) => <i className={pixel === "1" ? styles.qrPixel : undefined} key={`${rowIndex}-${columnIndex}`} />))}
                </span>
              </span>
            </span>
          </button>
          <span className={styles.cardHalo} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
