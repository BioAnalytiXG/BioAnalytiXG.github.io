export const CONSENT_KEY = "ba-cookie-consent";
export type Consent = "granted" | "denied";

// Clamp to the last day of the destination month (e.g. August 31 → February 28).
export function expiresAfterSixMonths(timestamp: number) {
  const expiry = new Date(timestamp);
  const day = expiry.getUTCDate();
  expiry.setUTCMonth(expiry.getUTCMonth() + 7, 0);
  expiry.setUTCDate(Math.min(day, expiry.getUTCDate()));
  return expiry.getTime();
}

export function readPreference(): {
  choice: Consent;
  expiresAt: number;
} | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY);
    if (!raw) return null;
    // Legacy choices have no timestamp. Ask again before enabling analytics.
    const { choice, chosenAt } = JSON.parse(raw);
    const now = Date.now();
    if (
      (choice === "granted" || choice === "denied") &&
      Number.isSafeInteger(chosenAt) &&
      chosenAt <= now
    ) {
      const expiresAt = expiresAfterSixMonths(chosenAt);
      if (expiresAt > now) return { choice, expiresAt };
    }
  } catch {
    // Invalid records and blocked storage never grant permission.
  }
  return null;
}

export function savePreference(choice: Consent) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ choice, chosenAt: Date.now() }),
    );
  } catch {
    // A failed write must not leave a previous grant in place.
    try {
      localStorage.removeItem(CONSENT_KEY);
    } catch {
      // Storage is disabled.
    }
  }
}
