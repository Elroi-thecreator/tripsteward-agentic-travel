import { SiteActions } from "../site-actions.js";

/**
 * Exposes MetroPass's cross-origin bridge actions for federated callers.
 */
export function registerActions(actions) {
  return SiteActions.registerActions(actions);
}
