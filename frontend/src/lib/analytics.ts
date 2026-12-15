"use client";

export interface AnalyticsEventPayload {
  event: string;
  category: string;
  label?: string;
  location?: string;
  destination?: string;
  timestamp: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

function emitEvent(payload: AnalyticsEventPayload): void {
  if (typeof window === "undefined") return;

  try {
    // Push to GA4 / GTM dataLayer if present
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: payload.event,
        event_category: payload.category,
        event_label: payload.label,
        event_location: payload.location,
        destination_url: payload.destination,
      });
    }

    // Call gtag directly if configured
    if (typeof window.gtag === "function") {
      window.gtag("event", payload.event, {
        event_category: payload.category,
        event_label: payload.label,
        location: payload.location,
        destination: payload.destination,
      });
    }

    // Dispatch custom DOM event for internal observers / diagnostics
    window.dispatchEvent(
      new CustomEvent("mg:analytics", {
        detail: payload,
      })
    );
  } catch {
    // Never let analytics break UI navigation
  }
}

export function trackSatGeniusImpression(location = "homepage_spotlight"): void {
  emitEvent({
    event: "sat_genius_homepage_impression",
    category: "sat_genius_ecosystem",
    label: "SAT Genius Spotlight Viewed",
    location,
    timestamp: new Date().toISOString(),
  });
}

export function trackSatGeniusCtaClick(
  label: string,
  location: string,
  destination: string
): void {
  const isOutbound = destination.startsWith("https://sat.mathematicsgeek.com");

  emitEvent({
    event: "sat_genius_cta_click",
    category: "sat_genius_ecosystem",
    label,
    location,
    destination,
    timestamp: new Date().toISOString(),
  });

  if (isOutbound) {
    emitEvent({
      event: "sat_genius_outbound_navigation",
      category: "cross_domain",
      label,
      location,
      destination,
      timestamp: new Date().toISOString(),
    });
  }
}

export function trackSatGeniusLandingVisit(): void {
  emitEvent({
    event: "sat_genius_landing_page_visit",
    category: "sat_genius_ecosystem",
    label: "SAT Genius Product Page",
    location: "/sat-genius",
    timestamp: new Date().toISOString(),
  });
}
