"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./holiday-hours.module.css";

// January 3, 2027 at 12:00 AM America/New_York (EST).
const expiresAt = Date.parse("2027-01-03T05:00:00Z");
const dismissalKey = "holiday-hours-2026-27-dismissed";

function isVisible() {
  if (Date.now() >= expiresAt) return false;
  try {
    return window.sessionStorage.getItem(dismissalKey) !== "1";
  } catch {
    return true;
  }
}

function subscribe(onChange: () => void) {
  // Check on return to the tab, and expire even if the page stays open.
  const timer = window.setInterval(onChange, 15000);
  window.addEventListener("focus", onChange);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("focus", onChange);
    document.removeEventListener("visibilitychange", onChange);
  };
}

function serverSnapshot() {
  // No dated markup is baked into a static Next.js build.
  return false;
}

export function HolidayHours() {
  const visible = useSyncExternalStore(subscribe, isVisible, serverSnapshot);
  const [dismissed, setDismissed] = useState(false);
  if (!visible || dismissed) return null;

  function dismiss() {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(dismissalKey, "1");
    } catch {
      // The current page still respects the dismissal.
    }
  }

  return (
    <aside className={styles.banner} aria-label="Holiday opening hours">
      <div className={styles.inner}>
        <div className={styles.title}>Holiday hours</div>
        <div className={styles.group}>
          <span><strong>Dec 24</strong> <span>8 AM – 2 PM</span></span>
          <span><strong>Dec 25–26</strong> <span>Closed</span></span>
        </div>
        <div className={styles.group}>
          <span><strong>Dec 31</strong> <span>8 AM – 2 PM</span></span>
          <span><strong>Jan 1–2</strong> <span>Closed</span></span>
        </div>
        <button type="button" className={styles.dismiss} onClick={dismiss} aria-label="Dismiss holiday hours">×</button>
      </div>
    </aside>
  );
}
