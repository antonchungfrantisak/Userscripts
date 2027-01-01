// ==UserScript==
// @name            LinkedIn Feed Cleaner
// @namespace       https://github.com/Hogwai/LinkedinSponsorBlock/
// @version         1.2.10.2
// @icon            data:image/png;base64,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
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/linkedin-feed-cleaner.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/linkedin-feed-cleaner.user.js
// @description:en  Remove sponsored posts, suggestions, and partner content on linkedin.com
// @description:fr  Supprime les publications sponsorisées, les suggestions et le contenu en partenariat sur linkedin.com
// @author          Hogwai
// @include         *://*.linkedin.*
// @include         *://*.linkedin.*/feed/*
// @grant           GM_xmlhttpRequest
// @grant           unsafeWindow
// @grant           GM_registerMenuCommand
// @grant           GM_getValue
// @grant           GM_setValue
// @connect         raw.githubusercontent.com
// @noframes
// @license         MIT
// @description Remove sponsored posts, suggestions, and partner content on linkedin.com
// ==/UserScript==

/*
MIT License

Copyright (c) 2025 Hogwai

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/

(function () {
    'use strict';

    const __VERSION__ = '1.2.10';

    const logger = {
        enabled: false,
        _startupMessageShown: false,
        _idleCallbackId: null,
        buffer: [],
        scheduled: false,

        setEnabled(value) {
            this.enabled = value;
            if (!value) {
                // Clear pending buffered logs
                if (this._idleCallbackId !== null) {
                    cancelIdleCallback(this._idleCallbackId);
                    this._idleCallbackId = null;
                }
                this.buffer = [];
                this.scheduled = false;

                // Show startup message once
                if (!this._startupMessageShown) {
                    this._startupMessageShown = true;
                    console.log('[LinkedinSponsorBlock] Logging is disabled. Enable it from the settings to see logs.');
                }
            }
        },

        log(message) {
            if (!this.enabled) return;
            this.buffer.push(message);
            if (!this.scheduled) {
                this.scheduled = true;
                this._idleCallbackId = requestIdleCallback(() => {
                    console.groupCollapsed(`[LinkedinSponsorBlock] ${this.buffer.length} hidden`);
                    this.buffer.forEach(msg => console.debug(msg));
                    console.groupEnd();
                    this.buffer = [];
                    this.scheduled = false;
                    this._idleCallbackId = null;
                }, { timeout: 1000 });
            }
        },

        info(message) {
            if (!this.enabled) return;
            console.log(`[LinkedinSponsorBlock] ${message}`);
        }
    };

    const SHARED_KEYWORDS = {
        sponsored: new Set([
            'Post sponsorisé',       // FRENCH
            'Sponsorisé',            // FRENCH
            'Sponsorisé par',        // FRENCH
            'Sponsorisé • Partenariat avec', // FRENCH
            'En partenariat avec',   // FRENCH
            'Promu(e) par',          // FRENCH
            'Promues',               // FRENCH
            'Promoted',              // ENGLISH
            'Anzeige',               // GERMAN
            'Gesponsert',            // GERMAN
            'Promocionado',          // SPANISH
            'Promovida',             // PORTUGUESE
            'الترويج',               // ARABIC
            'Post sponsorizzato',    // ITALIAN
            'Promosso da',           // ITALIAN
            'Promosso',              // ITALIAN
            'প্রমোটেড',              // BANGLA
            'Propagováno',           // CZECH
            'Propagace',             // CZECH
            'Promoveret',            // DANISH
            'Προωθημένη',            // GREEK
            'تبلیغ‌شده',             // PERSIAN
            'Mainostettu',           // FINNISH
            'प्रमोट किया गया',       // HINDI
            'Kiemelt',               // HUNGARIAN
            'Dipromosikan',          // INDONESIAN / MALAYSIAN
            'ממומן',                 // HEBREW
            'プロモーション',          // JAPANESE
            '광고',                  // KOREAN
            '주최:',                 // KOREAN
            'प्रमोट केले',           // MARATHI
            'Gepromoot',             // DUTCH
            'Promotert',             // NORWEGIAN
            'ਪ੍ਰੋਮੋਟ ਕੀਤਾ ਗਿਆ',     // PUNJABI
            'ਪ੍ਰੋਮੋਟ ਕੀਤਾ',          // PUNJABI
            'Treść promowana',       // POLISH
            'Promowane',             // POLISH
            'Promovido',             // PORTUGUESE
            'Promovat',              // ROMANIAN
            'Продвигается',          // RUSSIAN
            'Marknadsfört',          // SWEDISH
            'ప్రమోట్ చేయబడింది',     // TELUGU
            'ได้รับการโปรโมท',        // THAI
            'Nai-promote',           // TAGALOG
            'Öne çıkarılan içerik',  // TURKISH
            'Tanıtılan içerik',      // TURKISH
            'Просувається',          // UKRAINIAN
            'Được quảng bá',         // VIETNAMESE
            '广告',                  // CHINESE (SIMPLIFIED)
            '推广',                  // CHINESE (SIMPLIFIED)
            '促銷內容',              // CHINESE (TRADITIONAL)
            '贊助',                  // CHINESE (TRADITIONAL)
        ].map(t => t.toLowerCase())),
        suggested: new Set([
            'Suggestions', // FRENCH
            'Suggested',  // ENGLISH
            'Vorgeschlagen',  // GERMAN
            'Sugerencias', // SPANISH
            'Sugestões' // PORTUGUESE
        ].map(t => t.toLowerCase())),
        recommended: new Set([
            'Recommended for you',      // ENGLISH
            'Recommandé pour vous',     // FRENCH
            'Te recomendamos',          // SPANISH
            'Recomendações para você',  // PORTUGUESE
            'Für Sie empfohlen',        // GERMAN
            'Consigliato per te',       // ITALIAN
            'आपके लिए सुझाव',           // HINDI
            'مقترح لك',                // ARABIC
            '为您推荐',                 // CHINESE (SIMPLIFIED)
            '精選內容',                 // CHINESE (TRADITIONAL)
            'おすすめのコース',          // JAPANESE
            'Рекомендуем для вас',      // RUSSIAN
            'Polecane dla Ciebie',      // POLISH
            '맞춤 추천',                 // KOREAN
            '추천됨',                   // KOREAN
            'Рекомендовані для вас',    // UKRAINIAN
            'Aanbevolen voor u',        // DUTCH
            'Doporučeno pro vás',       // CZECH
            'Sizin için önerilenler',    // TURKISH
            'আপনার জন্য সুপারিশকৃত',       // BENGALI
            'Anbefalet til dig',         // DANISH
            'Προτεινόμενα για εσάς',     // GREEK
            'توصیه‌شده برای شما',        // PERSIAN
            'Suositellut sinulle',       // FINNISH
            'Önnek javasolt',            // HUNGARIAN
            'Rekomendasi untuk Anda',    // INDONESIAN
            'מומלצים עבורך',             // HEBREW
            'तुमच्यासाठी शिफारस केलेले',    // MARATHI
            'Dicadangkan untuk anda',    // MALAY
            'Anbefalt for deg',          // NORWEGIAN
            'ਤੁਹਾਡੇ ਲਈ ਸਿਫ਼ਾਰਸ਼ੀ',        // PUNJABI
            'Recomandat pentru dvs.',     // ROMANIAN
            'Rekommenderat för dig',      // SWEDISH
            'మీ కోసం సిఫార్సు చేయబడినవి',  // TELUGU
            'แนะนำสำหรับคุณ',              // THAI
            'Inirerekomenda para sa iyo', // TAGALOG
            'Đề xuất cho bạn',           // VIETNAMESE
        ].map(t => t.toLowerCase()))
    };

    const CONFIG = {
        ATTRIBUTES: {
            SCANNED: 'data-sponsor-scanned'
        },
        DELAYS: {
            OBSERVER_RETRY: 32,
            MAX_OBSERVER_RETRIES: 15},
        SELECTORS: {
            POST_CONTAINERS: [
                'div[data-display-contents="true"]',
                '.ember-view.occludable-update',
                '[class*="ember-view"][class*="occludable-update"]',
                'div[class*="feed-shared-update-v2"][id*="ember"]',
                'article[data-id="main-feed-card"]',
                'div[data-view-tracking-scope*=\'transporterKeys":["sponsored"]\']',
                'div[data-view-tracking-scope*=\'transporterKeys":["default"]\']',
                'li.feed-item'
            ],
            FEED_WRAPPER: {
                mobile: 'ol.feed-container',
                desktop: '[class*="scaffold-finite-scroll"][class*="scaffold-finite-scroll--infinite"]',
                newFeed: '[data-testid="mainFeed"]'
            }
        },
        DETECTION: {
            SPONSORED: {
                keywordMatch: {
                    selectors: ['p[componentkey]'],
                    keywords: SHARED_KEYWORDS.sponsored
                },
                childSelectors: ['article[data-sponsored-tracking-url]']
            },
            SUGGESTED: {
                // Desktop: keywords matched against text content of child elements
                keywordMatch: {
                    selectors: ['p[componentkey]'],
                    keywords: SHARED_KEYWORDS.suggested
                },
                // Mobile: child element selectors indicating suggested content
                childSelectors: ['p[data-test-id="main-feed-card__header"]']
            },
            RECOMMENDED: {
                // Desktop: keywords matched against text content of child elements
                keywordMatch: {
                    selectors: ['p[componentkey]'],
                    keywords: SHARED_KEYWORDS.recommended
                },
                childSelectors: []
            }
        },
        REVIEW_URLS: {
            userscript: 'https://greasyfork.org/fr/scripts/546877-linkedin-sponsor-block/feedback'
        },
        GITHUB_URL: 'https://github.com/Hogwai/LinkedinSponsorBlock',
        FEEDBACK_URL: 'https://tally.so/r/QKrO28',
        REVIEW_THRESHOLD_DAYS: 7
    };

    const PROFILES = {
        modern: {
            feedWrapper: {
                newFeed: '[data-testid="mainFeed"]',
                desktop: '[class*="scaffold-finite-scroll"][class*="scaffold-finite-scroll--infinite"]',
                mobile: 'ol.feed-container'
            },
            postContainers: [
                'div[data-display-contents="true"]',
                '.ember-view.occludable-update',
                '[class*="ember-view"][class*="occludable-update"]',
                'div[class*="feed-shared-update-v2"][id*="ember"]',
                'article[data-id="main-feed-card"]',
                'div[data-view-tracking-scope*=\'transporterKeys":["sponsored"]\']',
                'div[data-view-tracking-scope*=\'transporterKeys":["default"]\']',
                'li.feed-item'
            ],
            detection: {
                sponsored: {
                    keywordSelectors: ['p[componentkey]'],
                    childSelectors: ['article[data-sponsored-tracking-url]']
                },
                suggested: {
                    keywordSelectors: ['p[componentkey]'],
                    childSelectors: ['p[data-test-id="main-feed-card__header"]']
                },
                recommended: {
                    keywordSelectors: ['p[componentkey]'],
                    childSelectors: []
                }
            }
        },
        legacy: {
            feedWrapper: {
                newFeed: '[data-testid="mainFeed"]',
                desktop: '[class*="scaffold-finite-scroll"][class*="scaffold-finite-scroll--infinite"]',
                mobile: 'ol.feed-container'
            },
            postContainers: [
                'div[data-display-contents="true"]',
                '.ember-view.occludable-update',
                '[class*="ember-view"][class*="occludable-update"]',
                'div[class*="feed-shared-update-v2"][id*="ember"]',
                'article[data-id="main-feed-card"]',
                'div[data-view-tracking-scope*=\'transporterKeys":["sponsored"]\']',
                'div[data-view-tracking-scope*=\'transporterKeys":["default"]\']',
                'li.feed-item'
            ],
            detection: {
                sponsored: {
                    keywordSelectors: [
                        'span[aria-hidden="true"]:not([class]):not([id])',
                        'span.text-color-text-low-emphasis'
                    ],
                    childSelectors: []
                },
                suggested: {
                    keywordSelectors: ['span.update-components-header__text-view'],
                    childSelectors: []
                },
                recommended: {
                    keywordSelectors: ['span.update-components-header__text-view'],
                    childSelectors: []
                }
            }
        }
    };

    function applyLayout(profileName) {
        const profile = PROFILES[profileName];
        if (!profile) {
            console.warn(`[LinkedinSponsorBlock] Unknown layout profile: ${profileName}`);
            return false;
        }

        CONFIG.SELECTORS.POST_CONTAINERS = profile.postContainers;
        CONFIG.SELECTORS.FEED_WRAPPER = profile.feedWrapper;

        for (const cat of ['sponsored', 'suggested', 'recommended']) {
            const src = profile.detection[cat];
            const dest = CONFIG.DETECTION[cat.toUpperCase()];
            dest.keywordMatch.selectors = src.keywordSelectors;
            dest.keywordMatch.keywords = SHARED_KEYWORDS[cat];
            dest.childSelectors = src.childSelectors;
        }

        logger.info(`Layout profile applied: ${profileName}`);
        return true;
    }

    function matchesByKeyword(post, detection) {
        const { keywordMatch, childSelectors } = detection;
        const candidates = keywordMatch.selectors.flatMap(sel =>
            Array.from(post.querySelectorAll(sel))
        );
        if (candidates.some(el => {
            const text = el.textContent.trim().toLowerCase();
            if (keywordMatch.keywords.has(text)) return true;
            // Fallback: check direct text nodes (handles "Sponsorisé par <a>Company</a>")
            const directText = Array.from(el.childNodes)
                .filter(n => n.nodeType === Node.TEXT_NODE)
                .map(n => n.textContent.trim().toLowerCase())
                .filter(t => t.length > 0);
            return directText.some(t => keywordMatch.keywords.has(t));
        })) {
            return true;
        }
        return childSelectors.some(sel => post.querySelector(sel));
    }

    function isSponsored(post) { return matchesByKeyword(post, CONFIG.DETECTION.SPONSORED); }
    function isSuggested(post) { return matchesByKeyword(post, CONFIG.DETECTION.SUGGESTED); }
    function isRecommended(post) { return matchesByKeyword(post, CONFIG.DETECTION.RECOMMENDED); }

    function getUnscannedPosts(root) {
        const selector = CONFIG.SELECTORS.POST_CONTAINERS
            .map(s => `${s}:not([${CONFIG.ATTRIBUTES.SCANNED}])`)
            .join(',');
        let posts = [];
        if (root.matches?.(selector)) {
            posts.push(root);
        }
        posts.push(...root.querySelectorAll(selector));

        // Only first level elements (posts)
        posts = posts.filter(post => !post.parentElement?.closest(CONFIG.SELECTORS.POST_CONTAINERS.join(',')));

        const groups = {
            sponsored: [],
            suggested: [],
            recommended: [],
            content: [],
        };

        posts.forEach(post => {
            if (isSponsored(post)) {
                groups.sponsored.push(post);
            } else if (isSuggested(post)) {
                groups.suggested.push(post);
            } else if (isRecommended(post)) {
                groups.recommended.push(post);
            }
        });

        return groups;
    }

    const STORAGE_KEY = 'lsb_remote_config';
    const SUPPORTED_VERSION = 2;
    const CATEGORIES = ['sponsored', 'suggested', 'recommended'];

    // Module-level state for deferred merge
    let storedRemoteConfig = null;
    let activeProfileName = null;

    function isNonEmptyString(v) {
        return typeof v === 'string' && v.length > 0;
    }

    function isArrayOfStrings(v, allowEmpty = false) {
        return Array.isArray(v) && (allowEmpty || v.length > 0) && v.every(item => typeof item === 'string');
    }

    function isValidSelector(s) {
        try { document.querySelector(s); return true; } catch { return false; }
    }

    function isValidFeedWrapperValue(v) {
        return v === null || (isNonEmptyString(v) && isValidSelector(v));
    }

    function isValidProfile(profile) {
        if (!profile) return false;

        const fw = profile.feedWrapper;
        if (!fw) return false;
        if (!isValidFeedWrapperValue(fw.mobile)) return false;
        if (!isValidFeedWrapperValue(fw.desktop)) return false;
        if (!isValidFeedWrapperValue(fw.newFeed)) return false;

        if (!isArrayOfStrings(profile.postContainers)) return false;
        if (!profile.postContainers.every(isValidSelector)) return false;

        const det = profile.detection;
        if (!det) return false;

        for (const cat of CATEGORIES) {
            const entry = det[cat];
            if (!entry) return false;
            if (!isArrayOfStrings(entry.keywordSelectors)) return false;
            if (!entry.keywordSelectors.every(isValidSelector)) return false;
            if (!isArrayOfStrings(entry.keywords)) return false;
            if (!isArrayOfStrings(entry.childSelectors, true)) return false;
            if (!entry.childSelectors.every(isValidSelector)) return false;
        }

        return true;
    }

    function isValid(config) {
        if (!config || config.version !== SUPPORTED_VERSION) return false;
        if (!config.profiles || typeof config.profiles !== 'object') return false;

        for (const key of Object.keys(config.profiles)) {
            if (!isValidProfile(config.profiles[key])) return false;
        }

        return Object.keys(config.profiles).length > 0;
    }

    function mergeProfile(remote, profileName) {
        const profile = remote.profiles[profileName];
        if (!profile) return;

        CONFIG.SELECTORS.POST_CONTAINERS = profile.postContainers;
        CONFIG.SELECTORS.FEED_WRAPPER = {
            mobile: profile.feedWrapper.mobile,
            desktop: profile.feedWrapper.desktop,
            newFeed: profile.feedWrapper.newFeed
        };

        for (const cat of CATEGORIES) {
            const src = profile.detection[cat];
            const dest = CONFIG.DETECTION[cat.toUpperCase()];
            dest.keywordMatch.selectors = src.keywordSelectors;
            dest.keywordMatch.keywords = new Set(src.keywords);
            dest.childSelectors = src.childSelectors;
        }
    }

    function applyRemoteOverrides(profileName) {
        activeProfileName = profileName;
        if (storedRemoteConfig && isValid(storedRemoteConfig)) {
            mergeProfile(storedRemoteConfig, profileName);
            logger.info(`Remote config applied for profile: ${profileName}`);
        }
    }

    async function fetchRemoteConfig(storage, fetcher) {
        try {
            const remote = await fetcher();
            if (!remote || !isValid(remote)) return;
            storedRemoteConfig = remote;
            if (activeProfileName) {
                mergeProfile(remote, activeProfileName);
            }
            await storage.set(STORAGE_KEY, remote);
            logger.info('Remote config fetched and applied');
        } catch {
            // Network error, parse error, or storage error — silent fallback
        }
    }

    async function applyRemoteConfig(storage, fetcher) {
        // Phase 1: load cached config into memory (do NOT merge — layout not detected yet)
        try {
            const cached = await storage.get(STORAGE_KEY);
            if (isValid(cached)) {
                storedRemoteConfig = cached;
            }
        } catch {
            // Cache read failed — continue with embedded config
        }

        // Phase 2: fetch fresh config in background (fire-and-forget)
        fetchRemoteConfig(storage, fetcher);
    }

    const LAYOUT_MARKERS = [
        { name: 'modern', selectors: ['body[data-rehydrated]'] },
        { name: 'legacy', selectors: ['body.ember-application'] }
    ];

    function detectLayout() {
        for (const { name, selectors } of LAYOUT_MARKERS) {
            if (selectors.some(s => document.querySelector(s))) {
                return name;
            }
        }
        return null;
    }

    function findFeedWrapper(profile) {
        const wrappers = profile.feedWrapper;
        for (const key of ['newFeed', 'mobile', 'desktop']) {
            if (wrappers[key]) {
                const el = document.querySelector(wrappers[key]);
                if (el) return el;
            }
        }
        return null;
    }

    function createObserver(scanFn, state) {
        let retryCount = 0;
        let layoutApplied = false;

        function findFeed() {
            if (!layoutApplied) {
                const layoutName = detectLayout();
                if (layoutName) {
                    if (applyLayout(layoutName)) {
                        applyRemoteOverrides(layoutName);
                        layoutApplied = true;
                    }
                }
            }

            const { FEED_WRAPPER } = CONFIG.SELECTORS;
            return findFeedWrapper({ feedWrapper: FEED_WRAPPER });
        }

        function connect(root) {
            let debounceTimeout = null;

            state.observer = new MutationObserver(mutations => {
                let hasNewElement = false;

                for (const m of mutations) {
                    for (const node of m.addedNodes) {
                        if (node.nodeType === Node.ELEMENT_NODE) {
                            hasNewElement = true;
                            break;
                        }
                    }
                    if (hasNewElement) break;
                }

                if (!hasNewElement) return;

                clearTimeout(debounceTimeout);
                debounceTimeout = setTimeout(() => {
                    scanFn(document);
                }, CONFIG.DELAYS.OBSERVER_RETRY);
            });

            state.observer.observe(document.body, {
                childList: true,
                subtree: true
            });

            state.isObserverConnected = true;
            retryCount = 0;
            scanFn(root);
        }

        function start() {
            if (state.isObserverConnected) return;

            const feed = findFeed();

            if (feed) {
                connect(feed);
                return;
            }

            if (retryCount < CONFIG.DELAYS.MAX_OBSERVER_RETRIES) {
                retryCount++;
                setTimeout(start, CONFIG.DELAYS.OBSERVER_RETRY);
                return;
            }

            // Feed wrapper not found after retries, start anyway with document
            connect(document);
        }

        function stop() {
            if (state.observer) {
                state.observer.disconnect();
                state.observer = null;
                state.isObserverConnected = false;
            }
        }

        return { start, stop };
    }

    function isFeedPage() {
        const path = location.pathname;
        return path === '/' || path.startsWith('/feed') || path.startsWith('/preload');
    }

    function createPageManager(state, observer, resetFn) {
        function handleUrlChange() {
            const wasFeedPage = state.isCurrentlyFeedPage;
            state.isCurrentlyFeedPage = isFeedPage();
            if (state.isCurrentlyFeedPage === wasFeedPage) return;
            observer.stop();
            if (state.isCurrentlyFeedPage) {
                resetFn();
                observer.start();
            }
        }

        return { handleUrlChange };
    }

    /**
     * Settings keys and default values shared between extension and userscript
     */

    const SETTINGS_KEYS = {
        ENABLED: 'enabled',
        DISCREET: 'discreet',
        FILTER_PROMOTED: 'filterPromoted',
        FILTER_SUGGESTED: 'filterSuggested',
        FILTER_RECOMMENDED: 'filterRecommended',
        LANGUAGE: 'language',
        POSITION: 'position',
        TOTAL_PROMOTED_BLOCKED: 'totalPromotedBlocked',
        TOTAL_SUGGESTED_BLOCKED: 'totalSuggestedBlocked',
        INSTALL_DATE: 'installDate',
        REVIEW_BANNER_DISMISSED: 'reviewBannerDismissed',
        LOGGING: 'logging'
    };

    const DEFAULT_SETTINGS = {
        [SETTINGS_KEYS.ENABLED]: true,
        [SETTINGS_KEYS.DISCREET]: false,
        [SETTINGS_KEYS.FILTER_PROMOTED]: true,
        [SETTINGS_KEYS.FILTER_SUGGESTED]: true,
        [SETTINGS_KEYS.FILTER_RECOMMENDED]: true,
        [SETTINGS_KEYS.LANGUAGE]: 'en',
        [SETTINGS_KEYS.POSITION]: 'br',
        [SETTINGS_KEYS.TOTAL_PROMOTED_BLOCKED]: 0,
        [SETTINGS_KEYS.TOTAL_SUGGESTED_BLOCKED]: 0,
        [SETTINGS_KEYS.INSTALL_DATE]: 0,
        [SETTINGS_KEYS.REVIEW_BANNER_DISMISSED]: false,
        [SETTINGS_KEYS.LOGGING]: false
    };

    const LANGUAGES = ['en', 'fr', 'es', 'pt', 'de', 'it', 'hi', 'ar', 'zh', 'ja'];

    function detectLanguage() {
        const locale = (navigator.language || 'en').toLowerCase().split('-')[0];
        return LANGUAGES.includes(locale) ? locale : 'en';
    }

    const POSITIONS = {
        BOTTOM_RIGHT: 'br',
        BOTTOM_LEFT: 'bl',
        TOP_RIGHT: 'tr',
        TOP_LEFT: 'tl'
    };

    const TRANSLATIONS = {
        en: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Enabled',
            discreetMode: 'Discreet mode',
            extensionEnabled: 'Extension enabled',
            extensionDisabled: 'Extension disabled',
            extensionDisabledBanner: 'Extension is disabled',
            enableExtension: 'Enable extension',
            blockPromotedPosts: 'Block promoted posts',
            blockSuggestedPosts: 'Block suggested posts',
            blockRecommendedPosts: 'Block "Recommended for you"',
            blockedPromotedPosts: 'blocked promoted posts',
            blockedSuggestedPosts: 'blocked suggested posts',
            promotedBlocked: 'promoted blocked',
            suggestedBlocked: 'suggested blocked',
            filterOptions: 'Filter options',
            scanNow: 'Scan now',
            scanning: 'Scanning...',
            noPostsFound: 'No posts found',
            postsHidden: 'hidden',
            promotedLabel: 'promoted',
            suggestedLabel: 'suggested',
            notOnLinkedin: 'You are not on Linkedin',
            error: 'Error',
            countersReset: 'Counters have been reset',
            language: 'Language',
            settingsTitle: 'Settings',
            extensionSettings: 'Extension',
            languageSettings: 'Language Settings',
            counterSettings: 'Counter Settings',
            resetCountersDescription: 'Reset all counters to zero. This action cannot be undone.',
            resetCounters: 'Reset Counters',
            confirmReset: 'Reset counters?',
            yes: 'Yes',
            no: 'No',
            supportTitle: 'Support',
            supportDescription: 'This project is free and open-source. A review or a star encourages me to keep improving it!',
            leaveReview: 'Leave a review',
            githubRepo: 'GitHub',
            reportIssue: 'Report an issue',
            reviewBanner: 'Enjoying the extension?',
            reviewBannerUserscript: 'Enjoying the userscript?',
            dismiss: 'Dismiss',
            madeBy: 'Made by',
            logging: 'Enable logging'
        },
        fr: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Activé',
            discreetMode: 'Mode discret',
            extensionEnabled: 'Extension activée',
            extensionDisabled: 'Extension désactivée',
            extensionDisabledBanner: 'L\'extension est désactivée',
            enableExtension: 'Activer l\'extension',
            blockPromotedPosts: 'Bloquer les posts sponsorisés',
            blockSuggestedPosts: 'Bloquer les posts suggérés',
            blockRecommendedPosts: 'Bloquer "Recommandé pour vous"',
            blockedPromotedPosts: 'posts promotionnels bloqués',
            blockedSuggestedPosts: 'posts suggérés bloqués',
            promotedBlocked: 'promotionnels bloqués',
            suggestedBlocked: 'suggérés bloqués',
            filterOptions: 'Options de filtrage',
            scanNow: 'Analyser maintenant',
            scanning: 'Analyse en cours...',
            noPostsFound: 'Aucun post trouvé',
            postsHidden: 'masqués',
            promotedLabel: 'promotionnels',
            suggestedLabel: 'suggérés',
            notOnLinkedin: 'Vous n\'êtes pas sur Linkedin',
            error: 'Erreur',
            countersReset: 'Les compteurs ont été réinitialisés',
            language: 'Langue',
            settingsTitle: 'Paramètres',
            extensionSettings: 'Extension',
            languageSettings: 'Paramètres de langue',
            counterSettings: 'Paramètres des compteurs',
            resetCountersDescription: 'Réinitialiser tous les compteurs à zéro. Cette action est irréversible.',
            resetCounters: 'Réinitialiser les compteurs',
            confirmReset: 'Réinitialiser ?',
            yes: 'Oui',
            no: 'Non',
            supportTitle: 'Soutenir',
            supportDescription: 'Ce projet est gratuit et open-source. Un avis ou une étoile m\'encourage à continuer de l\'améliorer !',
            leaveReview: 'Laisser un avis',
            githubRepo: 'GitHub',
            reportIssue: 'Signaler un problème',
            reviewBanner: 'Vous aimez l\'extension ?',
            reviewBannerUserscript: 'Vous aimez le userscript ?',
            dismiss: 'Masquer',
            madeBy: 'Créé par',
            logging: 'Activer les logs'
        },
        es: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Activado',
            discreetMode: 'Modo discreto',
            extensionEnabled: 'Extensión activada',
            extensionDisabled: 'Extensión desactivada',
            extensionDisabledBanner: 'La extensión está desactivada',
            enableExtension: 'Activar extensión',
            blockPromotedPosts: 'Bloquear publicaciones promocionadas',
            blockSuggestedPosts: 'Bloquear publicaciones sugeridas',
            blockRecommendedPosts: 'Bloquear "Recomendado para ti"',
            blockedPromotedPosts: 'publicaciones promocionadas bloqueadas',
            blockedSuggestedPosts: 'publicaciones sugeridas bloqueadas',
            promotedBlocked: 'promocionadas bloqueadas',
            suggestedBlocked: 'sugeridas bloqueadas',
            filterOptions: 'Opciones de filtro',
            scanNow: 'Escanear ahora',
            scanning: 'Escaneando...',
            noPostsFound: 'No se encontraron publicaciones',
            postsHidden: 'ocultas',
            promotedLabel: 'promocionadas',
            suggestedLabel: 'sugeridas',
            notOnLinkedin: 'No estás en Linkedin',
            error: 'Error',
            countersReset: 'Los contadores han sido reiniciados',
            language: 'Idioma',
            settingsTitle: 'Configuración',
            extensionSettings: 'Extensión',
            languageSettings: 'Configuración de idioma',
            counterSettings: 'Configuración de contadores',
            resetCountersDescription: 'Restablecer todos los contadores a cero. Esta acción no se puede deshacer.',
            resetCounters: 'Restablecer contadores',
            confirmReset: '¿Restablecer contadores?',
            yes: 'Sí',
            no: 'No',
            supportTitle: 'Apoyar',
            supportDescription: 'Este proyecto es gratuito y de código abierto. ¡Una reseña o una estrella me anima a seguir mejorándolo!',
            leaveReview: 'Dejar una reseña',
            githubRepo: 'GitHub',
            reportIssue: 'Reportar un problema',
            reviewBanner: '¿Te gusta la extensión?',
            reviewBannerUserscript: '¿Te gusta el userscript?',
            dismiss: 'Cerrar',
            madeBy: 'Hecho por',
            logging: 'Activar registros'
        },
        pt: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Ativado',
            discreetMode: 'Modo discreto',
            extensionEnabled: 'Extensão ativada',
            extensionDisabled: 'Extensão desativada',
            extensionDisabledBanner: 'A extensão está desativada',
            enableExtension: 'Ativar extensão',
            blockPromotedPosts: 'Bloquear publicações promovidas',
            blockSuggestedPosts: 'Bloquear publicações sugeridas',
            blockRecommendedPosts: 'Bloquear "Recomendado para você"',
            blockedPromotedPosts: 'publicações promovidas bloqueadas',
            blockedSuggestedPosts: 'publicações sugeridas bloqueadas',
            promotedBlocked: 'promovidas bloqueadas',
            suggestedBlocked: 'sugeridas bloqueadas',
            filterOptions: 'Opções de filtro',
            scanNow: 'Escanear agora',
            scanning: 'Escaneando...',
            noPostsFound: 'Nenhuma publicação encontrada',
            postsHidden: 'ocultas',
            promotedLabel: 'promovidas',
            suggestedLabel: 'sugeridas',
            notOnLinkedin: 'Você não está no Linkedin',
            error: 'Erro',
            countersReset: 'Os contadores foram redefinidos',
            language: 'Idioma',
            settingsTitle: 'Configurações',
            extensionSettings: 'Extensão',
            languageSettings: 'Configurações de idioma',
            counterSettings: 'Configurações de contadores',
            resetCountersDescription: 'Redefinir todos os contadores para zero. Esta ação não pode ser desfeita.',
            resetCounters: 'Redefinir contadores',
            confirmReset: 'Redefinir contadores?',
            yes: 'Sim',
            no: 'Não',
            supportTitle: 'Apoiar',
            supportDescription: 'Este projeto é gratuito e de código aberto. Uma avaliação ou uma estrela me incentiva a continuar melhorando!',
            leaveReview: 'Deixar uma avaliação',
            githubRepo: 'GitHub',
            reportIssue: 'Relatar um problema',
            reviewBanner: 'Gostou da extensão?',
            reviewBannerUserscript: 'Gostou do userscript?',
            dismiss: 'Fechar',
            madeBy: 'Feito por',
            logging: 'Ativar registros'
        },
        de: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Aktiviert',
            discreetMode: 'Diskreter Modus',
            extensionEnabled: 'Erweiterung aktiviert',
            extensionDisabled: 'Erweiterung deaktiviert',
            extensionDisabledBanner: 'Die Erweiterung ist deaktiviert',
            enableExtension: 'Erweiterung aktivieren',
            blockPromotedPosts: 'Gesponserte Beiträge blockieren',
            blockSuggestedPosts: 'Vorgeschlagene Beiträge blockieren',
            blockRecommendedPosts: '"Für Sie empfohlen" blockieren',
            blockedPromotedPosts: 'gesponserte Beiträge blockiert',
            blockedSuggestedPosts: 'vorgeschlagene Beiträge blockiert',
            promotedBlocked: 'gesponserte blockiert',
            suggestedBlocked: 'vorgeschlagene blockiert',
            filterOptions: 'Filteroptionen',
            scanNow: 'Jetzt scannen',
            scanning: 'Wird gescannt...',
            noPostsFound: 'Keine Beiträge gefunden',
            postsHidden: 'ausgeblendet',
            promotedLabel: 'gesponserte',
            suggestedLabel: 'vorgeschlagene',
            notOnLinkedin: 'Sie sind nicht auf Linkedin',
            error: 'Fehler',
            countersReset: 'Die Zähler wurden zurückgesetzt',
            language: 'Sprache',
            settingsTitle: 'Einstellungen',
            extensionSettings: 'Erweiterung',
            languageSettings: 'Spracheinstellungen',
            counterSettings: 'Zählereinstellungen',
            resetCountersDescription: 'Alle Zähler auf Null zurücksetzen. Diese Aktion kann nicht rückgängig gemacht werden.',
            resetCounters: 'Zähler zurücksetzen',
            confirmReset: 'Zähler zurücksetzen?',
            yes: 'Ja',
            no: 'Nein',
            supportTitle: 'Unterstützen',
            supportDescription: 'Dieses Projekt ist kostenlos und Open-Source. Eine Bewertung oder ein Stern ermutigt mich, es weiter zu verbessern!',
            leaveReview: 'Bewertung abgeben',
            githubRepo: 'GitHub',
            reportIssue: 'Problem melden',
            reviewBanner: 'Gefällt Ihnen die Erweiterung?',
            reviewBannerUserscript: 'Gefällt Ihnen das Userscript?',
            dismiss: 'Schließen',
            madeBy: 'Erstellt von',
            logging: 'Protokollierung aktivieren'
        },
        it: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'Attivato',
            discreetMode: 'Modalità discreta',
            extensionEnabled: 'Estensione attivata',
            extensionDisabled: 'Estensione disattivata',
            extensionDisabledBanner: 'L\'estensione è disattivata',
            enableExtension: 'Attiva estensione',
            blockPromotedPosts: 'Blocca post sponsorizzati',
            blockSuggestedPosts: 'Blocca post suggeriti',
            blockRecommendedPosts: 'Blocca "Consigliato per te"',
            blockedPromotedPosts: 'post sponsorizzati bloccati',
            blockedSuggestedPosts: 'post suggeriti bloccati',
            promotedBlocked: 'sponsorizzati bloccati',
            suggestedBlocked: 'suggeriti bloccati',
            filterOptions: 'Opzioni di filtro',
            scanNow: 'Scansiona ora',
            scanning: 'Scansione in corso...',
            noPostsFound: 'Nessun post trovato',
            postsHidden: 'nascosti',
            promotedLabel: 'sponsorizzati',
            suggestedLabel: 'suggeriti',
            notOnLinkedin: 'Non sei su Linkedin',
            error: 'Errore',
            countersReset: 'I contatori sono stati azzerati',
            language: 'Lingua',
            settingsTitle: 'Impostazioni',
            extensionSettings: 'Estensione',
            languageSettings: 'Impostazioni lingua',
            counterSettings: 'Impostazioni contatori',
            resetCountersDescription: 'Reimposta tutti i contatori a zero. Questa azione non può essere annullata.',
            resetCounters: 'Reimposta contatori',
            confirmReset: 'Reimpostare i contatori?',
            yes: 'Sì',
            no: 'No',
            supportTitle: 'Supporta',
            supportDescription: 'Questo progetto è gratuito e open-source. Una recensione o una stella mi incoraggia a continuare a migliorarlo!',
            leaveReview: 'Lascia una recensione',
            githubRepo: 'GitHub',
            reportIssue: 'Segnala un problema',
            reviewBanner: 'Ti piace l\'estensione?',
            reviewBannerUserscript: 'Ti piace il userscript?',
            dismiss: 'Chiudi',
            madeBy: 'Creato da',
            logging: 'Attiva registrazione'
        },
        hi: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'सक्रिय',
            discreetMode: 'विवेकपूर्ण मोड',
            extensionEnabled: 'एक्सटेंशन सक्रिय',
            extensionDisabled: 'एक्सटेंशन निष्क्रिय',
            extensionDisabledBanner: 'एक्सटेंशन निष्क्रिय है',
            enableExtension: 'एक्सटेंशन सक्रिय करें',
            blockPromotedPosts: 'प्रचारित पोस्ट ब्लॉक करें',
            blockSuggestedPosts: 'सुझाई गई पोस्ट ब्लॉक करें',
            blockRecommendedPosts: '"आपके लिए अनुशंसित" ब्लॉक करें',
            blockedPromotedPosts: 'प्रचारित पोस्ट ब्लॉक की गईं',
            blockedSuggestedPosts: 'सुझाई गई पोस्ट ब्लॉक की गईं',
            promotedBlocked: 'प्रचारित ब्लॉक',
            suggestedBlocked: 'सुझाई गई ब्लॉक',
            filterOptions: 'फ़िल्टर विकल्प',
            scanNow: 'अभी स्कैन करें',
            scanning: 'स्कैन हो रहा है...',
            noPostsFound: 'कोई पोस्ट नहीं मिली',
            postsHidden: 'छिपाई गईं',
            promotedLabel: 'प्रचारित',
            suggestedLabel: 'सुझाई गई',
            notOnLinkedin: 'आप Linkedin पर नहीं हैं',
            error: 'त्रुटि',
            countersReset: 'काउंटर रीसेट कर दिए गए हैं',
            language: 'भाषा',
            settingsTitle: 'सेटिंग्स',
            extensionSettings: 'एक्सटेंशन',
            languageSettings: 'भाषा सेटिंग्स',
            counterSettings: 'काउंटर सेटिंग्स',
            resetCountersDescription: 'सभी काउंटर शून्य पर रीसेट करें। यह क्रिया पूर्ववत नहीं की जा सकती।',
            resetCounters: 'काउंटर रीसेट करें',
            confirmReset: 'काउंटर रीसेट करें?',
            yes: 'हाँ',
            no: 'नहीं',
            supportTitle: 'सहायता',
            supportDescription: 'यह प्रोजेक्ट मुफ़्त और ओपन-सोर्स है। एक समीक्षा या स्टार मुझे इसे बेहतर बनाने के लिए प्रेरित करता है!',
            leaveReview: 'समीक्षा दें',
            githubRepo: 'GitHub',
            reportIssue: 'समस्या की रिपोर्ट करें',
            reviewBanner: 'एक्सटेंशन पसंद आया?',
            reviewBannerUserscript: 'यूज़रस्क्रिप्ट पसंद आया?',
            dismiss: 'बंद करें',
            madeBy: 'द्वारा निर्मित',
            logging: 'लॉगिंग सक्रिय करें'
        },
        ar: {
            title: 'LinkedIn Feed Cleaner',
            enabled: 'مفعّل',
            discreetMode: 'الوضع الخفي',
            extensionEnabled: 'الإضافة مفعّلة',
            extensionDisabled: 'الإضافة معطّلة',
            extensionDisabledBanner: 'الإضافة معطّلة',
            enableExtension: 'تفعيل الإضافة',
            blockPromotedPosts: 'حظر المنشورات المروّجة',
            blockSuggestedPosts: 'حظر المنشورات المقترحة',
            blockRecommendedPosts: 'حظر "موصى به لك"',
            blockedPromotedPosts: 'منشورات مروّجة محظورة',
            blockedSuggestedPosts: 'منشورات مقترحة محظورة',
            promotedBlocked: 'مروّجة محظورة',
            suggestedBlocked: 'مقترحة محظورة',
            filterOptions: 'خيارات التصفية',
            scanNow: 'فحص الآن',
            scanning: 'جارٍ الفحص...',
            noPostsFound: 'لم يتم العثور على منشورات',
            postsHidden: 'مخفية',
            promotedLabel: 'مروّجة',
            suggestedLabel: 'مقترحة',
            notOnLinkedin: 'أنت لست على Linkedin',
            error: 'خطأ',
            countersReset: 'تم إعادة تعيين العدادات',
            language: 'اللغة',
            settingsTitle: 'الإعدادات',
            extensionSettings: 'الإضافة',
            languageSettings: 'إعدادات اللغة',
            counterSettings: 'إعدادات العدادات',
            resetCountersDescription: 'إعادة تعيين جميع العدادات إلى الصفر. لا يمكن التراجع عن هذا الإجراء.',
            resetCounters: 'إعادة تعيين العدادات',
            confirmReset: 'إعادة تعيين العدادات؟',
            yes: 'نعم',
            no: 'لا',
            supportTitle: 'الدعم',
            supportDescription: 'هذا المشروع مجاني ومفتوح المصدر. تقييم أو نجمة يشجعني على الاستمرار في تحسينه!',
            leaveReview: 'اترك تقييمًا',
            githubRepo: 'GitHub',
            reportIssue: 'الإبلاغ عن مشكلة',
            reviewBanner: 'أعجبتك الإضافة؟',
            reviewBannerUserscript: 'أعجبك السكربت؟',
            dismiss: 'إغلاق',
            madeBy: 'صنع بواسطة',
            logging: 'تفعيل السجلات'
        },
        zh: {
            title: 'LinkedIn Feed Cleaner',
            enabled: '已启用',
            discreetMode: '低调模式',
            extensionEnabled: '扩展已启用',
            extensionDisabled: '扩展已禁用',
            extensionDisabledBanner: '扩展已禁用',
            enableExtension: '启用扩展',
            blockPromotedPosts: '屏蔽推广帖子',
            blockSuggestedPosts: '屏蔽推荐帖子',
            blockRecommendedPosts: '屏蔽"为你推荐"',
            blockedPromotedPosts: '已屏蔽推广帖子',
            blockedSuggestedPosts: '已屏蔽推荐帖子',
            promotedBlocked: '推广已屏蔽',
            suggestedBlocked: '推荐已屏蔽',
            filterOptions: '过滤选项',
            scanNow: '立即扫描',
            scanning: '正在扫描...',
            noPostsFound: '未找到帖子',
            postsHidden: '已隐藏',
            promotedLabel: '推广',
            suggestedLabel: '推荐',
            notOnLinkedin: '您不在 Linkedin 上',
            error: '错误',
            countersReset: '计数器已重置',
            language: '语言',
            settingsTitle: '设置',
            extensionSettings: '扩展',
            languageSettings: '语言设置',
            counterSettings: '计数器设置',
            resetCountersDescription: '将所有计数器重置为零。此操作无法撤消。',
            resetCounters: '重置计数器',
            confirmReset: '重置计数器？',
            yes: '是',
            no: '否',
            supportTitle: '支持',
            supportDescription: '本项目免费且开源。一条评价或一颗星鼓励我继续改进！',
            leaveReview: '留下评价',
            githubRepo: 'GitHub',
            reportIssue: '报告问题',
            reviewBanner: '喜欢这个扩展吗？',
            reviewBannerUserscript: '喜欢这个用户脚本吗？',
            dismiss: '关闭',
            madeBy: '由...制作',
            logging: '启用日志'
        },
        ja: {
            title: 'LinkedIn Feed Cleaner',
            enabled: '有効',
            discreetMode: '控えめモード',
            extensionEnabled: '拡張機能が有効',
            extensionDisabled: '拡張機能が無効',
            extensionDisabledBanner: '拡張機能は無効です',
            enableExtension: '拡張機能を有効にする',
            blockPromotedPosts: 'プロモーション投稿をブロック',
            blockSuggestedPosts: 'おすすめ投稿をブロック',
            blockRecommendedPosts: '"あなたへのおすすめ"をブロック',
            blockedPromotedPosts: 'プロモーション投稿をブロック済み',
            blockedSuggestedPosts: 'おすすめ投稿をブロック済み',
            promotedBlocked: 'プロモーションブロック済み',
            suggestedBlocked: 'おすすめブロック済み',
            filterOptions: 'フィルターオプション',
            scanNow: '今すぐスキャン',
            scanning: 'スキャン中...',
            noPostsFound: '投稿が見つかりません',
            postsHidden: '非表示',
            promotedLabel: 'プロモーション',
            suggestedLabel: 'おすすめ',
            notOnLinkedin: 'Linkedinにアクセスしていません',
            error: 'エラー',
            countersReset: 'カウンターがリセットされました',
            language: '言語',
            settingsTitle: '設定',
            extensionSettings: '拡張機能',
            languageSettings: '言語設定',
            counterSettings: 'カウンター設定',
            resetCountersDescription: 'すべてのカウンターをゼロにリセットします。この操作は元に戻せません。',
            resetCounters: 'カウンターをリセット',
            confirmReset: 'カウンターをリセットしますか？',
            yes: 'はい',
            no: 'いいえ',
            supportTitle: 'サポート',
            supportDescription: 'このプロジェクトは無料でオープンソースです。レビューやスターが改善の励みになります！',
            leaveReview: 'レビューを書く',
            githubRepo: 'GitHub',
            reportIssue: '問題を報告',
            reviewBanner: 'この拡張機能は気に入りましたか？',
            reviewBannerUserscript: 'このユーザースクリプトは気に入りましたか？',
            dismiss: '閉じる',
            madeBy: '作成者',
            logging: 'ログを有効にする'
        }
    };

    function getTranslation(language, key) {
        return (TRANSLATIONS[language] || TRANSLATIONS.en)[key] || key;
    }

    function createTranslator(language) {
        return (key) => getTranslation(language, key);
    }

    // ==================== STYLES ====================
    const STYLES = `
    :host {
        all: initial;
        position: fixed !important;
        z-index: 2147483647 !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }

    :host(.lang-ja) {
        font-family: 'Meiryo', 'Yu Gothic', 'Hiragino Sans', 'Hiragino Kaku Gothic ProN', sans-serif !important;
    }

    :host(.lang-zh) {
        font-family: 'Microsoft YaHei UI', 'Microsoft YaHei', 'PingFang SC', 'SimHei', sans-serif !important;
    }

    :host(.lang-hi) {
        font-family: 'Nirmala UI', 'Segoe UI', 'Mangal', sans-serif !important;
    }

    /* ---- Position variants ---- */
    :host(.pos-br) { bottom: 80px !important; right: 20px !important; }
    :host(.pos-bl) { bottom: 80px !important; left: 20px !important; }
    :host(.pos-tr) { top: 80px !important; right: 20px !important; }
    :host(.pos-tl) { top: 80px !important; left: 20px !important; }

    *, *::before, *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    /* ---- FAB ---- */
    .lsb-fab {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0A66C2, #0077B5);
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.25);
        transition: transform 0.2s, box-shadow 0.2s, background 0.2s, opacity 0.3s;
        position: relative;
        outline: none;
    }

    .lsb-fab:hover {
        transform: scale(1.08);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }

    .lsb-fab.disabled {
        background: #999;
    }

    .lsb-fab.discreet {
        opacity: 0.15;
        box-shadow: none;
    }

    .lsb-fab.discreet:hover {
        opacity: 0.5;
    }

    .lsb-fab.discreet .lsb-badge {
        display: none;
    }

    .lsb-badge {
        position: absolute;
        top: -4px;
        right: -4px;
        background: #E74C3C;
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        min-width: 20px;
        height: 20px;
        border-radius: 10px;
        display: none;
        align-items: center;
        justify-content: center;
        padding: 0 5px;
        line-height: 1;
    }

    .lsb-badge.visible {
        display: flex;
    }

    /* ---- Panel ---- */
    .lsb-panel {
        position: absolute;
        width: 280px;
        background: #fff;
        border-radius: 12px;
        box-shadow: 0 4px 24px rgba(0, 0, 0, 0.15);
        display: none;
        flex-direction: column;
        overflow: hidden;
    }

    .lsb-panel.open {
        display: flex;
        animation: lsb-slide 0.2s ease-out;
    }

    /* Panel position relative to FAB */
    :host(.pos-br) .lsb-panel { bottom: 56px; right: 0; }
    :host(.pos-bl) .lsb-panel { bottom: 56px; left: 0; }
    :host(.pos-tr) .lsb-panel { top: 56px; right: 0; }
    :host(.pos-tl) .lsb-panel { top: 56px; left: 0; }

    @keyframes lsb-slide {
        from { opacity: 0; transform: translateY(8px); }
        to { opacity: 1; transform: translateY(0); }
    }

    /* ---- Header ---- */
    .lsb-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px 16px;
        border-bottom: 1px solid #eee;
    }

    .lsb-title {
        font-size: 13px;
        font-weight: 600;
        color: #1a1a1a;
    }

    .lsb-close {
        background: none;
        border: none;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        color: #666;
        display: flex;
        align-items: center;
        line-height: 0;
    }

    .lsb-close:hover {
        background: #f0f0f0;
    }

    /* ---- Toggles ---- */
    .lsb-toggles {
        padding: 6px 16px;
    }

    .lsb-toggle-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 0;
        cursor: pointer;
        font-size: 13px;
        color: #333;
        user-select: none;
    }

    .lsb-toggle-row span:first-child {
        flex: 1;
    }

    .lsb-toggle-wrap {
        position: relative;
        flex-shrink: 0;
    }

    .lsb-toggle-wrap input {
        position: absolute;
        opacity: 0;
        width: 0;
        height: 0;
    }

    .lsb-switch {
        display: block;
        width: 36px;
        height: 20px;
        background: #ccc;
        border-radius: 10px;
        position: relative;
        transition: background 0.2s;
        cursor: pointer;
    }

    .lsb-switch::after {
        content: '';
        position: absolute;
        width: 16px;
        height: 16px;
        background: #fff;
        border-radius: 50%;
        top: 2px;
        left: 2px;
        transition: transform 0.2s;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
    }

    input:checked + .lsb-switch {
        background: #0A66C2;
    }

    input:checked + .lsb-switch::after {
        transform: translateX(16px);
    }

    /* ---- Scan button ---- */
    .lsb-scan-btn {
        display: block;
        width: calc(100% - 32px);
        margin: 4px 16px 8px;
        padding: 8px;
        background: linear-gradient(135deg, #0A66C2, #0077B5);
        color: #fff;
        border: none;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: opacity 0.2s;
    }

    .lsb-scan-btn:hover {
        opacity: 0.9;
    }

    .lsb-scan-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }

    /* ---- Status ---- */
    .lsb-status {
        text-align: center;
        font-size: 12px;
        min-height: 18px;
        padding: 0 16px;
        margin-bottom: 4px;
        color: #666;
    }

    .lsb-status.success {
        color: #27ae60;
    }

    /* ---- Footer ---- */
    .lsb-footer {
        display: flex;
        justify-content: center;
        align-items: center;
        padding: 8px 16px 12px;
        border-top: 1px solid #eee;
        gap: 8px;
    }

    .lsb-lang-select,
    .lsb-pos-select {
        padding: 3px 6px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 12px;
        background: #fff;
        color: #333;
        cursor: pointer;
    }

    .lsb-pos-select {
        font-size: 14px;
        padding: 2px 4px;
    }

    .lsb-lang-select:focus,
    .lsb-pos-select:focus {
        outline: none;
        border-color: #0A66C2;
    }

    /* ---- Review banner ---- */
    .lsb-review-banner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 12px;
        margin: 0 12px 4px;
        background: rgba(10, 102, 194, 0.1);
        border: 1px solid rgba(10, 102, 194, 0.25);
        border-radius: 6px;
        font-size: 11px;
        color: #0A66C2;
        line-height: 1.3;
        text-align: center;
        position: relative;
    }

    .lsb-banner-close-btn {
        position: absolute;
        top: 3px;
        right: 3px;
        background: none;
        border: none;
        color: #0A66C2;
        cursor: pointer;
        padding: 2px;
        border-radius: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0.6;
        transition: opacity 0.2s;
    }

    .lsb-banner-close-btn:hover {
        opacity: 1;
    }

    .lsb-review-banner-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 4px;
    }

    .lsb-review-banner-btn {
        display: inline-flex;
        align-items: center;
        padding: 2px 8px;
        border: 1px solid rgba(10, 102, 194, 0.25);
        border-radius: 4px;
        font-size: 10px;
        font-weight: 500;
        color: #0A66C2;
        text-decoration: none;
        cursor: pointer;
        white-space: nowrap;
        background: none;
        transition: background 0.2s;
    }

    .lsb-review-banner-btn:hover {
        background: rgba(10, 102, 194, 0.1);
    }

    /* ---- Support section (collapsible) ---- */
    .lsb-support-section {
        border-top: 1px solid #eee;
    }

    .lsb-support-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        padding: 8px 16px;
        background: none;
        border: none;
        cursor: pointer;
        font-size: 12px;
        font-weight: 600;
        color: #333;
    }

    .lsb-support-header:hover {
        background: #f8f8f8;
    }

    .lsb-support-chevron {
        transition: transform 0.2s;
        color: #999;
    }

    .lsb-support-header.open .lsb-support-chevron {
        transform: rotate(180deg);
    }

    .lsb-support-body {
        display: none;
        padding: 0 16px 10px;
    }

    .lsb-support-body.open {
        display: block;
    }

    .lsb-support-body p {
        font-size: 11px;
        color: #666;
        line-height: 1.4;
        margin-bottom: 8px;
    }

    .lsb-support-links {
        display: flex;
        gap: 6px;
    }

    .lsb-support-link {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 5px 10px;
        background: linear-gradient(135deg, #0A66C2, #0077B5);
        color: #fff;
        border: none;
        border-radius: 5px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        text-decoration: none;
        transition: opacity 0.2s;
        flex: 1;
        justify-content: center;
    }

    .lsb-support-link:hover {
        opacity: 0.9;
    }

    /* ---- Disabled state ---- */
    .lsb-panel.disabled .lsb-filter-toggle { opacity: 0.4; pointer-events: none; }
    .lsb-panel.disabled .lsb-scan-btn { opacity: 0.4; pointer-events: none; }
`;

    // ==================== DOM BUILDER HELPERS ====================
    const SVG_NS = 'http://www.w3.org/2000/svg';

    function el(tag, attrs = {}, ...children) {
        const element = document.createElement(tag);
        for (const [key, value] of Object.entries(attrs)) {
            if (key === 'dataset') {
                for (const [dk, dv] of Object.entries(value)) element.dataset[dk] = dv;
            } else if (key === 'style' && typeof value === 'object') {
                Object.assign(element.style, value);
            } else {
                element.setAttribute(key, value);
            }
        }
        for (const child of children) {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else if (child) {
                element.appendChild(child);
            }
        }
        return element;
    }

    function svg(tag, attrs = {}, ...children) {
        const element = document.createElementNS(SVG_NS, tag);
        for (const [key, value] of Object.entries(attrs)) {
            element.setAttribute(key, value);
        }
        for (const child of children) {
            if (typeof child === 'string') {
                element.appendChild(document.createTextNode(child));
            } else if (child) {
                element.appendChild(child);
            }
        }
        return element;
    }

    function svgIcon(w, h, paths) {
        return svg('svg', { width: w, height: h, viewBox: '0 0 24 24', fill: 'none' },
            ...paths.map(p => svg(p.tag || 'path', p))
        );
    }

    function toggleRow(labelKey, labelText, inputId, extraClass) {
        const attrs = extraClass ? { class: `lsb-toggle-row ${extraClass}` } : { class: 'lsb-toggle-row' };
        return el('label', attrs,
            el('span', { 'data-t': labelKey }, labelText),
            el('span', { class: 'lsb-toggle-wrap' },
                el('input', { type: 'checkbox', id: inputId }),
                el('span', { class: 'lsb-switch' })
            )
        );
    }

    // ==================== DOM CONSTRUCTION ====================
    function createDOM() {
        const fabIcon = svgIcon(22, 22, [
            { d: 'M19 13H5V11H19V13Z', fill: 'white' },
            { d: 'M19 7H5V5H19V7Z', fill: 'white' },
            { d: 'M15 17H5V15H15V17Z', fill: 'white' },
            { tag: 'circle', cx: '18', cy: '16', r: '5', fill: '#E74C3C' },
            { d: 'M15.5 14L20.5 18M20.5 14L15.5 18', stroke: 'white', 'stroke-width': '1.5', 'stroke-linecap': 'round' },
        ]);

        const closeIcon = svgIcon(14, 14, [
            { d: 'M18 6L6 18M6 6l12 12', stroke: 'currentColor', 'stroke-width': '2.5', 'stroke-linecap': 'round' },
        ]);

        const dismissIcon = svgIcon(12, 12, [
            { d: 'M18 6L6 18M6 6l12 12', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' },
        ]);

        const chevronIcon = svg('svg', { class: 'lsb-support-chevron', width: '12', height: '12', viewBox: '0 0 24 24', fill: 'none' },
            svg('path', { d: 'M6 9l6 6 6-6', stroke: 'currentColor', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
        );

        const starIcon = svgIcon(11, 11, [
            { d: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z', fill: 'currentColor' },
        ]);

        const githubIcon = svgIcon(11, 11, [
            { d: 'M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.607.069-.607 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z', fill: 'currentColor' },
        ]);

        const issueIcon = svgIcon(11, 11, [
            { d: 'M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm-1-7v2h2v-2h-2zm0-8v6h2V7h-2z', fill: 'currentColor' },
        ]);

        const fab = el('button', { class: 'lsb-fab', id: 'lsb-fab', title: 'LinkedIn Feed Cleaner' },
            fabIcon,
            el('span', { class: 'lsb-badge', id: 'lsb-badge' })
        );

        const langOptions = ['en', 'fr', 'es', 'pt', 'de', 'it', 'hi', 'ar', 'zh', 'ja'];
        const posOptions = [
            { value: POSITIONS.BOTTOM_RIGHT, label: '\u2198' },
            { value: POSITIONS.BOTTOM_LEFT, label: '\u2199' },
            { value: POSITIONS.TOP_RIGHT, label: '\u2197' },
            { value: POSITIONS.TOP_LEFT, label: '\u2196' },
        ];

        const panel = el('div', { class: 'lsb-panel', id: 'lsb-panel' },
            // Header
            el('div', { class: 'lsb-header' },
                el('span', { class: 'lsb-title', 'data-t': 'title' }, 'LinkedIn Feed Cleaner'),
                el('button', { class: 'lsb-close', id: 'lsb-close' }, closeIcon)
            ),
            // Review banner
            el('div', { class: 'lsb-review-banner', id: 'lsb-review-banner', style: 'display:none' },
                el('button', { class: 'lsb-banner-close-btn', id: 'lsb-dismiss-banner', 'aria-label': 'Dismiss' }, dismissIcon),
                el('span', { 'data-t': 'reviewBannerUserscript' }, 'Enjoying the userscript?'),
                el('div', { class: 'lsb-review-banner-actions' },
                    el('a', { id: 'lsb-review-banner-link', href: '#', target: '_blank', class: 'lsb-review-banner-btn', 'data-t': 'leaveReview' }, 'Leave a review'),
                    el('a', { id: 'lsb-github-banner-link', href: '#', target: '_blank', class: 'lsb-review-banner-btn' }, '\u2B50 GitHub'),
                    el('a', { id: 'lsb-feedback-banner-link', href: '#', target: '_blank', class: 'lsb-review-banner-btn', 'data-t': 'reportIssue' }, 'Report an issue')
                )
            ),
            // Toggles
            el('div', { class: 'lsb-toggles' },
                toggleRow('enabled', 'Enabled', 'lsb-enabled'),
                toggleRow('discreetMode', 'Discreet mode', 'lsb-discreet'),
                toggleRow('blockPromotedPosts', 'Block promoted', 'lsb-filter-promoted', 'lsb-filter-toggle'),
                toggleRow('blockSuggestedPosts', 'Block suggested', 'lsb-filter-suggested', 'lsb-filter-toggle'),
                toggleRow('blockRecommendedPosts', 'Block "Recommended for you"', 'lsb-filter-recommended', 'lsb-filter-toggle'),
                toggleRow('logging', 'Enable logging', 'lsb-logging')
            ),
            // Scan button
            el('button', { class: 'lsb-scan-btn', id: 'lsb-scan', 'data-t': 'scanNow' }, 'Scan now'),
            // Status
            el('div', { class: 'lsb-status', id: 'lsb-status' }),
            // Support section
            el('div', { class: 'lsb-support-section', id: 'lsb-support-section' },
                el('button', { class: 'lsb-support-header', id: 'lsb-support-toggle' },
                    el('span', { 'data-t': 'supportTitle' }, 'Support'),
                    chevronIcon
                ),
                el('div', { class: 'lsb-support-body', id: 'lsb-support-body' },
                    el('p', { 'data-t': 'supportDescription' }, 'This project is free and open-source. A review or a star encourages me to keep improving it!'),
                    el('div', { class: 'lsb-support-links' },
                        el('a', { class: 'lsb-support-link', id: 'lsb-review-link', href: '#', target: '_blank' },
                            starIcon,
                            el('span', { 'data-t': 'leaveReview' }, 'Leave a review')
                        ),
                        el('a', { class: 'lsb-support-link', id: 'lsb-github-link', href: '#', target: '_blank' },
                            githubIcon,
                            el('span', { 'data-t': 'githubRepo' }, 'GitHub')
                        ),
                        el('a', { class: 'lsb-support-link', id: 'lsb-feedback-link', href: '#', target: '_blank' },
                            issueIcon,
                            el('span', { 'data-t': 'reportIssue' }, 'Report an issue')
                        )
                    )
                )
            ),
            // Footer
            el('div', { class: 'lsb-footer' },
                el('select', { id: 'lsb-language', class: 'lsb-lang-select' },
                    ...langOptions.map(code => el('option', { value: code }, code.toUpperCase()))
                ),
                el('select', { id: 'lsb-position', class: 'lsb-pos-select', title: 'Position' },
                    ...posOptions.map(opt => el('option', { value: opt.value }, opt.label))
                )
            )
        );

        const fragment = document.createDocumentFragment();
        fragment.appendChild(fab);
        fragment.appendChild(panel);
        return fragment;
    }

    // ==================== FLOATING UI ====================
    function createFloatingUI({
        settings,
        counters,
        onToggleEnabled,
        onToggleDiscreet,
        onTogglePromoted,
        onToggleSuggested,
        onToggleRecommended,
        onToggleLogging,
        onScan,
        onLanguageChange,
        onPositionChange,
        getCounters
    }) {
        const host = document.createElement('div');
        host.id = 'linkedin-sponsor-block';
        host.classList.add('pos-' + (settings.position || 'br'));
        const shadow = host.attachShadow({ mode: 'closed' });
        const styleEl = document.createElement('style');
        styleEl.textContent = STYLES;
        shadow.appendChild(styleEl);
        shadow.appendChild(createDOM());

        // Element references
        const $ = (id) => shadow.getElementById(id);
        const fab = $('lsb-fab');
        const badge = $('lsb-badge');
        const panel = $('lsb-panel');
        const closeBtn = $('lsb-close');
        const enabledInput = $('lsb-enabled');
        const discreetInput = $('lsb-discreet');
        const promotedInput = $('lsb-filter-promoted');
        const suggestedInput = $('lsb-filter-suggested');
        const recommendedInput = $('lsb-filter-recommended');
        const loggingInput = $('lsb-logging');
        const scanBtn = $('lsb-scan');
        const langSelect = $('lsb-language');
        const posSelect = $('lsb-position');
        const statusEl = $('lsb-status');
        const supportSection = $('lsb-support-section');
        const supportToggleBtn = $('lsb-support-toggle');
        const supportBody = $('lsb-support-body');
        const reviewLinkEl = $('lsb-review-link');
        const githubLinkEl = $('lsb-github-link');
        const feedbackLinkEl = $('lsb-feedback-link');
        const bannerFeedbackLink = $('lsb-feedback-banner-link');

        let currentLang = settings.language || detectLanguage();
        let statusTimer = null;
        let t = createTranslator(currentLang);

        function applyTranslations() {
            t = createTranslator(currentLang);

            // Set lang class on host for per-language font overrides (prevents FOIT)
            host.className = host.className.replace(/\blang-\w+\b/g, '').trim();
            host.classList.add(`lang-${currentLang}`);

            shadow.querySelectorAll('[data-t]').forEach(el => {
                el.textContent = t(el.getAttribute('data-t'));
            });
        }

        function updateDisabledState(enabled) {
            fab.classList.toggle('disabled', !enabled);
            panel.classList.toggle('disabled', !enabled);
        }

        function showStatus(text, type = '') {
            statusEl.textContent = text;
            statusEl.className = 'lsb-status' + (type ? ' ' + type : '');
            clearTimeout(statusTimer);
            statusTimer = setTimeout(() => {
                statusEl.textContent = '';
                statusEl.className = 'lsb-status';
            }, 3000);
        }

        function refreshCounters() {
            if (getCounters) {
                const c = getCounters();
                badge.textContent = c.sessionTotal;
                badge.classList.toggle('visible', c.sessionTotal > 0);
            }
        }

        // Initial state
        enabledInput.checked = settings.enabled;
        discreetInput.checked = settings.discreet || false;
        promotedInput.checked = settings.filterPromoted;
        suggestedInput.checked = settings.filterSuggested;
        recommendedInput.checked = settings.filterRecommended;
        loggingInput.checked = settings[SETTINGS_KEYS.LOGGING] || false;
        langSelect.value = currentLang;
        posSelect.value = settings.position || 'br';
        updateDisabledState(settings.enabled);
        if (settings.discreet) fab.classList.add('discreet');
        applyTranslations();

        // Support section - always visible
        reviewLinkEl.href = settings.reviewUrl || '#';
        githubLinkEl.href = settings.githubUrl || 'https://github.com/Hogwai/LinkedinSponsorBlock';

        function updateFeedbackLink() {
            const params = new URLSearchParams({
                version: typeof __VERSION__ !== 'undefined' ? __VERSION__ : 'unknown',
                platform: 'userscript',
                language: currentLang
            });
            const url = `${CONFIG.FEEDBACK_URL}?${params}`;
            feedbackLinkEl.href = url;
            if (bannerFeedbackLink) bannerFeedbackLink.href = url;
        }
        updateFeedbackLink();

        supportSection.style.display = '';

        // Support section collapsible toggle
        supportToggleBtn.addEventListener('click', () => {
            supportToggleBtn.classList.toggle('open');
            supportBody.classList.toggle('open');
        });

        // Review banner (time-based, dismissable)
        const bannerEl = $('lsb-review-banner');
        const bannerReviewLink = $('lsb-review-banner-link');
        const bannerGithubLink = $('lsb-github-banner-link');
        const dismissBtn = $('lsb-dismiss-banner');
        bannerReviewLink.href = settings.reviewUrl || '#';
        bannerGithubLink.href = settings.githubUrl || 'https://github.com/Hogwai/LinkedinSponsorBlock';
        if (settings.installDate && !settings.reviewBannerDismissed) {
            const daysSinceInstall = (Date.now() - settings.installDate) / (1000 * 60 * 60 * 24);
            if (daysSinceInstall >= (settings.reviewThresholdDays || 7)) {
                bannerEl.style.display = '';
            }
        }
        dismissBtn.addEventListener('click', () => {
            bannerEl.style.display = 'none';
            if (settings.onDismissBanner) settings.onDismissBanner();
        });

        // ---- Events ----
        fab.addEventListener('click', (e) => {
            e.stopPropagation();
            const opening = !panel.classList.contains('open');
            panel.classList.toggle('open');
            if (opening) refreshCounters();
        });

        closeBtn.addEventListener('click', () => {
            panel.classList.remove('open');
        });

        document.addEventListener('click', (e) => {
            if (!host.contains(e.target)) {
                panel.classList.remove('open');
            }
        });

        enabledInput.addEventListener('change', () => {
            updateDisabledState(enabledInput.checked);
            onToggleEnabled(enabledInput.checked);
        });

        discreetInput.addEventListener('change', () => {
            fab.classList.toggle('discreet', discreetInput.checked);
            onToggleDiscreet(discreetInput.checked);
        });

        promotedInput.addEventListener('change', () => {
            onTogglePromoted(promotedInput.checked);
        });

        suggestedInput.addEventListener('change', () => {
            onToggleSuggested(suggestedInput.checked);
        });

        recommendedInput.addEventListener('change', () => {
            onToggleRecommended(recommendedInput.checked);
        });

        loggingInput.addEventListener('change', () => {
            onToggleLogging(loggingInput.checked);
        });

        scanBtn.addEventListener('click', () => {
            const result = onScan();
            const promoted = result?.promoted || 0;
            const suggested = result?.suggested || 0;
            const total = promoted + suggested;
            if (total > 0) {
                const parts = [];
                if (promoted > 0) parts.push(`${promoted} ${t('promotedLabel')}`);
                if (suggested > 0) parts.push(`${suggested} ${t('suggestedLabel')}`);
                showStatus(`${parts.join(', ')} ${t('postsHidden')}`, 'success');
                refreshCounters();
            } else {
                showStatus(t('noPostsFound'));
            }
        });

        langSelect.addEventListener('change', () => {
            currentLang = langSelect.value;
            applyTranslations();
            onLanguageChange(currentLang);
            updateFeedbackLink();
        });

        posSelect.addEventListener('change', () => {
            const pos = posSelect.value;
            host.className = 'pos-' + pos;
            onPositionChange(pos);
        });

        // Append to page
        document.body.appendChild(host);

        // Public API
        return {
            updateCounters(sessionTotal, totalPromoted, totalSuggested) {
                badge.textContent = sessionTotal;
                badge.classList.toggle('visible', sessionTotal > 0);
            },
            updateSettings(newSettings) {
                if (newSettings.enabled !== undefined) {
                    enabledInput.checked = newSettings.enabled;
                    updateDisabledState(newSettings.enabled);
                }
                if (newSettings.filterPromoted !== undefined) {
                    promotedInput.checked = newSettings.filterPromoted;
                }
                if (newSettings.filterSuggested !== undefined) {
                    suggestedInput.checked = newSettings.filterSuggested;
                }
                if (newSettings.filterRecommended !== undefined) {
                    recommendedInput.checked = newSettings.filterRecommended;
                }
                if (newSettings.logging !== undefined) {
                    loggingInput.checked = newSettings.logging;
                }
            },
            show() {
                host.style.display = '';
            },
            hide() {
                host.style.display = 'none';
                panel.classList.remove('open');
            },
            destroy() {
                host.remove();
            }
        };
    }

    // ==================== STORAGE ====================
    const STORAGE_PREFIX = 'lsb_';

    function getStored(key, defaultValue) {
        try {
            const raw = localStorage.getItem(STORAGE_PREFIX + key);
            return raw !== null ? JSON.parse(raw) : defaultValue;
        } catch {
            return defaultValue;
        }
    }

    function setStored(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        } catch { /* storage full or unavailable */ }
    }

    function getTotalCounters() {
        return {
            promoted: getStored(SETTINGS_KEYS.TOTAL_PROMOTED_BLOCKED, 0),
            suggested: getStored(SETTINGS_KEYS.TOTAL_SUGGESTED_BLOCKED, 0)
        };
    }

    function addToTotalCounters(promoted, suggested) {
        const current = getTotalCounters();
        const updated = {
            promoted: current.promoted + promoted,
            suggested: current.suggested + suggested
        };
        setStored(SETTINGS_KEYS.TOTAL_PROMOTED_BLOCKED, updated.promoted);
        setStored(SETTINGS_KEYS.TOTAL_SUGGESTED_BLOCKED, updated.suggested);
        return updated;
    }

    // ==================== STATE ====================
    const state = {
        observer: null,
        waiter: null,
        sessionPromotedRemoved: 0,
        sessionSuggestedRemoved: 0,
        isObserverConnected: false,
        isCurrentlyFeedPage: false,
        settings: {
            [SETTINGS_KEYS.ENABLED]: getStored(SETTINGS_KEYS.ENABLED, DEFAULT_SETTINGS[SETTINGS_KEYS.ENABLED]),
            [SETTINGS_KEYS.DISCREET]: getStored(SETTINGS_KEYS.DISCREET, DEFAULT_SETTINGS[SETTINGS_KEYS.DISCREET]),
            [SETTINGS_KEYS.FILTER_PROMOTED]: getStored(SETTINGS_KEYS.FILTER_PROMOTED, DEFAULT_SETTINGS[SETTINGS_KEYS.FILTER_PROMOTED]),
            [SETTINGS_KEYS.FILTER_SUGGESTED]: getStored(SETTINGS_KEYS.FILTER_SUGGESTED, DEFAULT_SETTINGS[SETTINGS_KEYS.FILTER_SUGGESTED]),
            [SETTINGS_KEYS.FILTER_RECOMMENDED]: getStored(SETTINGS_KEYS.FILTER_RECOMMENDED, DEFAULT_SETTINGS[SETTINGS_KEYS.FILTER_RECOMMENDED]),
            [SETTINGS_KEYS.LANGUAGE]: getStored(SETTINGS_KEYS.LANGUAGE, DEFAULT_SETTINGS[SETTINGS_KEYS.LANGUAGE]),
            [SETTINGS_KEYS.POSITION]: getStored(SETTINGS_KEYS.POSITION, DEFAULT_SETTINGS[SETTINGS_KEYS.POSITION]),
            [SETTINGS_KEYS.LOGGING]: getStored(SETTINGS_KEYS.LOGGING, DEFAULT_SETTINGS[SETTINGS_KEYS.LOGGING])
        },
        ui: null
    };

    // Record install date on first run
    if (!getStored(SETTINGS_KEYS.INSTALL_DATE, 0)) {
        setStored(SETTINGS_KEYS.INSTALL_DATE, Date.now());
    }

    // ==================== HIDE FUNCTIONS ====================
    function hidePromotedPost(post) {
        post.style.display = 'none';
        post.setAttribute(CONFIG.ATTRIBUTES.SCANNED, 'true');
        state.sessionPromotedRemoved++;
        logger.log(`Promoted post hidden: "${post?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 100)}"`);
        return true;
    }

    function hideSuggestedPost(post) {
        post.style.display = 'none';
        post.setAttribute(CONFIG.ATTRIBUTES.SCANNED, 'true');
        state.sessionSuggestedRemoved++;
        logger.log(`Suggested post hidden: "${post?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 100)}"`);
        return true;
    }

    function hideRecommendedPost(post) {
        post.style.display = 'none';
        post.setAttribute(CONFIG.ATTRIBUTES.SCANNED, 'true');
        state.sessionSuggestedRemoved++;
        logger.log(`Recommended post hidden: "${post?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 100)}"`);
        return true;
    }

    // ==================== SCAN ====================
    function scanFeed(root = document) {
        if (!state.settings[SETTINGS_KEYS.ENABLED]) return { promoted: 0, suggested: 0 };

        const groupedPosts = getUnscannedPosts(root);
        let promotedCount = 0;
        let suggestedCount = 0;

        if (state.settings[SETTINGS_KEYS.FILTER_PROMOTED]) {
            for (const post of groupedPosts.sponsored) {
                if (hidePromotedPost(post)) {
                    promotedCount++;
                }
            }
        }

        if (state.settings[SETTINGS_KEYS.FILTER_SUGGESTED]) {
            for (const post of groupedPosts.suggested) {
                if (hideSuggestedPost(post)) {
                    suggestedCount++;
                }
            }
        }

        if (state.settings[SETTINGS_KEYS.FILTER_RECOMMENDED]) {
            for (const post of groupedPosts.recommended) {
                if (hideRecommendedPost(post)) {
                    suggestedCount++;
                }
            }
        }

        if (promotedCount > 0 || suggestedCount > 0) {
            const totals = addToTotalCounters(promotedCount, suggestedCount);
            const sessionTotal = state.sessionPromotedRemoved + state.sessionSuggestedRemoved;
            if (state.ui) {
                state.ui.updateCounters(sessionTotal, totals.promoted, totals.suggested);
            }
        }

        return { promoted: promotedCount, suggested: suggestedCount };
    }

    // ==================== OBSERVER & PAGE ====================
    const observer = createObserver(scanFeed, state);

    const pageManager = createPageManager(state, observer, () => {
        state.sessionPromotedRemoved = 0;
        state.sessionSuggestedRemoved = 0;
        if (state.ui) {
            const totals = getTotalCounters();
            state.ui.updateCounters(0, totals.promoted, totals.suggested);
        }
    });

    // ==================== UI ====================
    function initUI() {
        const totals = getTotalCounters();
        state.ui = createFloatingUI({
            settings: {
                ...state.settings,
                installDate: getStored(SETTINGS_KEYS.INSTALL_DATE, 0),
                reviewThresholdDays: CONFIG.REVIEW_THRESHOLD_DAYS,
                reviewUrl: CONFIG.REVIEW_URLS.userscript,
                githubUrl: CONFIG.GITHUB_URL,
                reviewBannerDismissed: getStored(SETTINGS_KEYS.REVIEW_BANNER_DISMISSED, false),
                onDismissBanner() {
                    setStored(SETTINGS_KEYS.REVIEW_BANNER_DISMISSED, true);
                }
            },
            counters: totals,
            onToggleEnabled(enabled) {
                state.settings[SETTINGS_KEYS.ENABLED] = enabled;
                setStored(SETTINGS_KEYS.ENABLED, enabled);
                if (!enabled) {
                    observer.stop();
                } else if (state.isCurrentlyFeedPage) {
                    observer.start();
                }
            },
            onToggleDiscreet(discreet) {
                state.settings[SETTINGS_KEYS.DISCREET] = discreet;
                setStored(SETTINGS_KEYS.DISCREET, discreet);
            },
            onTogglePromoted(enabled) {
                state.settings[SETTINGS_KEYS.FILTER_PROMOTED] = enabled;
                setStored(SETTINGS_KEYS.FILTER_PROMOTED, enabled);
            },
            onToggleSuggested(enabled) {
                state.settings[SETTINGS_KEYS.FILTER_SUGGESTED] = enabled;
                setStored(SETTINGS_KEYS.FILTER_SUGGESTED, enabled);
            },
            onToggleRecommended(enabled) {
                state.settings[SETTINGS_KEYS.FILTER_RECOMMENDED] = enabled;
                setStored(SETTINGS_KEYS.FILTER_RECOMMENDED, enabled);
            },
            onScan() {
                return scanFeed();
            },
            getCounters() {
                const totals = getTotalCounters();
                return {
                    sessionTotal: state.sessionPromotedRemoved + state.sessionSuggestedRemoved,
                    totalPromoted: totals.promoted,
                    totalSuggested: totals.suggested
                };
            },
            onLanguageChange(lang) {
                state.settings[SETTINGS_KEYS.LANGUAGE] = lang;
                setStored(SETTINGS_KEYS.LANGUAGE, lang);
            },
            onPositionChange(pos) {
                state.settings[SETTINGS_KEYS.POSITION] = pos;
                setStored(SETTINGS_KEYS.POSITION, pos);
            },
            onToggleLogging(enabled) {
                state.settings[SETTINGS_KEYS.LOGGING] = enabled;
                setStored(SETTINGS_KEYS.LOGGING, enabled);
                logger.setEnabled(enabled);
            }
        });
    }

    // ==================== INIT ====================
    document.addEventListener('visibilitychange', () => {
        if (!state.isCurrentlyFeedPage) return;
        if (!state.settings[SETTINGS_KEYS.ENABLED]) return;
        document.hidden ? observer.stop() : observer.start();
    });

    // URL change detection (SPA-compatible)
    let lastUrl = location.href;

    function handleUrlChange() {
        const currentUrl = location.href;
        if (currentUrl !== lastUrl) {
            lastUrl = currentUrl;
            pageManager.handleUrlChange();
            if (state.ui) {
                state.isCurrentlyFeedPage ? state.ui.show() : state.ui.hide();
            }
        }
    }

    // Listen to history changes (SPA navigation)
    // With @grant, Tampermonkey runs in a sandbox — use unsafeWindow to patch the page's real history
    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    const originalPushState = pageWindow.history.pushState;
    const originalReplaceState = pageWindow.history.replaceState;

    pageWindow.history.pushState = function(...args) {
        originalPushState.apply(this, args);
        handleUrlChange();
    };

    pageWindow.history.replaceState = function(...args) {
        originalReplaceState.apply(this, args);
        handleUrlChange();
    };

    pageWindow.addEventListener('popstate', handleUrlChange);

    // Fallback polling for edge cases
    setInterval(handleUrlChange, 1000);

    state.isCurrentlyFeedPage = isFeedPage();

    function start() {
        applyRemoteConfig({
            async get(key) {
                try {
                    const raw = localStorage.getItem(key);
                    return raw !== null ? JSON.parse(raw) : null;
                } catch { return null; }
            },
            async set(key, value) {
                try { localStorage.setItem(key, JSON.stringify(value)); }
                catch { /* storage full */ }
            }
        }, () => new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: 'https://raw.githubusercontent.com/Hogwai/LinkedinSponsorBlock/main/remote-config.json',
                timeout: 5000,
                onload(res) {
                    try {
                        resolve(res.status === 200 ? JSON.parse(res.responseText) : null);
                    } catch { resolve(null); }
                },
                onerror() { reject(new Error('GM_xmlhttpRequest failed')); },
                ontimeout() { reject(new Error('GM_xmlhttpRequest timeout')); }
            });
        }));
        logger.setEnabled(state.settings[SETTINGS_KEYS.LOGGING]);
        initUI();
        if (state.isCurrentlyFeedPage) {
            if (state.settings[SETTINGS_KEYS.ENABLED]) observer.start();
        } else {
            state.ui.hide();
        }
    }

    if (document.body) {
        start();
    } else {
        state.waiter = new MutationObserver(() => {
            if (document.body) {
                state.waiter.disconnect();
                state.waiter = null;
                start();
            }
        });
        state.waiter.observe(document.documentElement, { childList: true });
    }

})();

