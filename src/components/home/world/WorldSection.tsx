"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./world-section.module.css";

type Locale = "en" | "ar";
type WorldSectionProps = Readonly<{ locale: Locale }>;
type Milestone = { number: string; title: string; level: string };

const copy: Record<Locale, { eyebrow: string; title: [string, string]; here: string; unlock: string; milestones: Milestone[] }> = {
  en: {
    eyebrow: "05 — THE PROGRESSION WORLD",
    title: ["YOUR NEXT LEVEL", "IS CLOSER."],
    here: "You are here",
    unlock: "UNLOCK NEXT",
    milestones: [
      { number: "01", title: "THE START", level: "Lv. 1–5" },
      { number: "02", title: "THE BUILD", level: "Lv. 6–12" },
      { number: "03", title: "THE CHALLENGE", level: "Lv. 13–20" },
      { number: "04", title: "THE LEGEND", level: "Lv. 21+" },
    ],
  },
  ar: {
    eyebrow: "05 — عالم التقدّم",
    title: ["مستواك التالي", "صار أقرب."],
    here: "أنت هنا",
    unlock: "افتح التالي",
    milestones: [
      { number: "01", title: "البداية", level: "المستوى 1–5" },
      { number: "02", title: "البناء", level: "المستوى 6–12" },
      { number: "03", title: "التحدّي", level: "المستوى 13–20" },
      { number: "04", title: "الأسطورة", level: "المستوى 21+" },
    ],
  },
};

export function WorldSection({ locale }: WorldSectionProps) {
  const isArabic = locale === "ar";
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section aria-labelledby="world-title" className={`${styles.section} ${visible ? styles.visible : ""} ${unlocked ? styles.unlocked : ""}`} dir={isArabic ? "rtl" : "ltr"} id="world" ref={sectionRef}>
      <header className={styles.heading}>
        <p className={styles.eyebrow}><span />{t.eyebrow}</p>
        <h2 id="world-title"><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
      </header>

      <div aria-label={isArabic ? "خريطة مسار التقدّم" : "Progression path map"} className={styles.map}>
        <Image alt="" aria-hidden="true" className={`${styles.desktopRoute} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) 0px, 88vw" src="/images/home/world/route-desktop-link-1.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.desktopRoute} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) 0px, 88vw" src="/images/home/world/route-desktop-link-2.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.desktopRoute} ${styles.routeCurrentLight} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) 0px, 88vw" src="/images/home/world/route-desktop-link-3-current.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.desktopRoute} ${styles.routeCurrentDark} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) 0px, 88vw" src="/images/home/world/route-desktop-link-3-current-dark.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.desktopRoute} ${styles.routeUnlocked} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) 0px, 88vw" src="/images/home/world/route-desktop-link-3-unlocked.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.mobileRoute} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) calc(100vw - 40px), 0px" src="/images/home/world/route-mobile-link-1.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.mobileRoute} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) calc(100vw - 40px), 0px" src="/images/home/world/route-mobile-link-2.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.mobileRoute} ${styles.routeCurrentLight} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) calc(100vw - 40px), 0px" src="/images/home/world/route-mobile-link-3-current.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.mobileRoute} ${styles.routeCurrentDark} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) calc(100vw - 40px), 0px" src="/images/home/world/route-mobile-link-3-current-dark.svg" />
        <Image alt="" aria-hidden="true" className={`${styles.mobileRoute} ${styles.routeUnlocked} ${isArabic ? styles.routeRtl : ""}`} fill priority={false} sizes="(max-width: 700px) calc(100vw - 40px), 0px" src="/images/home/world/route-mobile-link-3-unlocked.svg" />
        {[1, 2, 3, 4].map((milestone) => (
          <span aria-hidden="true" className={`${styles.illustration} ${styles[`illustration${milestone}`]}`} key={milestone}>
            <Image alt="" className={styles.desktopIllustration} height={84} src={`/images/home/world/milestone-0${milestone}-art-desktop.svg`} width={84} />
            <Image alt="" className={styles.mobileIllustration} height={60} src={`/images/home/world/milestone-0${milestone}-art-mobile.svg`} width={60} />
          </span>
        ))}
        {t.milestones.map((milestone, index) => {
          const isCurrent = index === (unlocked ? 3 : 2);
          const isLocked = index === 3 && !unlocked;
          return (
            <div aria-current={isCurrent ? "step" : undefined} className={`${styles.milestone} ${styles[`milestone${index + 1}`]} ${isCurrent ? styles.current : ""} ${isLocked ? styles.locked : ""}`} key={milestone.number}>
              <span className={styles.marker}>
                {isLocked ? <Image alt="" aria-hidden="true" height={16} src="/images/home/world/legend-lock.svg" width={16} /> : milestone.number}
              </span>
              <span className={styles.milestoneCopy}><b>{milestone.title}</b><small>{milestone.level}</small></span>
            </div>
          );
        })}
        <span className={`${styles.here} ${unlocked ? styles.hereLegend : ""}`}><i />{t.here}</span>
        {!unlocked ? <button className={styles.unlock} onClick={() => setUnlocked(true)} type="button">{t.unlock}<Image alt="" aria-hidden="true" height={20} src="/images/home/world/unlock-arrow.svg" width={20} /></button> : null}
      </div>
    </section>
  );
}
