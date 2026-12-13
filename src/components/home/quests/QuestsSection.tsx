"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./quests-section.module.css";

type Locale = "en" | "ar";
type QuestsSectionProps = Readonly<{ locale: Locale }>;
type QuestState = "completed" | "active" | "locked";
type Quest = { id: number; title: string; xp: number; state: QuestState };

const copy = {
  en: {
    eyebrow: "04 — QUEST BOARD",
    title: "EVERY MOVE COUNTS.",
    description: "Weekly quests turn good habits into progress you can see.",
    week: "WEEK 47",
    quests: "quests",
    earned: "XP earned",
    done: "Done",
    inProgress: "In progress",
    locked: "Unlocks at Lv. 14",
    log: "LOG IT",
    logLabel: "Log quest completion",
    points: "XP",
  },
  ar: {
    eyebrow: "04 — لوحة المهام",
    title: "كل حركة تحسب.",
    description: "المهام الأسبوعية تحوّل عاداتك الطيبة إلى تقدّم تشوفه.",
    week: "الأسبوع 47",
    quests: "مهام",
    earned: "نقطة مكتسبة",
    done: "تمّت",
    inProgress: "قيد التقدّم",
    locked: "تُفتح في المستوى 14",
    log: "سجّلها",
    logLabel: "سجّل إكمال المهمة",
    points: "نقطة",
  },
} as const;

const initialQuests: Record<Locale, Quest[]> = {
  en: [
    { id: 1, title: "Complete your first workout", xp: 100, state: "completed" },
    { id: 2, title: "Try a new class", xp: 150, state: "completed" },
    { id: 3, title: "Complete three workouts this week", xp: 200, state: "active" },
    { id: 4, title: "Beat your personal best", xp: 250, state: "active" },
    { id: 5, title: "Train with a friend", xp: 300, state: "locked" },
  ],
  ar: [
    { id: 1, title: "أكمل أول تمرين لك", xp: 100, state: "completed" },
    { id: 2, title: "جرّب كلاس جديد", xp: 150, state: "completed" },
    { id: 3, title: "أكمل ثلاث تمارين هذا الأسبوع", xp: 200, state: "active" },
    { id: 4, title: "حطّم رقمك الشخصي", xp: 250, state: "active" },
    { id: 5, title: "تمرّن مع صديق", xp: 300, state: "locked" },
  ],
};

export function QuestsSection({ locale }: QuestsSectionProps) {
  const isArabic = locale === "ar";
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [quests, setQuests] = useState(initialQuests[locale]);
  const [completedCount, setCompletedCount] = useState(3);
  const [earnedXp, setEarnedXp] = useState(640);
  const progress = useMemo(() => Math.min(100, (completedCount / 5) * 100), [completedCount]);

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

  function logQuest(id: number) {
    const target = quests.find((quest) => quest.id === id);
    if (!target || target.state !== "active") return;
    setQuests((current) => current.map((quest) => quest.id === id ? { ...quest, state: "completed" } : quest));
    setCompletedCount((current) => Math.min(5, current + 1));
    setEarnedXp((current) => current + target.xp);
  }

  return (
    <section aria-labelledby="quests-title" className={`${styles.section} ${visible ? styles.visible : ""}`} dir={isArabic ? "rtl" : "ltr"} id="quests" ref={sectionRef}>
      <div aria-hidden="true" className={styles.ambient}>
        <Image alt="" fill sizes="100vw" src="/images/home/identity/ambient.png" />
      </div>
      <div className={styles.layout}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}><span />{t.eyebrow}</p>
          <h2 id="quests-title">{t.title}</h2>
          <p className={styles.description}>{t.description}</p>
        </header>

        <aside aria-label={isArabic ? "ملخص تقدم المهام" : "Quest progress summary"} className={styles.summary}>
          <div className={styles.summaryTop}><span>{t.week}</span><span className={styles.sparkle}>✦</span></div>
          <div className={styles.progressLine}>
            <strong>{completedCount}<small> / 5</small></strong>
            <span>{t.quests}</span>
          </div>
          <div aria-label={isArabic ? `${completedCount} من 5 مهام` : `${completedCount} of 5 quests`} className={styles.progressTrack}>
            <span style={{ width: `${progress}%` }} />
          </div>
          <p className={styles.xpEarned}><strong>{earnedXp.toLocaleString("en-US")}</strong> {t.earned}</p>
        </aside>

        <div aria-label={isArabic ? "المهام الأسبوعية" : "Weekly quests"} className={styles.questList}>
          {quests.map((quest) => (
            <article className={`${styles.quest} ${styles[quest.state]}`} key={quest.id}>
              <span className={styles.questIcon} aria-hidden="true">
                <Image alt="" height={22} src={`/images/home/quests/${quest.state === "completed" ? "completed" : quest.state === "locked" ? "locked" : "active"}.svg`} width={22} />
              </span>
              <div className={styles.questCopy}>
                <h3>{quest.title}</h3>
                <span aria-hidden="true" className={styles.questTrack}>
                  <span className={quest.state === "completed" ? styles.fullTrack : quest.state === "active" ? styles.partialTrack : styles.emptyTrack} />
                </span>
                <p>{quest.state === "completed" ? t.done : quest.state === "locked" ? t.locked : t.inProgress}</p>
              </div>
              <span className={styles.reward}>+{quest.xp} {t.points}</span>
              {quest.state === "active" ? <button aria-label={`${t.logLabel}: ${quest.title}`} className={styles.logButton} onClick={() => logQuest(quest.id)} type="button">{t.log}</button> : quest.state === "completed" ? <span className={styles.stateIcon} aria-label={t.done}>✓</span> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
