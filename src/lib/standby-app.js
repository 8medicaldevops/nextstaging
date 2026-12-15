// Hand-off to the Ambulance Standby booking application (the separate
// `8medical-web` Vite/React app).
//
// When VITE_STANDBY_APP_URL is set at build time (e.g. https://standby.8medical.co)
// every standby "Book Now" leaves this site and opens that app. When it is not
// set, the legacy in-site funnel under /StandBy keeps working unchanged, so a
// build without the variable behaves exactly as before.

const configured = (process.env.VITE_STANDBY_APP_URL || "").trim().replace(/\/+$/, "");

export const STANDBY_APP_URL = configured;
export const STANDBY_APP_ENABLED = configured.length > 0;

/** Routes inside the standby app (mirror ROUTES in 8medical-web/src/features/booking/steps.ts). */
export const STANDBY_APP_PATHS = {
  start: "/book/location",
  outsideNigeria: "/book/outside-nigeria",
};

/** Legacy in-site funnel entry (kept as the fallback). */
export const STANDBY_LEGACY_PATH = "/StandBy";

/** Absolute URL into the standby app (falls back to the legacy path when the app is not configured). */
export function standbyAppUrl(path = STANDBY_APP_PATHS.start) {
  if (!STANDBY_APP_ENABLED) return STANDBY_LEGACY_PATH;
  return `${STANDBY_APP_URL}${path}`;
}

/**
 * Standby booking is open when the standby app is configured, or when the legacy
 * VITE_READY_TO_LAUNCH flag is set. Otherwise callers show the "coming soon" modal.
 */
export function isStandbyBookingOpen() {
  return STANDBY_APP_ENABLED || process.env.VITE_READY_TO_LAUNCH === "Ready";
}

/**
 * Go to the standby booking flow. `navigate` is the router-compat navigate; it is
 * only used for the legacy in-site fallback. The external app needs a full page
 * load, so we use window.location there.
 */
export function goToStandbyBooking(navigate, path = STANDBY_APP_PATHS.start) {
  if (STANDBY_APP_ENABLED) {
    if (typeof window !== "undefined") window.location.assign(standbyAppUrl(path));
    return;
  }
  navigate(STANDBY_LEGACY_PATH);
}
