import { site } from '../data/site/index.js';

// Static preview: all public content ships with the app. This hook intentionally
// has no query client, API call, cache, or server dependency.
export function usePublicContent() {
  return site;
}
