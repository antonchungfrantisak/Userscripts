// ==UserScript==
// @name         Instagram Feed Cleaner
// @namespace    anton-instagram-tweaks
// @version      1.0.1.1
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Instagram-Feed-Cleaner.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Instagram-Feed-Cleaner.user.js
// @description  Block double-click likes, open the Following feed, and hide unwanted home feed posts.
// @match        https://www.instagram.com/*
// @run-at       document-start
// @grant        GM_registerMenuCommand
// @grant        GM_getValue
// @grant        GM_setValue
// @icon         data:image/png;base64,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
// ==/UserScript==

// Based on Instagram Anti-Double-Click Like by Big Naturals,
// Instagram Followed Feed Automatic Selection by squabbled,
// and Remove Instagram Unfollowed Content by Jin-Cheng Guu.

(() => {
    'use strict';

    function registerToggle(settingName, menuLabel, enableFeature) {
        const isEnabled = GM_getValue(settingName, true);
        GM_registerMenuCommand(`${menuLabel} (${isEnabled ? 'on' : 'off'})`, () => {
            GM_setValue(settingName, !GM_getValue(settingName, true));
            window.location.reload();
        });

        if (isEnabled) enableFeature();
    }

    // Instagram changes pages without reloading. Chrome reports this through the
    // Navigation API; where the sandbox doesn't expose it, compare the address twice a second.
    function watchAddressChanges(handleAddressChange) {
        if (window.navigation) {
            window.navigation.addEventListener('currententrychange', handleAddressChange);
            return;
        }
        let lastAddress = window.location.href;
        window.setInterval(() => {
            if (window.location.href === lastAddress) return;
            lastAddress = window.location.href;
            handleAddressChange(null);
        }, 500);
    }

    function blockDoubleClickLikes() {
        window.addEventListener('dblclick', (event) => {
            if (event.target instanceof Element && event.target.closest('article')) {
                event.stopPropagation();
                event.preventDefault();
            }
        }, true);
    }

    function openFollowingFeed() {
        let redirectStarted = false;

        function redirectHomeToFollowing() {
            const currentAddress = new URL(window.location.href);
            if (redirectStarted || currentAddress.pathname !== '/' ||
                currentAddress.searchParams.get('variant') === 'following') return;

            currentAddress.searchParams.set('variant', 'following');
            redirectStarted = true;
            window.location.replace(currentAddress.href);
        }

        watchAddressChanges((event) => {
            if (event && event.from.url === window.location.href) return;

            // Instagram may strip the variant while initializing the Following feed.
            if (event && event.navigationType === 'replace' && window.location.pathname === '/' && event.from.url) {
                const previousAddress = new URL(event.from.url);
                if (previousAddress.pathname === '/' &&
                    previousAddress.searchParams.get('variant') === 'following') return;
            }

            queueMicrotask(redirectHomeToFollowing);
        });

        redirectHomeToFollowing();
    }

    function hideUnwantedHomeFeedPosts() {
        const hiddenArticles = new Map();
        const unwantedLabels = new Set(['Suggested for you', 'Sponsored']);
        let pendingScan;
        let observingHomeFeed = false;

        function shouldHideArticle(article) {
            const header = article.querySelector('header, [role="banner"]');
            if (!header || header.closest('article') !== article ||
                header.closest('dialog, [role="dialog"]')) return false;

            const headerButtons = header.querySelectorAll('button, [role="button"]');
            for (const button of headerButtons) {
                const buttonLabel = button.getAttribute('aria-label') || button.textContent;
                if (buttonLabel.trim() === 'Follow') return true;
            }

            const headerLabels = header.querySelectorAll('span, div, a, [aria-label]');
            for (const label of headerLabels) {
                if (unwantedLabels.has(label.textContent.trim()) ||
                    unwantedLabels.has(label.getAttribute('aria-label')?.trim())) return true;
            }

            return false;
        }

        function restoreArticleDisplay(article, previousDisplay) {
            article.style.setProperty('display', previousDisplay.value, previousDisplay.priority);
            hiddenArticles.delete(article);
        }

        function scanHomeFeed() {
            if (window.location.pathname !== '/') return;

            const articlesToHide = new Set();
            for (const article of document.querySelectorAll('main article, [role="main"] article')) {
                if (!article.parentElement.closest('article, dialog, [role="dialog"]') &&
                    shouldHideArticle(article)) {
                    articlesToHide.add(article);
                }
            }

            for (const [article, previousDisplay] of hiddenArticles) {
                if (!articlesToHide.has(article)) restoreArticleDisplay(article, previousDisplay);
            }

            for (const article of articlesToHide) {
                if (hiddenArticles.has(article)) continue;

                hiddenArticles.set(article, {
                    value: article.style.getPropertyValue('display'),
                    priority: article.style.getPropertyPriority('display'),
                });
                article.style.setProperty('display', 'none', 'important');
            }
        }

        // At most one scan every 200 ms. A debounce that restarts on every change
        // would never run while videos keep changing the page.
        function scheduleScan() {
            if (pendingScan) return;
            pendingScan = window.setTimeout(() => {
                pendingScan = undefined;
                scanHomeFeed();
            }, 200);
        }

        const feedObserver = new MutationObserver(scheduleScan);

        function updateFeedObservation() {
            const isHomeFeed = window.location.pathname === '/';
            if (isHomeFeed === observingHomeFeed) return;
            observingHomeFeed = isHomeFeed;

            if (isHomeFeed) {
                feedObserver.observe(document.body, {
                    subtree: true,
                    childList: true,
                    attributes: true,
                    attributeFilter: ['role', 'aria-label'],
                });
                scheduleScan();
            } else {
                feedObserver.disconnect();
                window.clearTimeout(pendingScan);
                pendingScan = undefined;
                for (const [article, previousDisplay] of hiddenArticles) {
                    restoreArticleDisplay(article, previousDisplay);
                }
            }
        }

        function startFeedObservation() {
            watchAddressChanges(updateFeedObservation);
            updateFeedObservation();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', startFeedObservation, { once: true });
        } else {
            startFeedObservation();
        }
    }

    registerToggle('blockDoubleClickLikes', 'Block double-click likes', blockDoubleClickLikes);
    registerToggle('openFollowingFeed', 'Open Following feed', openFollowingFeed);
    registerToggle('hideUnwantedHomeFeedPosts', 'Hide unfollowed, suggested, and sponsored posts', hideUnwantedHomeFeedPosts);
})();
