"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./hero-section.module.css";

type Locale = "en" | "ar";
type HeroSectionProps = Readonly<{ locale: Locale }>;

const scenes = {
  en: [
    {
      word: "LEVEL UP",
      title: "The future of fitness",
      body: "Train, earn XP and unlock rewards at Anan Gym.",
    },
    {
      word: "YOU",
      title: "Your digital athlete ID",
      body: "Every visit and every session counts on your card.",
    },
    {
      word: "PATHS",
      title: "Choose how you grow",
      body: "Strength, cardio or recovery — your path.",
    },
    {
      word: "BADGES",
      title: "Every win gets a badge",
      body: "Unlock achievements as you progress.",
    },
    {
      word: "PASSES",
      title: "Pick your pass",
      body: "Three passes, with you from day one.",
    },
    {
      word: "START",
      title: "Your first level is waiting",
      body: "Join now and start your journey.",
    },
  ],
  ar: [
    {
      word: "ارتقِ",
      title: "مستقبل اللياقة",
      body: "تمرّن، اجمع نقاط الخبرة، وافتح المكافآت في عنان جيم.",
    },
    {
      word: "هويتك",
      title: "بطاقتك الرقمية كرياضي",
      body: "كل زيارة وكل تمرين يُحسب في بطاقتك.",
    },
    {
      word: "مساراتك",
      title: "اختر طريقة تطوّرك",
      body: "قوة، كارديو أو استشفاء — المسار لك.",
    },
    {
      word: "إنجازاتك",
      title: "كل إنجاز له وسام",
      body: "افتح الأوسمة كلما تقدّمت.",
    },
    {
      word: "عضويتك",
      title: "اختر باقتك",
      body: "ثلاث باقات، تبدأ معك من أول يوم.",
    },
    {
      word: "ابدأ",
      title: "مستواك الأول بانتظارك",
      body: "انضم الآن وابدأ رحلتك.",
    },
  ],
} as const;

const paths = {
  en: [
    { label: "Strength", image: "/images/home/hero/path-strength.webp" },
    { label: "Cardio", image: "/images/home/hero/path-cardio.webp" },
    { label: "Recovery", image: "/images/home/hero/path-recovery.webp" },
  ],
  ar: [
    { label: "القوة", image: "/images/home/hero/path-strength.webp" },
    { label: "الكارديو", image: "/images/home/hero/path-cardio.webp" },
    { label: "الاستشفاء", image: "/images/home/hero/path-recovery.webp" },
  ],
} as const;

const badges = {
  en: ["First Visit", "7-Day Streak", "Early Bird", "Iron Week", "Team Player", "Level 10"],
  ar: ["أول زيارة", "إنجاز 7 أيام", "مبكرًا", "أسبوع القوة", "روح الفريق", "المستوى 10"],
} as const;

const passes = {
  en: [
    {
      level: "Lv. 1 pass",
      name: "STARTER",
      price: "199",
      features: ["Gym floor access", "3 classes a week", "Quests and XP", "App check-in"],
      choose: "CHOOSE STARTER",
    },
    {
      level: "Lv. 10 pass",
      name: "PLUS",
      price: "299",
      features: ["Everything in Starter", "Unlimited classes", "Mystery rewards", "Recovery lounge"],
      choose: "CHOOSE PLUS",
    },
    {
      level: "Lv. 20 pass",
      name: "ELITE",
      price: "449",
      features: ["Everything in Plus", "4 PT sessions a month", "Nutrition plan", "Legend badge track"],
      choose: "CHOOSE ELITE",
    },
  ],
  ar: [
    {
      level: "بطاقة المستوى 1",
      name: "المبتدئ",
      price: "199",
      features: ["دخول صالة الأجهزة", "3 كلاسات أسبوعيًا", "المهام والنقاط", "الدخول بالتطبيق"],
      choose: "اختر المبتدئ",
    },
    {
      level: "بطاقة المستوى 10",
      name: "بلس",
      price: "299",
      features: ["كل مزايا المبتدئ", "كلاسات بلا حدود", "مكافآت غامضة", "صالة الاستشفاء"],
      choose: "اختر بلس",
    },
    {
      level: "بطاقة المستوى 20",
      name: "النخبة",
      price: "449",
      features: ["كل مزايا بلس", "4 جلسات تدريب شخصي شهريًا", "خطة تغذية", "مسار شارة الأسطورة"],
      choose: "اختر النخبة",
    },
  ],
} as const;

const badgeColors = [styles.badgeBlue, styles.badgeLavender, styles.badgePortage];

