"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import styles from "./footer.module.css";

type Locale = "en" | "ar";
type FooterProps = Readonly<{ locale: Locale }>;

const socialPlatforms = [
  { name: "Instagram", icon: "instagram" },
  { name: "X", icon: "x" },
  { name: "TikTok", icon: "tiktok" },
  { name: "Snapchat", icon: "snapchat" },
  { name: "YouTube", icon: "youtube" },
] as const;

const navigation = {
  explore: [
    { en: "Experience", ar: "التجربة", href: "#experience" },
    { en: "Challenges", ar: "التحديات", href: "#quests" },
    { en: "Rewards", ar: "المكافآت", href: "#reward" },
    { en: "Membership", ar: "العضوية", href: "#membership" },
  ],
  membership: [
    { en: "Starter", ar: "المبتدئ" },
    { en: "Plus", ar: "بلس" },
    { en: "Elite", ar: "النخبة" },
    { en: "Corporate", ar: "الشركات" },
  ],
} as const;

export function Footer({ locale }: FooterProps) {
  const isArabic = locale === "ar";
  const footerRef = useRef<HTMLElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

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
    }, { threshold: 0.08 });
    const fallbackTimer = window.setTimeout(reveal, 6000);
    observer.observe(footer);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
      if (scrollFrameRef.current !== null) window.cancelAnimationFrame(scrollFrameRef.current);
    };
  }, []);

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    const top = document.getElementById("top");
    if (!top) return;

    event.preventDefault();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      top.scrollIntoView();
      return;
    }

    if (scrollFrameRef.current !== null) window.cancelAnimationFrame(scrollFrameRef.current);
    const start = window.scrollY;
    const startTime = performance.now();
    const duration = 600;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      window.scrollTo(0, start * (1 - eased));
      if (progress < 1) scrollFrameRef.current = window.requestAnimationFrame(step);
      else scrollFrameRef.current = null;
    };

    scrollFrameRef.current = window.requestAnimationFrame(step);
  };

  const groups = [
    {
      id: "explore",
      title: isArabic ? "استكشف" : "EXPLORE",
      items: navigation.explore.map((item) => ({
        label: isArabic ? item.ar : item.en,
        href: `/${locale}${item.href}`,
      })),
    },
    {
      id: "membership-links",
      title: isArabic ? "العضوية" : "MEMBERSHIP",
      items: navigation.membership.map((item) => ({
        label: isArabic ? item.ar : item.en,
        href: `/${locale}#membership`,
      })),
    },
  ];

  return (
    <footer
      aria-label={isArabic ? "تذييل الموقع" : "Site footer"}
      className={`${styles.footer} ${visible ? styles.visible : ""}`}
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      ref={footerRef}
    >
      <div className={styles.inner}>
        <div className={styles.main}>
          <section className={styles.brandColumn} aria-label={isArabic ? "عن عنان" : "About ANAN"}>
            <a className={styles.brand} href={`/${locale}#top`} aria-label={isArabic ? "عنان للاستدامة، الرئيسية" : "ANAN Sustainability, home"}>
              <span aria-hidden="true" className={styles.brandMark} />
              <span className={styles.wordmark}>
                <strong>ANAN</strong>
                <small>SUSTAINABILITY</small>
              </span>
            </a>
            <p className={styles.description}>
              {isArabic
                ? "نادي مبني حول تقدّمك. الرياض، من 5 ص إلى 1 ص."
                : "A gym built around your progress. Riyadh, open 5 AM to 1 AM."}
            </p>
            <ul className={styles.socials} aria-label={isArabic ? "منصات التواصل الاجتماعي" : "Social media"}>
              {socialPlatforms.map((platform) => (
                <li className={styles.socialItem} key={platform.icon}>
                  <span role="img" aria-label={platform.name} className={styles.socialIcon}>
                    <Image
                      alt=""
                      className={styles.lightIcon}
                      height="16"
                      src={`/images/shared/footer/${platform.icon}-light.svg`}
                      width="16"
                    />
                    <Image
                      alt=""
                      className={styles.darkIcon}
                      height="16"
                      src={`/images/shared/footer/${platform.icon}-dark.svg`}
                      width="16"
                    />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {groups.map((group) => (
            <nav aria-label={group.title} className={styles.linkColumn} data-column={group.id} key={group.id}>
              <h2>{group.title}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item.label}><a href={item.href}>{item.label}</a></li>
                ))}
              </ul>
            </nav>
          ))}

          <section className={styles.contactColumn} aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title">{isArabic ? "تواصل" : "CONTACT"}</h2>
            <address>
              <span>{isArabic ? "طريق الملك فهد، الرياض" : "King Fahd Rd, Riyadh"}</span>
              <a dir="ltr" href="tel:+966112345678">+966 11 234 5678</a>
              <a href="mailto:hello@anangym.sa">hello@anangym.sa</a>
            </address>
          </section>
        </div>

        <div className={styles.backToTopRow}>
          <a className={styles.backToTop} href={`/${locale}#top`} onClick={scrollToTop}>
            <span>{isArabic ? "للأعلى" : "Back to top"}</span>
            <span className={styles.backToTopButton} aria-hidden="true">
              <Image className={styles.lightIcon} alt="" src="/images/shared/footer/back-to-top-light.svg" width={16} height={16} />
              <Image className={styles.darkIcon} alt="" src="/images/shared/footer/back-to-top-dark.svg" width={16} height={16} />
            </span>
          </a>
        </div>

        <div className={styles.legal}>
          <p className={styles.copyright}>
            {isArabic ? "© 2026 عنان جيم. جميع الحقوق محفوظة." : "© 2026 Anan Gym. All rights reserved."}
          </p>
          <div className={styles.legalLinks} aria-label={isArabic ? "معلومات قانونية" : "Legal information"}>
            <span>{isArabic ? "سياسة الخصوصية" : "Privacy policy"}</span>
            <span>{isArabic ? "الشروط والأحكام" : "Terms and conditions"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
