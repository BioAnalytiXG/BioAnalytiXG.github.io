"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";
import { useReportWebVitals } from "next/web-vitals";

import {
  aiReferrer,
  GA_DISABLED,
  GA_MEASUREMENT_ID,
  trackWithConsent,
} from "@/lib/analytics";
import {
  CONSENT_KEY,
  readPreference,
  savePreference,
  type Consent,
} from "@/lib/cookie-preference";
import styles from "./cookie-consent.module.css";

export const COOKIE_SETTINGS_EVENT = "ba:cookie-settings";

export function CookieConsent() {
  const [allowed, setAllowed] = useState(false);
  const [open, setOpen] = useState(false);
  const banner = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const blocked = useRef(false);

  const sync = useCallback(() => {
    const preference = readPreference();
    const granted = preference?.choice === "granted";
    // Removing <Script> alone leaves automatic page views and scroll events active.
    window[GA_DISABLED] = !granted || blocked.current;
    if (!granted) {
      if (window.gtag && !blocked.current) {
        // GA can flush batches queued before opt-out even with ga-disable set.
        // Tighten this document's policy to keep those requests on the device.
        const policy = document.createElement("meta");
        policy.httpEquiv = "Content-Security-Policy";
        policy.content = "connect-src 'self'; img-src 'self' data: blob:";
        document.head.append(policy);
        blocked.current = true;
      }
      clearGaCookies();
    }
    setAllowed(granted && !blocked.current);
    if (!preference || !opener.current) setOpen(!preference);

    window.clearTimeout(timer.current);
    if (preference) {
      // A browser timeout cannot span six months. Recheck in bounded steps.
      timer.current = window.setTimeout(
        sync,
        Math.min(preference.expiresAt - Date.now(), 2_147_483_647),
      );
    }
  }, []);

  useEffect(() => {
    sync();
    const onStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_KEY || event.key === null) {
        opener.current = null;
        sync();
      }
    };
    const reopen = () => {
      opener.current = document.activeElement as HTMLElement;
      setOpen(true);
      requestAnimationFrame(() =>
        banner.current?.focus({ preventScroll: true }),
      );
    };
    window.addEventListener(COOKIE_SETTINGS_EVENT, reopen);
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(timer.current);
      window.removeEventListener(COOKIE_SETTINGS_EVENT, reopen);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [sync]);

  function choose(choice: Consent) {
    savePreference(choice);
    sync();
    setOpen(false);
    opener.current?.focus({ preventScroll: true });
    opener.current = null;
    // A CSP can only be relaxed in a fresh document. On an open form, defer
    // reactivation to the next load rather than losing a visitor's work.
    if (choice === "granted" && blocked.current && !document.forms.length) {
      window.location.reload();
    }
  }

  return (
    <>
      {allowed && <Analytics />}
      {open && (
        <div
          ref={banner}
          role="dialog"
          aria-label="Cookie consent"
          aria-describedby="cookie-description"
          tabIndex={-1}
          className={styles.banner}
        >
          <div className={styles.label}>Cookie preferences</div>
          <p id="cookie-description">
            With your permission, we use Google Analytics cookies to see which
            pages people visit and how the site performs.{" "}
            <Link href="/privacy-policy#cookies">Privacy policy</Link>
          </p>
          <div className={styles.actions}>
            <button type="button" onClick={() => choose("denied")}>
              Decline
            </button>
            <button type="button" onClick={() => choose("granted")}>
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}

const reportVitals: Parameters<typeof useReportWebVitals>[0] = ({
  name,
  value,
  rating,
}) => {
  if (document.getElementById("cookie-description")) return;
  if (name === "LCP" || name === "INP" || name === "CLS") {
    trackWithConsent("web_vital", {
      metric_name: name,
      metric_rating: rating,
      metric_value: value,
    });
  }
};

function startAnalytics() {
  // Consent may have changed while the external script was downloading.
  const preference = readPreference();
  if (window[GA_DISABLED] || preference?.choice !== "granted") return;

  window.dataLayer ??= [];
  window.gtag ??= function () {
    // Google expects an Arguments object in the data layer.
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    cookie_expires: Math.max(
      1,
      Math.floor((preference.expiresAt - Date.now()) / 1000),
    ),
    cookie_update: false,
  });
  const provider = aiReferrer(document.referrer);
  if (provider) trackWithConsent("ai_referral", { provider });
}

function Analytics() {
  useReportWebVitals(reportVitals);
  return (
    <Script
      src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
      strategy="afterInteractive"
      onReady={startAnalytics}
    />
  );
}

function clearGaCookies() {
  const host = window.location.hostname;
  const domains = [host, host.split(".").slice(-2).join(".")];
  let cookies: string;
  try {
    cookies = document.cookie;
  } catch {
    // Browsers that block all storage can also deny cookie access.
    return;
  }
  for (const raw of cookies.split(";")) {
    const name = raw.split("=")[0].trim();
    if (!/^(_ga(?:_\w+)?|_gid|_gat(?:_\w+)?)$/.test(name)) continue;
    const removal = `${name}=; Max-Age=0; Path=/`;
    document.cookie = removal;
    for (const domain of domains) {
      document.cookie = `${removal}; Domain=${domain}`;
    }
  }
}

export default CookieConsent;
