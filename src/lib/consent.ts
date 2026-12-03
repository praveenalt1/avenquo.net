export interface Consent { essential: true; analytics: boolean; marketing: boolean; functional: boolean; status: 'accepted' | 'denied' | 'custom'; ts: number }
const KEY = 'avenquo_consent_v1';
const DISMISS = 'avenquo_banner_dismissed';

export const getConsent = (): Consent | null => { try { const v = localStorage.getItem(KEY); return v ? JSON.parse(v) : null; } catch { return null; } };
export const saveConsent = (c: Omit<Consent, 'essential' | 'ts'>) => {
  const full: Consent = { ...c, essential: true, ts: Date.now() };
  try { localStorage.setItem(KEY, JSON.stringify(full)); sessionStorage.removeItem(DISMISS); } catch { /* storage blocked */ }
  window.dispatchEvent(new CustomEvent('avenquo:consent', { detail: full }));
  return full;
};
export const dismissForSession = () => { try { sessionStorage.setItem(DISMISS, '1'); } catch { /* noop */ } };
export const wasDismissed = () => { try { return sessionStorage.getItem(DISMISS) === '1'; } catch { return false; } };
export const openCookiePrefs = () => window.dispatchEvent(new CustomEvent('avenquo:open-cookie-prefs'));

/** Load analytics/marketing scripts ONLY from here, and only when the matching flag is true. */
export function applyConsent(c: Consent | null) {
  if (!c) return;
  // if (c.analytics) { /* inject analytics script here once a provider is chosen */ }
  // if (c.marketing) { /* inject marketing pixels here once approved */ }
}
