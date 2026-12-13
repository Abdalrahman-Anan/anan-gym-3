"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./membership-plans-section.module.css";

type Locale = "en" | "ar";
type PlanId = "starter" | "plus" | "elite";
type MembershipPlansSectionProps = Readonly<{ locale: Locale }>;
type Plan = Readonly<{
  id: PlanId;
  level: string;
  name: string;
  price: string;
  billing: string;
  features: readonly string[];
  choose: string;
  selected: string;
}>;

const sectionCopy: Record<Locale, { eyebrow: string; title: [string, string]; popular: string }> = {
  en: { eyebrow: "10 — MEMBERSHIP", title: ["CHOOSE YOUR", "NEXT LEVEL."], popular: "Most chosen" },
  ar: { eyebrow: "10 — العضوية", title: ["اختر", "مستواك التالي."], popular: "الأكثر اختيارًا" },
};

const plans: Record<Locale, readonly Plan[]> = {
  en: [
    {
      id: "starter",
      level: "Lv. 1 pass",
      name: "STARTER",
      price: "199",
      billing: "/ month",
      features: ["Gym floor access", "3 classes a week", "Quests and XP", "App check-in"],
      choose: "CHOOSE STARTER",
      selected: "SELECTED",
    },
    {
      id: "plus",
      level: "Lv. 10 pass",
      name: "PLUS",
      price: "299",
      billing: "/ month",
      features: ["Everything in Starter", "Unlimited classes", "Mystery rewards", "Recovery lounge"],
      choose: "CHOOSE PLUS",
      selected: "SELECTED",
    },
    {
      id: "elite",
      level: "Lv. 20 pass",
      name: "ELITE",
      price: "449",
      billing: "/ month",
      features: ["Everything in Plus", "4 PT sessions a month", "Nutrition plan", "Legend badge track"],
      choose: "CHOOSE ELITE",
      selected: "SELECTED",
    },
  ],
  ar: [
    {
      id: "starter",
      level: "بطاقة المستوى 1",
      name: "المبتدئ",
      price: "199",
      billing: "/ شهريًا",
      features: ["دخول صالة الأجهزة", "3 كلاسات أسبوعيًا", "المهام والنقاط", "الدخول بالتطبيق"],
      choose: "اختر المبتدئ",
      selected: "تم الاختيار",
    },
    {
      id: "plus",
      level: "بطاقة المستوى 10",
      name: "بلس",
      price: "299",
      billing: "/ شهريًا",
      features: ["كل مزايا المبتدئ", "كلاسات بلا حدود", "مكافآت غامضة", "صالة الاستشفاء"],
      choose: "اختر بلس",
      selected: "تم الاختيار",
    },
    {
      id: "elite",
      level: "بطاقة المستوى 20",
      name: "النخبة",
      price: "449",
      billing: "/ شهريًا",
      features: ["كل مزايا بلس", "4 جلسات تدريب شخصي شهريًا", "خطة تغذية", "مسار شارة الأسطورة"],
      choose: "اختر النخبة",
      selected: "تم الاختيار",
    },
  ],
};

const ambientAssets = {
  en: {
    light: {
      desktop: "/images/home/membership-plans/ambient-desktop-en-light.svg",
      mobile: "/images/home/membership-plans/ambient-mobile-en-light.svg",
    },
    dark: {
      desktop: "/images/home/membership-plans/ambient-desktop-en-dark.svg",
      mobile: "/images/home/membership-plans/ambient-mobile-en-dark.svg",
    },
  },
  ar: {
    light: {
      desktop: "/images/home/membership-plans/ambient-desktop-ar-light.svg",
      mobile: "/images/home/membership-plans/ambient-mobile-ar-light.svg",
    },
    dark: {
      desktop: "/images/home/membership-plans/ambient-desktop-ar-dark.svg",
      mobile: "/images/home/membership-plans/ambient-mobile-ar-dark.svg",
    },
  },
} as const;

export function MembershipPlansSection({ locale }: MembershipPlansSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("plus");
  const strings = sectionCopy[locale];
  const localeAmbient = ambientAssets[locale];
  const ambientStyle = {
    "--ambient-desktop-light": `url("${localeAmbient.light.desktop}")`,
    "--ambient-mobile-light": `url("${localeAmbient.light.mobile}")`,
    "--ambient-desktop-dark": `url("${localeAmbient.dark.desktop}")`,
    "--ambient-mobile-dark": `url("${localeAmbient.dark.mobile}")`,
  } as CSSProperties;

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
      aria-labelledby="membership-title"
      className={`${styles.section} ${visible ? styles.visible : ""}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      id="membership"
      lang={locale}
      onPointerEnter={() => setVisible(true)}
      ref={sectionRef}
    >
      <div aria-hidden="true" className={styles.ambient} style={ambientStyle} />
      <div className={styles.stage}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}><span aria-hidden="true" />{strings.eyebrow}</p>
          <h2 id="membership-title">
            <span>{strings.title[0]}</span>
            <span>{strings.title[1]}</span>
          </h2>
        </header>

        <div aria-hidden="true" className={styles.popular}>{strings.popular}</div>

        <div className={styles.cards}>
          {plans[locale].map((plan) => {
            const selected = selectedPlan === plan.id;
            return (
              <article
                className={`${styles.card} ${styles[plan.id]} ${selected ? styles.selected : ""}`}
                key={plan.id}
              >
                <button
                  aria-pressed={selected}
                  className={styles.cardSelector}
                  onClick={() => setSelectedPlan(plan.id)}
                  type="button"
                >
                  <span className={styles.levelRow}>
                    <span className={styles.levelName}>{plan.level}</span>
                    <span aria-hidden="true" className={styles.levelBadge}>{plan.id === "starter" ? "1" : plan.id === "plus" ? "10" : "20"}</span>
                  </span>
                  <span className={styles.planName}>{plan.name}</span>
                  <span
                    aria-label={locale === "ar" ? `${plan.price} ريال سعودي ${plan.billing}` : `${plan.price} Saudi riyals ${plan.billing}`}
                    className={styles.price}
                    dir={locale === "ar" ? "rtl" : "ltr"}
                  >
                    {locale === "ar" ? (
                      <>
                        <span className={styles.amount}>{plan.price}</span>
                        <span aria-hidden="true" className={styles.currencySymbol} />
                        <span className={styles.billing}>{plan.billing}</span>
                      </>
                    ) : (
                      <>
                        <span aria-hidden="true" className={styles.currencySymbol} />
                        <span className={styles.amount}>{plan.price}</span>
                        <span className={styles.billing}>{plan.billing}</span>
                      </>
                    )}
                  </span>
                  <span aria-hidden="true" className={styles.divider} />
                  <span className={styles.features}>
                    {plan.features.map((feature) => (
                      <span className={styles.feature} key={feature}>
                        <span aria-hidden="true" className={styles.check} />
                        <span>{feature}</span>
                      </span>
                    ))}
                  </span>
                </button>
                <button
                  aria-pressed={selected}
                  className={styles.chooseButton}
                  onClick={() => setSelectedPlan(plan.id)}
                  type="button"
                >
                  {selected && <span aria-hidden="true" className={styles.selectedCheck} />}
                  {selected ? plan.selected : plan.choose}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
