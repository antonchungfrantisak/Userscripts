// ==UserScript==
// @name         Quizlet Flashcard Exporter
// @namespace    http://tampermonkey.net/
// @version      2026-02-13
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Quizlet-Flashcard-Exporter.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Quizlet-Flashcard-Exporter.user.js
// @description  Copies Quizlet flashcards to clipboard in TSV format (attempts to load ALL cards by scrolling)
// @author       ioc, modified by Anton Chung Frantisak on 2027-01-01
// @license      AGPLv3
// @match        https://quizlet.com/*
// @icon         data:image/png;base64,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
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  // -----------------------------
  // Utilities
  // -----------------------------
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  function addButton() {
    const titleElem = document.querySelector("h1");
    if (!titleElem) return null;

    // Avoid duplicating button if script runs twice
    if (document.getElementById("tm-quizlet-copy-tsv")) return null;

    const btn = document.createElement("button");
    btn.id = "tm-quizlet-copy-tsv";
    btn.textContent = "Copy TSV";
    btn.style.marginLeft = "0.5rem";

    // Keep your original class styling if present
    ["AssemblyButtonBase", "AssemblySecondaryButton", "AssemblyButtonBase--medium", "AssemblyButtonBase--padding"].forEach(
      (c) => btn.classList.add(c)
    );

    titleElem.appendChild(btn);
    return btn;
  }

  // Try to locate the scrollable container that holds the cards list.
  // Quizlet changes DOM often; we fall back to window scrolling if we can’t find a dedicated container.
  function findScrollableContainer() {
    // Common patterns: main content area / terms list container
    const candidates = [
      document.querySelector('main'),
      document.querySelector('[role="main"]'),
      document.querySelector('[class*="SetPageTerms"]'),
      document.querySelector('[class*="TermsList"]'),
      document.scrollingElement || document.documentElement,
    ].filter(Boolean);

    // Pick first candidate that actually scrolls
    for (const el of candidates) {
      const canScroll = el.scrollHeight > el.clientHeight + 10;
      if (canScroll) return el;
    }
    // Fallback to the page scroller
    return document.scrollingElement || document.documentElement;
  }

  // Scroll to load lazy-rendered terms. Stops when no new TermText nodes appear for a bit.
  async function ensureAllCardsLoaded(statusCb) {
    const container = findScrollableContainer();
    let lastCount = 0;
    let stableTicks = 0;

    // Some pages lazy-load in chunks; this loop scrolls down repeatedly.
    for (let i = 0; i < 80; i++) {
      const count = document.querySelectorAll("span.TermText").length;

      if (statusCb) statusCb(`Loading… (${count} text nodes)`);

      if (count === lastCount) {
        stableTicks += 1;
      } else {
        stableTicks = 0;
        lastCount = count;
      }

      // If we’ve been stable for a few iterations, assume everything loaded.
      if (stableTicks >= 5) break;

      // Scroll down a “page”
      if (container === document.body || container === document.documentElement || container === document.scrollingElement) {
        window.scrollBy(0, Math.max(600, window.innerHeight * 0.9));
      } else {
        container.scrollTop += Math.max(600, container.clientHeight * 0.9);
      }

      await sleep(150);
    }

    // Nudge to bottom and back slightly (sometimes triggers last batch)
    if (statusCb) statusCb("Finalizing…");
    if (container === document.body || container === document.documentElement || container === document.scrollingElement) {
      window.scrollTo(0, document.body.scrollHeight);
      await sleep(150);
      window.scrollBy(0, -200);
    } else {
      container.scrollTop = container.scrollHeight;
      await sleep(150);
      container.scrollTop = Math.max(0, container.scrollTop - 200);
    }
    await sleep(200);
  }

  // Extract cards robustly: Quizlet often renders term/definition as separate TermText spans.
  // We keep your pairing logic, but run it AFTER scrolling and at click-time.
  function getCardsTSV() {
    const nodes = Array.from(document.querySelectorAll("span.TermText"))
      .map((n) => n.innerText.replace(/\s+/g, " ").trim())
      .filter((t) => t.length > 0);

    if (nodes.length < 2) return [];

    const out = [];
    for (let i = 0; i < nodes.length - 1; i += 2) {
      out.push(`${nodes[i]}\t${nodes[i + 1]}`);
    }
    return out;
  }

  async function copyText(btn, text) {
    // clipboard API can fail depending on permissions; provide fallback
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      } catch (e) {
        console.warn("Quizlet Flashcard Exporter:", e);
        return false;
      }
    }
  }

  // Wait until we can see some term nodes, then mount the button.
  function boot() {
    const btn = addButton();
    if (!btn) return;

    btn.addEventListener("click", async () => {
      const old = btn.textContent;

      const setStatus = (s) => (btn.textContent = s);

      setStatus("Preparing…");
      await ensureAllCardsLoaded(setStatus);

      const cards = getCardsTSV();
      if (!cards.length) {
        setStatus("No cards found");
        await sleep(800);
        btn.textContent = old;
        return;
      }

      // IMPORTANT: join with newline, not double blank lines (TSV usually wants one record per line)
      const tsv = cards.join("\n");

      const ok = await copyText(btn, tsv);
      setStatus(ok ? `Copied (${cards.length})` : "Copy failed");

      await sleep(900);
      btn.textContent = old;
    });
  }

  // Quizlet is SPA-like; DOM may not be ready on initial run.
  // Use a small observer to boot once h1 exists.
  const obs = new MutationObserver(() => {
    const h1 = document.querySelector("h1");
    if (h1 && !document.getElementById("tm-quizlet-copy-tsv")) {
      boot();
    }
  });

  obs.observe(document.documentElement, { childList: true, subtree: true });
  // Try immediately too
  if (document.readyState === "complete" || document.readyState === "interactive") boot();
  else window.addEventListener("DOMContentLoaded", boot);
})();