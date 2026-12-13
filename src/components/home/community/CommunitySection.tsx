"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import styles from "./community-section.module.css";

type Locale = "en" | "ar";
type CommunitySectionProps = Readonly<{ locale: Locale }>;
type LeaderboardEntry = Readonly<{
  rank: number;
  name: string;
  initial: string;
  xp: string;
  color: "lavender" | "blue" | "portage";
  current?: boolean;
}>;
type CommunityStyle = CSSProperties & Record<`--${string}`, string>;

const content: Record<Locale, {
  eyebrow: string;
  title: [string, string];
  photoAlt: string;
  classPhotoAlt: string;
  challenge: string;
  teamName: string;
  distance: string;
  progressLabel: string;
  leaderboard: string;
  week: string;
  entries: LeaderboardEntry[];
}> = {
  en: {
    eyebrow: "09 — THE COMMUNITY",
    title: ["PROGRESS IS", "BETTER TOGETHER."],
    photoAlt: "Gym members celebrating with a high-five",
    classPhotoAlt: "Members taking a group fitness class",
    challenge: "Group challenge",
    teamName: "Riyadh Runners",
    distance: "412 of 500 km together",
    progressLabel: "412 of 500 kilometers completed",
    leaderboard: "This week’s leaderboard",
    week: "Week 47",
    entries: [
      { rank: 1, name: "Yazeed K.", initial: "Y", xp: "3,420 XP", color: "lavender" },
      { rank: 2, name: "Faisal A.", initial: "F", xp: "3,180 XP", color: "blue" },
      { rank: 3, name: "Turki R.", initial: "T", xp: "2,960 XP", color: "lavender" },
      { rank: 4, name: "Khalid M.", initial: "K", xp: "2,710 XP", color: "portage" },
      { rank: 5, name: "You", initial: "Y", xp: "2,340 XP", color: "blue", current: true },
    ],
  },
  ar: {
    eyebrow: "09 — المجتمع",
    title: ["التقدّم", "أحلى مع بعض."],
    photoAlt: "أعضاء النادي يحتفلون بتحية الكف",
    classPhotoAlt: "أعضاء النادي في حصة لياقة جماعية",
    challenge: "تحدٍّ جماعي",
    teamName: "عدّائي الرياض",
    distance: "412 من 500 كم مع بعض",
    progressLabel: "اكتمل 412 من أصل 500 كيلومتر",
    leaderboard: "ترتيب هذا الأسبوع",
    week: "الأسبوع 47",
    entries: [
      { rank: 1, name: "يزيد ك.", initial: "ي", xp: "3,420 XP", color: "lavender" },
      { rank: 2, name: "فيصل ع.", initial: "ف", xp: "3,180 XP", color: "blue" },
      { rank: 3, name: "تركي ر.", initial: "ت", xp: "2,960 XP", color: "lavender" },
      { rank: 4, name: "خالد م.", initial: "خ", xp: "2,710 XP", color: "portage" },
      { rank: 5, name: "أنت", initial: "أ", xp: "2,340 XP", color: "blue", current: true },
    ],
  },
};

const ambientImages = {
  en: {
    light: {
      desktop: "/images/home/community/ambient-desktop-en-light.svg",
      mobile: "/images/home/community/ambient-mobile-en-light.svg",
    },
    dark: {
      desktop: "/images/home/community/ambient-desktop-en-dark.svg",
      mobile: "/images/home/community/ambient-mobile-en-dark.svg",
    },
  },
  ar: {
    light: {
      desktop: "/images/home/community/ambient-desktop-ar-light.svg",
      mobile: "/images/home/community/ambient-mobile-ar-light.svg",
    },
    dark: {
      desktop: "/images/home/community/ambient-desktop-ar-dark.svg",
      mobile: "/images/home/community/ambient-mobile-ar-dark.svg",
    },
  },
} as const;

export function CommunitySection({ locale }: CommunitySectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const isArabic = locale === "ar";
  const strings = content[locale];
  const ambient = ambientImages[locale];
  const ambientStyle: CommunityStyle = {
    "--ambient-desktop-light": `url("${ambient.light.desktop}")`,
    "--ambient-mobile-light": `url("${ambient.light.mobile}")`,
    "--ambient-desktop-dark": `url("${ambient.dark.desktop}")`,
    "--ambient-mobile-dark": `url("${ambient.dark.mobile}")`,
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
      aria-labelledby="community-title"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      id="community"
      onPointerEnter={() => setVisible(true)}
      ref={sectionRef}
    >
      <div aria-hidden="true" className={styles.ambient} style={ambientStyle} />
      <div className={styles.stage}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}><span aria-hidden="true" />{strings.eyebrow}</p>
          <h2 id="community-title"><span>{strings.title[0]}</span><span>{strings.title[1]}</span></h2>
        </header>

        <figure className={`${styles.photoFrame} ${styles.teamPhoto}`}>
          <Image
            alt={strings.photoAlt}
            className={styles.photo}
            fill
            sizes="(max-width: 700px) 77vw, 30vw"
            src="/images/home/community/team-high-five.png"
          />
        </figure>

        <figure className={`${styles.photoFrame} ${styles.classPhoto}`}>
          <Image
            alt={strings.classPhotoAlt}
            className={styles.photo}
            fill
            sizes="(max-width: 700px) 52vw, 23vw"
            src="/images/home/experience/group-classes.png"
          />
        </figure>

        <aside aria-label={strings.challenge} className={styles.teamCard}>
          <span className={styles.challengeChip}>{strings.challenge}</span>
          <h3>{strings.teamName}</h3>
          <div
            aria-label={strings.progressLabel}
            aria-valuemax={500}
            aria-valuemin={0}
            aria-valuenow={412}
            className={styles.progressTrack}
            role="progressbar"
          >
            <span />
          </div>
          <p>{strings.distance}</p>
        </aside>

        <div aria-label={strings.leaderboard} className={styles.leaderboard}>
          <div className={styles.leaderboardHeader}>
            <h3>{strings.leaderboard}</h3>
            <span className={styles.weekChip}>{strings.week}</span>
          </div>
          <ol className={styles.entries}>
            {strings.entries.map((entry) => (
              <li
                aria-current={entry.current ? "true" : undefined}
                className={`${styles.entry} ${entry.current ? styles.currentEntry : ""}`}
                key={entry.rank}
              >
                <div className={styles.person}>
                  <span className={styles.rank}>{entry.rank}</span>
                  <span className={`${styles.avatar} ${styles[entry.color]}`} aria-hidden="true">{entry.initial}</span>
                  <span className={styles.name}>{entry.name}</span>
                </div>
                <span className={styles.xp} dir="ltr">{entry.xp}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
