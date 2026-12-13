"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent, type KeyboardEvent } from "react";
import styles from "./reward-section.module.css";

type Locale = "en" | "ar";
type RewardSectionProps = Readonly<{ locale: Locale }>;

const copy = {
  en: {
    eyebrow: "06 — MYSTERY REWARD",
    title: ["SOMETHING GOOD", "IS WAITING."],
    body: "Finish a quest and a sealed ticket lands in your profile. Pull it open.",
    ticket: "REWARD TICKET",
    sealed: "Sealed · Week 47",
    instruction: "Drag to reveal  ·  or tap",
    rewardTitle: "Bonus class unlocked",
    rewardBody: "One extra class on us this week. It's already in your bookings.",
    reset: "RESET",
    slider: "Reveal mystery reward",
  },
  ar: {
    eyebrow: "06 — مكافأة غامضة",
    title: ["فيه شي حلو", "ينتظرك."],
    body: "خلّص مهمة وتوصلك تذكرة مختومة في ملفك. افتحها.",
    ticket: "تذكرة مكافأة",
    sealed: "مختومة · الأسبوع 47",
    instruction: "اسحب للكشف  ·  أو اضغط",
    rewardTitle: "كلاس إضافي مفتوح",
    rewardBody: "كلاس زيادة علينا هذا الأسبوع، ومضاف لحجوزاتك.",
    reset: "إعادة",
    slider: "اكشف المكافأة الغامضة",
  },
} as const;

export function RewardSection({ locale }: RewardSectionProps) {
  const isArabic = locale === "ar";
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; progress: number; moved: boolean } | null>(null);
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.14 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function progressAt(clientX: number) {
    const rect = railRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const raw = (clientX - rect.left) / rect.width;
    return Math.max(0, Math.min(1, isArabic ? 1 - raw : raw));
  }

  function onPointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragStart.current = { x: event.clientX, progress: progressAt(event.clientX), moved: false };
    setDragging(true);
    setProgress(progressAt(event.clientX));
  }

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!dragStart.current || revealed) return;
    const next = progressAt(event.clientX);
    if (Math.abs(event.clientX - dragStart.current.x) > 5) dragStart.current.moved = true;
    setProgress(next);
  }

  function onPointerUp(event: PointerEvent<HTMLButtonElement>) {
    if (!dragStart.current) return;
    const shouldReveal = progressAt(event.clientX) >= 0.72 || !dragStart.current.moved;
    dragStart.current = null;
    setDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    if (shouldReveal) setRevealed(true);
    else setProgress(0);
  }

  function onPointerCancel() {
    dragStart.current = null;
    setDragging(false);
    setProgress(0);
  }

  function onLostPointerCapture() {
    if (!dragStart.current) return;
    dragStart.current = null;
    setDragging(false);
    setProgress(0);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setRevealed(true);
    } else if (event.key === "Home") {
      event.preventDefault();
      setProgress(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setProgress(100);
      setRevealed(true);
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      setProgress((current) => {
        const movingForward = isArabic ? event.key === "ArrowLeft" : event.key === "ArrowRight";
        const next = Math.max(0, Math.min(100, current + (movingForward ? 12 : -12)));
        if (next >= 72) setRevealed(true);
        return next;
      });
    }
  }

  function resetReward() {
    setRevealed(false);
    setProgress(0);
    setDragging(false);
    dragStart.current = null;
  }

  return (
    <section aria-labelledby="reward-title" className={`${styles.section} ${visible ? styles.visible : ""} ${revealed ? styles.revealed : ""} ${dragging ? styles.dragging : ""}`} dir={isArabic ? "rtl" : "ltr"} id="reward" ref={sectionRef}>
      <div className={styles.layout}>
        <header className={styles.copy}>
          <p className={styles.eyebrow}><span />{t.eyebrow}</p>
          <h2 id="reward-title"><span>{t.title[0]}</span><span>{t.title[1]}</span></h2>
          <p className={styles.description}>{t.body}</p>
        </header>

        <div aria-label={isArabic ? "تذكرة المكافأة" : "Mystery reward ticket"} className={styles.rewardControl}>
          <div className={styles.prize}>
            <span className={styles.prizeArt}><picture><source media="(max-width: 700px)" srcSet="/images/home/reward/reward-icon-mobile.svg" /><Image alt="" aria-hidden="true" height={42} src="/images/home/reward/reward-icon-desktop.svg" width={42} /></picture></span>
            <h3>{t.rewardTitle}</h3>
            <p>{t.rewardBody}</p>
          </div>
          <div className={styles.ticket}>
            <div className={styles.ticketCopy}>
              <span>{t.ticket}</span>
              <strong>?</strong>
              <small>{t.sealed}</small>
            </div>
            <div className={styles.ticketStub}><picture><source media="(max-width: 700px)" srcSet="/images/home/reward/ticket-seal-mobile.svg" /><Image alt="" aria-hidden="true" height={64} src="/images/home/reward/ticket-seal-desktop.svg" width={64} /></picture></div>
          </div>
          <div aria-label={t.instruction} className={styles.rail} ref={railRef}>
            <span aria-hidden="true" className={styles.railFill} style={{ width: `${progress}%` }} />
            <button
              aria-label={t.slider}
              aria-valuemax={100}
              aria-valuemin={0}
              aria-valuenow={Math.round(progress)}
              className={styles.dragHandle}
              onKeyDown={onKeyDown}
              onLostPointerCapture={onLostPointerCapture}
              onPointerCancel={onPointerCancel}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              role="slider"
              style={{ insetInlineStart: `calc(${progress}% - 26px)` }}
              type="button"
            >
              <Image alt="" aria-hidden="true" height={20} src="/images/home/reward/reveal-arrow.svg" width={20} />
            </button>
            <span aria-hidden="true" className={styles.instruction}>{t.instruction}</span>
          </div>
          {revealed ? <button className={styles.reset} onClick={resetReward} type="button">{t.reset}<span aria-hidden="true">↻</span></button> : null}
        </div>
      </div>
    </section>
  );
}
