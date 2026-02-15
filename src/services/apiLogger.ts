/**
 * Centralized logger for Google Maps API calls.
 * Logs to console with color-coded prefixes to make it easy to
 * spot API usage and catch excessive / erroneous calls.
 */

const COLORS = {
  api: 'color: #1a73e8; font-weight: bold',  // blue  — API init
  places: 'color: #34a853; font-weight: bold',  // green — Places
  route: 'color: #fa7b17; font-weight: bold',  // orange — Directions
  map: 'color: #9334e6; font-weight: bold',  // purple — Map lifecycle
  geocode: 'color: #e37400; font-weight: bold', // amber — Geocoding
  warn: 'color: #ea4335; font-weight: bold',  // red   — warnings / errors
  reset: '',
};

let callCounts: Record<string, number> = {};

function count(key: string): number {
  callCounts[key] = (callCounts[key] || 0) + 1;
  return callCounts[key];
}

export const apiLogger = {
  /* ── API Provider ── */
  providerInit(apiKey: string) {
    const masked = apiKey.slice(0, 8) + '…' + apiKey.slice(-4);
    console.log('%c[GM:API]%c Provider initialized  key=%s', COLORS.api, COLORS.reset, masked);
  },

  /* ── Map ── */
  mapReady(center: { lat: number; lng: number }, zoom: number) {
    console.log('%c[GM:MAP]%c Map ready  center=(%s, %s) zoom=%d',
      COLORS.map, COLORS.reset, center.lat.toFixed(4), center.lng.toFixed(4), zoom);
  },

  cameraChanged(center: { lat: number; lng: number }, zoom: number) {
    // Throttle: only log every 10th call to avoid flooding
    const n = count('camera');
    if (n % 10 === 1) {
      console.log('%c[GM:MAP]%c Camera changed (#%d)  center=(%s, %s) zoom=%d',
        COLORS.map, COLORS.reset, n, center.lat.toFixed(4), center.lng.toFixed(4), zoom);
    }
  },

  /* ── Places Autocomplete ── */
  autocompleteCreated() {
    const n = count('autocomplete');
    console.log('%c[GM:PLACES]%c PlaceAutocompleteElement created (instance #%d)',
      COLORS.places, COLORS.reset, n);
  },

  placeSelected(displayName: string, location: { lat: number; lng: number }) {
    const n = count('placeSelect');
    console.log('%c[GM:PLACES]%c Place selected (#%d)  name="%s"  location=(%s, %s)',
      COLORS.places, COLORS.reset, n, displayName,
      location.lat.toFixed(4), location.lng.toFixed(4));
  },

  backendSearch(params: string[]) {
    const n = count('backendSearch');
    console.log('%c[BACKEND]%c Search (#%d)  params=[%s]',
      'color: #34a853; font-weight: bold', COLORS.reset, n, params.join(', '));
  },

  fetchFieldsCalled(fields: string[]) {
    const n = count('fetchFields');
    console.log('%c[GM:PLACES]%c fetchFields (#%d)  fields=[%s]',
      COLORS.places, COLORS.reset, n, fields.join(', '));
  },

  fetchFieldsError(error: unknown) {
    console.error('%c[GM:PLACES]%c fetchFields FAILED', COLORS.warn, COLORS.reset, error);
  },

  /* ── Directions ── */
  directionsRequested(
    origin: { lat: number; lng: number },
    destination: { lat: number; lng: number },
  ) {
    const n = count('directions');
    console.log(
      '%c[GM:ROUTE]%c Directions request (#%d)  origin=(%s, %s) → dest=(%s, %s)',
      COLORS.route, COLORS.reset, n,
      origin.lat.toFixed(4), origin.lng.toFixed(4),
      destination.lat.toFixed(4), destination.lng.toFixed(4),
    );
  },

  directionsResult(routes: number, distance?: string, duration?: string) {
    console.log(
      '%c[GM:ROUTE]%c Directions OK  routes=%d  distance=%s  duration=%s',
      COLORS.route, COLORS.reset, routes, distance ?? '?', duration ?? '?',
    );
  },

  directionsError(error: unknown) {
    console.error('%c[GM:ROUTE]%c Directions FAILED', COLORS.warn, COLORS.reset, error);
  },

  directionsCleared() {
    console.log('%c[GM:ROUTE]%c Directions cleared (no destination)',
      COLORS.route, COLORS.reset);
  },

  /* ── Center Marker ── */
  centerDragged(newPos: { lat: number; lng: number }) {
    const n = count('centerDrag');
    console.log('%c[GM:MAP]%c Center marker dragged (#%d)  → (%s, %s)',
      COLORS.map, COLORS.reset, n, newPos.lat.toFixed(4), newPos.lng.toFixed(4));
  },

  /* ── Geocoding ── */
  geocodeRequested(location: { lat: number; lng: number }, language: string) {
    const n = count('geocode');
    console.log('%c[GM:GEOCODE]%c Reverse geocode request (#%d)  location=(%s, %s)  lang=%s',
      COLORS.geocode, COLORS.reset, n, location.lat.toFixed(4), location.lng.toFixed(4), language);
  },

  geocodeResult(address: string) {
    console.log('%c[GM:GEOCODE]%c Geocode OK  address="%s"',
      COLORS.geocode, COLORS.reset, address);
  },

  geocodeError(status: string) {
    console.error('%c[GM:GEOCODE]%c Geocode FAILED  status=%s', COLORS.warn, COLORS.reset, status);
  },

  /* ── Summary ── */
  printSummary() {
    console.log('%c[GM:API]%c Call summary:', COLORS.api, COLORS.reset, { ...callCounts });
  },
};
