// ==UserScript==
// @name         Google Maps to Apple Maps Redirector
// @namespace    anton-googlemaps-applemaps
// @version      1.2.2.1
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Google-Maps-to-Apple-Maps-Redirector.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Google-Maps-to-Apple-Maps-Redirector.user.js
// @description  Redirect Google Maps web pages to Apple Maps on iPhone, iPad and Mac
// @author       Anton Chung Frantisak
// @match        https://www.google.com/maps/*
// @match        https://www.google.com/maps?*
// @match        https://google.com/maps/*
// @match        https://google.com/maps?*
// @match        https://maps.google.com/*
// @icon         data:image/png;base64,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
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  // maps:// opens only on Apple devices. iPads report "MacIntel" or "iPad".
  if (!/^(Mac|iPhone|iPad|iPod)/.test(navigator.platform)) return;

  function cleanText(text) {
    let value = text || "";
    try {
      value = decodeURIComponent(value.replace(/\+/g, " "));
    } catch (e) {
      value = value.replace(/\+/g, " ");
    }
    return value.replace(/\/data=.*$/i, "").replace(/\/@.*$/i, "").trim();
  }

  function appleMapsUrl(params) {
    const query = Object.entries(params)
      .filter(([, value]) => value)
      .map(([key, value]) => `${key}=${encodeURIComponent(value).replace(/%2C/g, ",")}`)
      .join("&");
    return `maps://?${query}`;
  }

  function detectTravelMode(href) {
    const text = href.toLowerCase();
    if (text.includes("/walking") || text.includes("travelmode=walking") || text.includes("!3e2")) return "w";
    if (text.includes("/transit") || text.includes("travelmode=transit") || text.includes("!3e3")) return "r";
    if (text.includes("/bicycling") || text.includes("travelmode=bicycling") || text.includes("!3e1")) return "b";
    return "d";
  }

  function parseGoogleMaps(href) {
    const url = new URL(href);
    const path = url.pathname;
    const search = url.searchParams;

    // /maps/dir/Origin/Destination
    const dirMatch = path.match(/\/maps\/dir\/([^/]*)\/([^/@?]+)/i);
    if (dirMatch) {
      return appleMapsUrl({
        saddr: cleanText(dirMatch[1]),
        daddr: cleanText(dirMatch[2]),
        dirflg: detectTravelMode(href)
      });
    }

    // ?destination=... / ?daddr=...
    const destination = search.get("destination") || search.get("daddr");
    if (destination) {
      return appleMapsUrl({
        saddr: cleanText(search.get("origin") || search.get("saddr") || ""),
        daddr: cleanText(destination),
        dirflg: detectTravelMode(href)
      });
    }

    // /maps/place/Name or /maps/search/Query
    const placeMatch = path.match(/\/maps\/(?:place|search)\/([^/@?]+)/i);
    if (placeMatch) {
      return appleMapsUrl({ q: cleanText(placeMatch[1]) });
    }

    // ?q=... / ?query=...
    const query = search.get("q") || search.get("query") || search.get("ll");
    if (query) {
      return appleMapsUrl({ q: cleanText(query) });
    }

    // /maps/@lat,lng,zoom
    const coordMatch = href.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
    if (coordMatch) {
      return appleMapsUrl({ ll: `${coordMatch[1]},${coordMatch[2]}` });
    }

    return null;
  }

  let lastTarget = null;

  function check() {
    let target;
    try {
      target = parseGoogleMaps(location.href);
    } catch (e) {
      return;
    }
    if (!target || target === lastTarget) return;
    lastTarget = target;
    location.href = target;
  }

  // Run immediately, before Google Maps loads anything.
  check();

  // Catch in-page navigation (Google Maps is a single-page app).
  for (const method of ["pushState", "replaceState"]) {
    const original = history[method];
    history[method] = function () {
      const result = original.apply(this, arguments);
      check();
      return result;
    };
  }
  window.addEventListener("popstate", check);

  // Page restored from Safari's back/forward cache: allow a fresh redirect
  // only if the user navigated to a different place in the meantime.
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) check();
  });

  // Cheap fallback in case a navigation slips past the hooks.
  setInterval(check, 300);
})();
