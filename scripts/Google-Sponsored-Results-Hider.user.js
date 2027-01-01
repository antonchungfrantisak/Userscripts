// ==UserScript==
// @name         Google Sponsored Results Hider
// @namespace    personal-google-search-cleanup
// @version      1.0.1.1
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Google-Sponsored-Results-Hider.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Google-Sponsored-Results-Hider.user.js
// @icon         data:image/png;base64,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
// @description  Automatically hide sponsored results and ad blocks on Google Search.
// @author       Anton Chung Frantisak
// @license      MIT
// @include      /^https?:\/\/(?:www\.)?google\.[a-z]{2,3}(?:\.[a-z]{2})?\/search(?:[/?#]|$)/
// @noframes
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const HIDDEN_ATTRIBUTE = 'data-sponsored-result-hidden';
    const AD_SLOT_SELECTOR = [
        '#tads',
        '#tadsb',
        '[data-text-ad]',
        '[data-ta-slot]',
        '[data-pla-slot]'
    ].join(', ');
    const RESULT_SELECTOR = [
        '.uEierd',
        '.MjjYud',
        '.mnr-c',
        '[data-rpos]',
        '[data-snhf]'
    ].join(', ');
    const SPONSORED_LABELS = new Set([
        'ad',
        'ads',
        'sponsored',
        'sponsored links',
        'anzeige',
        'anzeigen',
        'gesponsert'
    ]);

    let pendingScan = false;
    const scanRoots = new Set();

    installAdSlotStyles();
    scheduleScan(document);

    const observer = new MutationObserver(function (mutations) {
        mutations.forEach(function (mutation) {
            mutation.addedNodes.forEach(function (node) {
                if (node.nodeType === Node.ELEMENT_NODE) {
                    scheduleScan(node);
                }
            });
        });
    });

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    function installAdSlotStyles() {
        const style = document.createElement('style');
        style.textContent = [
            AD_SLOT_SELECTOR,
            '[' + HIDDEN_ATTRIBUTE + ']'
        ].join(', ') + ' { display: none !important; }';
        document.documentElement.appendChild(style);
    }

    function scheduleScan(root) {
        scanRoots.add(root);
        if (pendingScan) return;

        pendingScan = true;
        requestAnimationFrame(function () {
            pendingScan = false;
            scanRoots.forEach(scanForSponsoredLabels);
            scanRoots.clear();
        });
    }

    function scanForSponsoredLabels(root) {
        const labels = [];

        if (root.nodeType === Node.ELEMENT_NODE && isSponsoredLabel(root)) {
            labels.push(root);
        }

        if (root.querySelectorAll) {
            root.querySelectorAll('span, [role="heading"], [aria-label]').forEach(function (element) {
                if (isSponsoredLabel(element)) {
                    labels.push(element);
                }
            });
        }

        labels.forEach(function (label) {
            const result = findSponsoredResult(label);
            if (result) {
                result.setAttribute(HIDDEN_ATTRIBUTE, '');
            }
        });
    }

    function isSponsoredLabel(element) {
        if (element.childElementCount > 1) return false;

        const label = normalizeLabel(element.getAttribute('aria-label') || element.textContent);
        return SPONSORED_LABELS.has(label);
    }

    function normalizeLabel(value) {
        return String(value || '')
            .replace(/\s+/g, ' ')
            .replace(/[:：]$/, '')
            .trim()
            .toLowerCase();
    }

    function findSponsoredResult(label) {
        const knownAdSlot = label.closest(AD_SLOT_SELECTOR);
        if (knownAdSlot) return knownAdSlot;

        const knownResult = label.closest(RESULT_SELECTOR);
        if (knownResult && knownResult.querySelector('a[href]')) {
            return knownResult;
        }

        const searchArea = label.closest('#search, #rso');
        if (!searchArea) return null;

        let element = label.parentElement;
        while (element && element !== searchArea) {
            if (element.querySelector('a[href]') && element.querySelector('h3, [role="heading"]')) {
                return element;
            }
            element = element.parentElement;
        }

        return null;
    }
}());
