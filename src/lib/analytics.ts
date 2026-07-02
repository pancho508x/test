export type AnalyticsEventName =
  | 'page_view'
  | 'whatsapp_click'
  | 'phone_click'
  | 'form_submit'
  | 'carousel_interact'
  | 'video_play'
  | 'menu_toggle';

export type AnalyticsEventParams = Record<string, string | number | boolean | undefined>;

function isBrowser() {
  return typeof window !== 'undefined';
}

function hasGoogleAnalytics() {
  return isBrowser() && typeof window.gtag === 'function';
}

export function isAnalyticsEnabled(measurementId?: string) {
  return Boolean(measurementId && measurementId !== 'G-PLACEHOLDER');
}

export function initializeAnalytics(measurementId?: string) {
  if (!isAnalyticsEnabled(measurementId) || !isBrowser()) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];

  const gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };

  window.gtag = window.gtag ?? gtag;

  gtag('js', new Date());
  gtag('config', measurementId, { send_page_view: false });
}

export function trackEvent(name: AnalyticsEventName, params: AnalyticsEventParams = {}) {
  if (!hasGoogleAnalytics()) {
    return;
  }

  window.gtag?.('event', name, params);
}

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
