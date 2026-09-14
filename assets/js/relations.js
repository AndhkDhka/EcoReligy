/**
 * relations.js
 * ─────────────────────────────────────────────────────────────
 * The ONLY place relation logic between Journeys, Destinations,
 * Culinary, and Products should live. No page or component should
 * hardcode "which destinations belong to this journey" or "which
 * products are near this destination" in markup — always go through
 * a helper here.
 *
 * Every getter is guarded: an unknown/missing id never throws or
 * blanks the page. It logs a console.warn and returns a safe empty
 * value (`null`, `[]`, or `undefined`) so a bad relation degrades
 * gracefully instead of crashing the render.
 * ─────────────────────────────────────────────────────────────
 */

const Relations = (() => {
  function journeys() {
    return window.JOURNEYS || [];
  }
  function destinations() {
    return window.DESTINATIONS || [];
  }
  function culinary() {
    return window.CULINARY || [];
  }
  function products() {
    return window.PRODUCTS || [];
  }

  function getJourneyById(journeyId) {
    const found = journeys().find((j) => j.id === journeyId);
    if (!found) {
      console.warn(`[relations.js] getJourneyById: no journey with id "${journeyId}"`);
      return null;
    }
    return found;
  }

  function getDestinationById(destId) {
    const found = destinations().find((d) => d.id === destId);
    if (!found) {
      console.warn(`[relations.js] getDestinationById: no destination with id "${destId}"`);
      return null;
    }
    return found;
  }

  /** Ordered list of destination records for a journey (pilgrimage order). */
  function getDestinationsForJourney(journeyId) {
    const journey = getJourneyById(journeyId);
    if (!journey) return [];
    return (journey.destinationIds || [])
      .map((id) => {
        const d = getDestinationById(id);
        if (!d) console.warn(`[relations.js] Journey "${journeyId}" references missing destination "${id}" — skipped.`);
        return d;
      })
      .filter(Boolean);
  }

  /** Every journey that includes this destination (order preserved as authored in JOURNEYS). */
  function getJourneysForDestination(destId) {
    if (!getDestinationById(destId)) return [];
    return journeys().filter((j) => (j.destinationIds || []).includes(destId));
  }

  /**
   * RELATION AUDIT NOTE (QA item 13):
   * There are two distinct product↔destination relations in the dataset,
   * and they are NOT interchangeable:
   *
   *   A. `product.destinationId` — OWNERSHIP. The single destination this
   *      product's own detail entry is anchored to (used e.g. for the
   *      product's own "Near <destination>" link back to its home site).
   *
   *   B. `destination.nearbyProducts[]` — CURATION. An editorially chosen
   *      list of products a visitor can realistically find near that
   *      destination, independent of which destination "owns" the
   *      product. One product can be `nearbyProducts` on several
   *      destinations even though it only has one `destinationId`.
   *
   * Verified against the real dataset: e.g. "songkok" has a single
   * `destinationId`, but appears in `nearbyProducts` on five different
   * destinations. Treating A and B as the same relation would silently
   * drop those real nearby-product listings, so both are exposed as
   * separate helpers below.
   */
  function getProductsForDestination(destId) {
    if (!getDestinationById(destId)) return [];
    return products().filter((p) => p.destinationId === destId);
  }

  function getNearbyProductsForDestination(destId) {
    const dest = getDestinationById(destId);
    if (!dest) return [];
    return (dest.nearbyProducts || [])
      .map((id) => {
        const p = products().find((prod) => prod.id === id);
        if (!p) console.warn(`[relations.js] Destination "${destId}" nearbyProducts references missing product "${id}" — skipped.`);
        return p;
      })
      .filter(Boolean);
  }

  /**
   * Products "reachable" along a journey. Uses definition B (curated
   * `nearbyProducts`), not ownership — a journey should surface every
   * product a visitor could plausibly encounter walking its checkpoints,
   * not only the products anchored to those exact destinations. This
   * matches how the Map and destination page already present "nearby"
   * products to a visitor.
   */
  function getProductsForJourney(journeyId) {
    const seen = new Set();
    const out = [];
    getDestinationsForJourney(journeyId).forEach((dest) => {
      getNearbyProductsForDestination(dest.id).forEach((p) => {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          out.push(p);
        }
      });
    });
    return out;
  }

  function getCulinaryForDestination(destId) {
    if (!getDestinationById(destId)) return [];
    return culinary().filter((c) => c.destinationId === destId);
  }

  function getNearbyCulinaryForDestination(destId) {
    const dest = getDestinationById(destId);
    if (!dest) return [];
    return (dest.nearbyCulinary || [])
      .map((id) => {
        const c = culinary().find((item) => item.id === id);
        if (!c) console.warn(`[relations.js] Destination "${destId}" nearbyCulinary references missing culinary item "${id}" — skipped.`);
        return c;
      })
      .filter(Boolean);
  }

  /** Same rationale as getProductsForJourney — uses curated nearbyCulinary, not ownership. */
  function getCulinaryForJourney(journeyId) {
    const seen = new Set();
    const out = [];
    getDestinationsForJourney(journeyId).forEach((dest) => {
      getNearbyCulinaryForDestination(dest.id).forEach((c) => {
        if (!seen.has(c.id)) {
          seen.add(c.id);
          out.push(c);
        }
      });
    });
    return out;
  }

  /** Every journey a product is reachable from, derived from its destinationId. */
  function getJourneysForProduct(productId) {
    const product = products().find((p) => p.id === productId);
    if (!product) {
      console.warn(`[relations.js] getJourneysForProduct: no product with id "${productId}"`);
      return [];
    }
    return getJourneysForDestination(product.destinationId);
  }

  return {
    getJourneyById,
    getDestinationById,
    getDestinationsForJourney,
    getJourneysForDestination,
    getProductsForDestination,
    getNearbyProductsForDestination,
    getProductsForJourney,
    getCulinaryForDestination,
    getNearbyCulinaryForDestination,
    getCulinaryForJourney,
    getJourneysForProduct
  };
})();

if (typeof window !== "undefined") {
  window.Relations = Relations;
}
