import { SiteActions } from "../site-actions.js";

/**
 * Exposes CityGlide's cross-origin bridge actions for federated callers.
 */
export function registerActions(actions) {
  return SiteActions.registerActions(actions);
}
