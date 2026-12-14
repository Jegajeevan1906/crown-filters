import { BUSINESS_CONFIG } from '../config/business';

export type ConversionEventName =
  | 'whatsapp_click'
  | 'phone_call_click'
  | 'contact_form_submit'
  | 'filter_questionnaire_complete'
  | 'brand_enquiry_click'
  | 'service_enquiry_click'
  | 'commercial_enquiry_submit'
  | 'future_launch_subscribe';

export interface ConversionEventPayload {
  label?: string;
  category?: string;
  page?: string;
  brand?: string;
  service?: string;
  source?: string;
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const EVENT_BUFFER_KEY = 'crown_filters_analytics_events_v1';

/**
 * Dispatches conversion tracking events cleanly to GA4 / GTM when configured,
 * and records non-PII diagnostic breadcrumbs locally during demo mode.
 */
export function trackConversionEvent(
  eventName: ConversionEventName,
  payload: ConversionEventPayload = {}
): void {
  const eventRecord = {
    event: eventName,
    timestamp: new Date().toISOString(),
    path: typeof window !== 'undefined' ? window.location.pathname : '/',
    measurementId: BUSINESS_CONFIG.analytics.ga4MeasurementId,
    ...payload,
  };

  if (typeof window !== 'undefined') {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(eventRecord);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, payload);
    }

    try {
      const existing = window.sessionStorage.getItem(EVENT_BUFFER_KEY);
      const parsed: unknown[] = existing ? JSON.parse(existing) : [];
      const next = [...parsed.slice(-24), eventRecord];
      window.sessionStorage.setItem(EVENT_BUFFER_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private browsing errors gracefully
    }
  }
}