// Added to the original script: stops accidental likes (double-click on posts/comments, reaction picker opening on hover).
// Selectors are guesses at LinkedIn's page: posts/comments .feed-shared-update-v2, .comments-comment-item,
// [data-urn^='urn:li:activity:'], [data-urn^='urn:li:comment:']; Like buttons .react-button__trigger,
// button[aria-label*='React'], button[aria-label*='Like'].
(function () {
    'use strict';

    const isBlockingEnabled = GM_getValue('blockAccidentalLikes', true);
    GM_registerMenuCommand(`Block accidental likes (${isBlockingEnabled ? 'on' : 'off'})`, function () {
        GM_setValue('blockAccidentalLikes', !isBlockingEnabled);
        window.location.reload();
    });
    if (!isBlockingEnabled) return;

    window.addEventListener('dblclick', function (event) {
        if (event.target instanceof Element && event.target.closest(
            ".feed-shared-update-v2, .comments-comment-item, [data-urn^='urn:li:activity:'], [data-urn^='urn:li:comment:']")) {
            // LinkedIn never sees the double-click; the browser still selects the word.
            event.stopImmediatePropagation();
        }
    }, true);

    for (const hoverEventType of ['mouseover', 'pointerover', 'mouseenter', 'pointerenter']) {
        window.addEventListener(hoverEventType, function (event) {
            if (event.target instanceof Element && event.target.closest(
                ".react-button__trigger, button[aria-label*='React'], button[aria-label*='Like']")) {
                event.stopImmediatePropagation();
            }
        }, true);
    }
})();