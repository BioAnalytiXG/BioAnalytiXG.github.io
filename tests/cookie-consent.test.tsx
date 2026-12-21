import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CookieConsent } from "@/components/cookie-consent";
import { GA_DISABLED } from "@/lib/analytics";
import {
  CONSENT_KEY,
  readPreference,
  savePreference,
} from "@/lib/cookie-preference";

import { stubPreferenceStorage } from "./preference-storage";

vi.mock("next/web-vitals", () => ({ useReportWebVitals: vi.fn() }));
vi.mock("next/script", () => ({
  default: () => <span data-testid="google-tag" />,
}));

beforeEach(stubPreferenceStorage);

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  delete window[GA_DISABLED];
});

describe("Cookie consent", () => {
  it.each(["granted", "denied"] as const)(
    "expires %s after six calendar months",
    (choice) => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date("2026-08-31T12:00:00Z"));
      savePreference(choice);
      render(<CookieConsent />);
      expect(screen.queryByRole("dialog")).toBeNull();
      const expiry = Date.parse("2027-02-28T12:00:00Z");
      expect(readPreference()).toEqual({ choice, expiresAt: expiry });
      act(() => vi.advanceTimersByTime(expiry - Date.now() - 1));
      expect(readPreference()?.choice).toBe(choice);
      act(() => vi.advanceTimersByTime(1));
      expect(readPreference()).toBeNull();
      expect(window[GA_DISABLED]).toBe(true);
      expect(screen.queryByTestId("google-tag")).toBeNull();
      expect(screen.getByRole("dialog")).toBeVisible();
    },
  );

  it.each([
    "granted",
    "denied",
    "null",
    "{}",
    "bad json",
    JSON.stringify({ choice: "granted", chosenAt: Date.now() + 86400000 }),
  ])("does not trust an invalid or undated record (%s)", (value) => {
    localStorage.setItem(CONSENT_KEY, value);
    render(<CookieConsent />);
    expect(screen.getByRole("dialog")).toBeVisible();
    expect(screen.queryByTestId("google-tag")).toBeNull();
  });

  it("disables the loaded tag and removes only analytics cookies across tabs", () => {
    render(<CookieConsent />);
    fireEvent.click(screen.getByRole("button", { name: /accept/i }));
    expect(window[GA_DISABLED]).toBe(false);
    expect(screen.getByTestId("google-tag")).toBeInTheDocument();
    document.cookie = "_ga=test; path=/";
    document.cookie = "_ga_J5QG3LXERQ=session; path=/";
    document.cookie = "other=keep; path=/";
    savePreference("denied");
    fireEvent(window, new StorageEvent("storage", { key: CONSENT_KEY }));
    expect(window[GA_DISABLED]).toBe(true);
    expect(document.cookie).toBe("other=keep");
    document.cookie = "other=; max-age=0; path=/";
    expect(screen.queryByRole("dialog")).toBeNull();
    localStorage.clear();
    fireEvent(window, new StorageEvent("storage", { key: null }));
    expect(screen.getByRole("dialog")).toBeVisible();
  });

  it("blocks buffered requests from an already loaded tag on withdrawal", () => {
    savePreference("granted");
    vi.stubGlobal("gtag", vi.fn());
    const form = document.createElement("form");
    document.body.append(form);
    render(<CookieConsent />);
    savePreference("denied");
    fireEvent(window, new StorageEvent("storage", { key: CONSENT_KEY }));
    const policy = document.head.querySelector<HTMLMetaElement>(
      'meta[http-equiv="Content-Security-Policy"]',
    );
    expect(policy?.content).toContain("connect-src 'self'");
    expect(window[GA_DISABLED]).toBe(true);
    fireEvent(window, new Event("ba:cookie-settings"));
    fireEvent.click(screen.getByRole("button", { name: /accept/i }));
    expect(readPreference()?.choice).toBe("granted");
    expect(window[GA_DISABLED]).toBe(true);
    policy?.remove();
    form.remove();
  });

  it("keeps analytics off if storage is unavailable", () => {
    vi.spyOn(localStorage, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    render(<CookieConsent />);
    fireEvent.click(screen.getByRole("button", { name: /accept/i }));
    expect(window[GA_DISABLED]).toBe(true);
    expect(screen.queryByTestId("google-tag")).toBeNull();
  });
});
