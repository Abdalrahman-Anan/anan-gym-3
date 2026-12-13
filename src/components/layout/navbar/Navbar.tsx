"use client";

import { usePathname } from "@/i18n/navigation";
import { Link } from "@/i18n/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import styles from "./navbar.module.css";

type Locale = "en" | "ar";
type NavbarProps = Readonly<{ locale: Locale }>;

const navigation = [
  { key: "home", href: "#top", en: "Home", ar: "الرئيسية" },
  { key: "experience", href: "#experience", en: "Experience", ar: "التجربة" },
  { key: "challenges", href: "#challenges", en: "Challenges", ar: "التحديات" },
  { key: "rewards", href: "#rewards", en: "Rewards", ar: "المكافآت" },
  { key: "membership", href: "#membership", en: "Membership", ar: "العضوية" },
] as const;

function ThemeControl({ locale }: { locale: Locale }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      aria-label={
        locale === "ar"
          ? isDark
            ? "التبديل إلى المظهر الفاتح"
            : "التبديل إلى المظهر الداكن"
          : isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
      }
      aria-pressed={isDark}
      className={styles.themeControl}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      type="button"
    >
      <span aria-hidden="true" className={styles.themeIcon}>
        {isDark ? "☾" : "☼"}
      </span>
      <span aria-hidden="true" className={styles.themeThumb} />
    </button>
  );
}

export function Navbar({ locale }: NavbarProps) {
  const isArabic = locale === "ar";
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeKey, setActiveKey] = useState("home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const languageHref = locale === "en" ? "ar" : "en";

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuCloseRef.current?.focus();

    const manageMenuKeyboard = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", manageMenuKeyboard);
    return () => {
      window.removeEventListener("keydown", manageMenuKeyboard);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const syncActiveLink = () => {
      const hash = window.location.hash.slice(1);
      const activeItem = navigation.find((item) => item.href.slice(1) === hash);
      setActiveKey(activeItem?.key ?? "home");
    };

    window.addEventListener("hashchange", syncActiveLink);
    return () => window.removeEventListener("hashchange", syncActiveLink);
  }, []);

  const brand = (
    <Link
      aria-label={isArabic ? "أنان للاستدامة - الرئيسية" : "ANAN Sustainability home"}
      className={styles.brand}
      href="/"
      locale={locale}
      onClick={() => setMenuOpen(false)}
    >
      <span aria-hidden="true" className={styles.brandIcon} />
      <span aria-hidden="true" className={styles.brandWordmark}>
        <strong>ANAN</strong>
        <small>SUSTAINABILITY</small>
      </span>
    </Link>
  );

  const links = navigation.map((item) => {
    const isActive = item.key === activeKey && pathname === "/";
    return (
      <a
        aria-current={isActive ? (item.key === "home" ? "page" : "location") : undefined}
        className={`${styles.navLink} ${isActive ? styles.active : ""}`}
        href={item.href}
        key={item.key}
        onClick={() => {
          setActiveKey(item.key);
          setMenuOpen(false);
        }}
      >
        {isArabic ? item.ar : item.en}
      </a>
    );
  });

  const mobileOverlay = menuOpen
    ? createPortal(
        <div
          aria-label={isArabic ? "قائمة التنقل" : "Navigation menu"}
          aria-modal="true"
          className={`${styles.mobileMenu} ${styles.menuOpen}`}
          dir={isArabic ? "rtl" : "ltr"}
          id="mobile-navigation"
          ref={mobileMenuRef}
          role="dialog"
        >
          <div className={styles.mobileMenuInner}>
            <div className={styles.mobileMenuTop}>
              {brand}
              <button
                aria-label={isArabic ? "إغلاق القائمة" : "Close menu"}
                className={styles.mobileClose}
                onClick={() => setMenuOpen(false)}
                ref={menuCloseRef}
                type="button"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className={styles.mobileMenuLinks}>
              {navigation.map((item, index) => (
                <a
                  aria-current={item.key === activeKey && pathname === "/" ? "location" : undefined}
                  className={styles.mobileMenuLink}
                  href={item.href}
                  key={item.key}
                  onClick={() => {
                    setActiveKey(item.key);
                    setMenuOpen(false);
                  }}
                >
                  <span aria-hidden="true" className={styles.mobileMenuNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{isArabic ? item.ar : item.en}</span>
                </a>
              ))}
            </div>

            <div className={styles.mobileMenuBottom}>
              <MobileLevelPanel locale={locale} />
              <a className={styles.mobileJoin} href="#membership" onClick={() => setMenuOpen(false)}>
                <span>{isArabic ? "اشترك الآن" : "JOIN NOW"}</span>
                <span aria-hidden="true">{isArabic ? "←" : "→"}</span>
              </a>
              <div className={styles.mobileAuthRow}>
                <a href="#login" onClick={() => setMenuOpen(false)}>
                  {isArabic ? "دخول" : "LOG IN"}
                </a>
                <a href="#membership" onClick={() => setMenuOpen(false)}>
                  {isArabic ? "حساب جديد" : "SIGN UP"}
                </a>
              </div>
            </div>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <header className={styles.header}>
        <nav
          aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
          className={styles.navbar}
          dir={isArabic ? "rtl" : "ltr"}
        >
          {brand}
          <div className={styles.desktopLinks}>{links}</div>
          <div className={styles.actions}>
            <Link
              className={styles.localeSwitch}
              href={pathname}
              locale={languageHref}
              onClick={() => setMenuOpen(false)}
            >
              {isArabic ? "EN" : "عربي"}
            </Link>
            <ThemeControl locale={locale} />
            <a className={styles.loginLink} href="#login">
              {isArabic ? "دخول" : "Log in"}
            </a>
            <a className={styles.joinLink} href="#membership">
              {isArabic ? "اشترك الآن" : "Join now"}
            </a>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? (isArabic ? "إغلاق القائمة" : "Close menu") : isArabic ? "فتح القائمة" : "Open menu"}
              className={styles.menuButton}
              onClick={() => setMenuOpen((open) => !open)}
              ref={menuButtonRef}
              type="button"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>
      {mobileOverlay}
    </>
  );
}

function MobileLevelPanel({ locale }: { locale: Locale }) {
  const isArabic = locale === "ar";

  return (
    <div
      aria-label={isArabic ? "مستواك الحالي" : "Your current level"}
      className={styles.levelPanel}
      role="group"
    >
      <div className={styles.levelTop}>
        <span className={styles.levelBadge}>12</span>
        <span className={styles.levelName}>
          <small>{isArabic ? "المستوى 12" : "LEVEL 12"}</small>
          <strong>{isArabic ? "الزخم" : "Momentum"}</strong>
        </span>
      </div>
      <div aria-label="2,340 of 3,000 XP" className={styles.xpTrack}>
        <span />
      </div>
      <div className={styles.xpMeta}>
        <span>{isArabic ? "2,340 / 3,000 نقطة" : "2,340 / 3,000 XP"}</span>
        <span>{isArabic ? "للمستوى 13" : "to Level 13"}</span>
      </div>
    </div>
  );
}
