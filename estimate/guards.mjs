// Client-side guards. Pure functions.
export const LOOPBACK_HOSTS = Object.freeze(['127.0.0.1', 'localhost', '[::1]', '::1']);
export const PRODUCTION_HOSTS = Object.freeze(['deployatlas.com', 'www.deployatlas.com']);

export function isLoopbackHostname(h) {
  return typeof h === 'string' && LOOPBACK_HOSTS.includes(h.toLowerCase());
}
export function isAllowedHostname(h) { return isLoopbackHostname(h) || (typeof h === 'string' && (PRODUCTION_HOSTS.includes(h.toLowerCase()) || /\.netlify\.app$/i.test(h))); }

export function validateAddress(s) {
  if (typeof s !== 'string') return { ok: false, error: 'Address required.' };
  const t = s.trim();
  if (t.length < 3 || t.length > 200) return { ok: false, error: 'Address must be 3–200 characters.' };
  if (!/^[A-Za-z0-9 ,.#'\-/]+$/.test(t)) return { ok: false, error: 'Address may only contain letters, digits, spaces and , . # \' - /' };
  return { ok: true, address: t };
}
