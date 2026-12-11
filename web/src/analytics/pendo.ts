// Sends Pendo Track Events. The Pendo agent is loaded by the install snippet, which sets
// window.pendo. When the agent isn't loaded yet (or is blocked), events are skipped so
// tracking never breaks the app.

export type TrackEventProperties = Record<string, string | number | boolean>;

interface PendoAgent {
  track: (eventName: string, properties?: TrackEventProperties) => void;
}

declare global {
  interface Window {
    pendo?: PendoAgent;
  }
}

/** Sends a Pendo Track Event. The agent attaches the visitor and account itself. */
export function trackEvent(eventName: string, properties?: TrackEventProperties): void {
  try {
    window.pendo?.track(eventName, properties);
  } catch (e) {
    console.warn(`Pendo track event "${eventName}" failed`, e);
  }
}

/** Number of days a trip covers, counting the start and end dates. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = Math.round((Date.parse(endDate) - Date.parse(startDate)) / 86_400_000) + 1;
  return Number.isFinite(days) ? days : 0;
}