export function HeroSection({ locale }: HeroSectionProps) {
  const isArabic = locale === "ar";
  const story = scenes[locale];
  const [activeScene, setActiveScene] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scene = story[activeScene];
  const [sceneClass, photoClass] = [
    [styles.sceneOne, styles.photoOne],
    [styles.sceneTwo, styles.photoTwo],
    [styles.sceneThree, styles.photoHidden],
    [styles.sceneFour, styles.photoHidden],
    [styles.sceneFive, styles.photoHidden],
    [styles.sceneSix, styles.photoHidden],
  ][activeScene];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);

    return () => {
      preference.removeEventListener("change", syncPreference);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setActiveScene((current) => (current + 1) % story.length);
    }, 3800);

    return () => window.clearTimeout(timer);
  }, [activeScene, reducedMotion, story.length]);

  const goToNextScene = () => {
    setActiveScene((current) => (current + 1) % story.length);
  };

  return (
    <section
      aria-label={isArabic ? "قصة عنان جيم" : "The Anan Gym story"}
      className={`${styles.hero} ${sceneClass}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="top"
    >
      <div aria-hidden="true" className={styles.ambient} />

      <p aria-hidden="true" className={styles.giantWord} key={`word-${activeScene}`}>
        {scene.word}
      </p>

      {activeScene < 2 ? (
        <div aria-hidden="true" className={`${styles.photo} ${photoClass}`}>
          <Image
            alt=""
            className={styles.photoImage}
            fill
            priority
            sizes="(max-width: 700px) 78vw, 357px"
            src="/images/home/hero/hero.webp"
          />
        </div>
      ) : null}

      {activeScene === 1 ? <AthleteIdCard locale={locale} /> : null}

      {activeScene === 2 ? (
        <div className={styles.pathCards}>
          {paths[locale].map((path, index) => (
            <article className={`${styles.pathCard} ${styles[`pathCard${index + 1}`]}`} key={path.label}>
              <div className={styles.pathPhoto}>
                <Image
                  alt=""
                  className={styles.optionalPhoto}
                  fill
                  sizes="(max-width: 700px) 34vw, 300px"
                  src={path.image}
                />
              </div>
              <span className={styles.pathLabel}>{path.label}</span>
            </article>
          ))}
        </div>
      ) : null}

      {activeScene === 3 ? (
        <div className={styles.badgeGrid}>
          {badges[locale].map((badge, index) => (
            <div className={styles.badgeCard} key={badge}>
              <span className={`${styles.badgeSymbol} ${badgeColors[index % badgeColors.length]}`} />
              <span>{badge}</span>
            </div>
          ))}
        </div>
      ) : null}

      {activeScene === 4 ? (
        <div className={styles.passCards}>
          {passes[locale].map((pass, index) => (
            <article className={`${styles.passCard} ${styles[`passCard${index + 1}`]}`} key={pass.name}>
              <div className={styles.passTop}>
                <span>{pass.level}</span>
                <span className={styles.passLevel}>{["1", "10", "20"][index]}</span>
              </div>
              <h2>{pass.name}</h2>
              <p className={styles.passPrice}>
                <span aria-hidden="true">﷼</span> {pass.price} <small>/ {isArabic ? "شهريًا" : "month"}</small>
              </p>
              <ul>
                {pass.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#membership">{pass.choose}</a>
            </article>
          ))}
        </div>
      ) : null}

      <div
        className={`${styles.caption} ${activeScene === 5 ? styles.finalCaption : ""}`}
        key={`caption-${activeScene}`}
      >
        <h1>{scene.title}</h1>
        <p>{scene.body}</p>
        {activeScene === 5 ? (
          <div className={styles.finalActions}>
            <a className={styles.joinCta} href="#membership">
              {isArabic ? "انضم لعنان جيم" : "JOIN ANAN GYM"}
              <span aria-hidden="true">→</span>
            </a>
            <a className={styles.loginCta} href="#login">
              {isArabic ? "تسجيل الدخول" : "LOG IN"}
            </a>
          </div>
        ) : null}
      </div>

      <div className={styles.storyProgress} aria-label={isArabic ? "مشاهد القصة" : "Story scenes"}>
        {story.map((item, index) => (
          <button
            aria-label={isArabic ? `المشهد ${index + 1} من 6` : `Scene ${index + 1} of 6`}
            aria-current={index === activeScene ? "step" : undefined}
            className={`${styles.progressDot} ${index === activeScene ? styles.progressActive : ""}`}
            key={item.word}
            onClick={() => setActiveScene(index)}
            type="button"
          />
        ))}
      </div>

      <button
        aria-label={
          activeScene === story.length - 1
            ? isArabic
              ? "إعادة القصة"
              : "Replay story"
            : isArabic
              ? `التالي، المشهد ${activeScene + 2} من 6`
              : `Next, scene ${activeScene + 2} of 6`
        }
        className={styles.nextScene}
        onClick={goToNextScene}
        type="button"
      >
        <span>{activeScene === story.length - 1 ? (isArabic ? "إعادة" : "Replay") : `${String(activeScene + 1).padStart(2, "0")} / 06　${isArabic ? "التالي" : "Next"}`}</span>
        <span aria-hidden="true" className={styles.nextIcon}>
          {activeScene === story.length - 1 ? "↻" : "→"}
        </span>
      </button>
    </section>
  );
}

function AthleteIdCard({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <article className={styles.athleteCard}>
      <div className={styles.idHeader}>
        <span>ANAN ID</span>
        <span className={styles.idChip} />
      </div>
      <div className={styles.idLevel}>
        <strong>12</strong>
        <span>
          <small>{isArabic ? "المستوى" : "LEVEL"}</small>
          <b>{isArabic ? "الزخم" : "Momentum"}</b>
        </span>
      </div>
      <div className={styles.idXp}>
        <span />
      </div>
      <div className={styles.idDetails}>
        <span>
          <b>{isArabic ? "فيصل الحربي" : "Faisal Al-Harbi"}</b>
          <small>{isArabic ? "@faisal.moves · منذ 2025" : "@faisal.moves · Since 2025"}</small>
        </span>
        <span className={styles.idPath}>{isArabic ? "القوة" : "Strength"}</span>
      </div>
    </article>
  );
}
