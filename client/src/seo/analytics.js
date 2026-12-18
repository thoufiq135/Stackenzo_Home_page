/**
 * Google Analytics 4 & Conversion Tracking Utilities for Stackenzo.
 *
 * Reads VITE_GA_MEASUREMENT_ID from environment variables, falling back
 * to the existing configured GA4 measurement ID if already present in index.html.
 */
const DEFAULT_GA_ID = "G-JX201PK8FK";

export function getGaMeasurementId() {
  return import.meta.env.VITE_GA_MEASUREMENT_ID || DEFAULT_GA_ID;
}

export function trackPageView(path, title) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const gaId = getGaMeasurementId();
  if (!gaId) return;

  window.gtag("config", gaId, {
    page_path: path,
    page_title: title,
  });
}

/**
 * Track qualified lead & enquiry conversions (e.g. robotics_lab_demo_enquiry,
 * contact_form_submit, workshop_registration).
 */
export function trackConversion(eventName, params = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", eventName, {
    event_category: "lead_generation",
    ...params,
  });
}
