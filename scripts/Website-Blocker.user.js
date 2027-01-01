// ==UserScript==
// @name         Website Blocker
// @namespace    personal-website-blocker
// @version      1.0.4.1
// @updateURL    https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Website-Blocker.user.js
// @downloadURL  https://raw.githubusercontent.com/antonchungfrantisak/Userscripts/main/scripts/Website-Blocker.user.js
// @icon         data:image/png;base64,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
// @description  Block distracting websites with an editable list and Tampermonkey menu commands.
// @author       Anton Chung Frantisak
// @license      MIT
// @match        http://*/*
// @match        https://*/*
// @noframes
// @run-at       document-start
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_notification
// ==/UserScript==

(function () {
    'use strict';

    /*
     * Add sites here if you prefer editing the script.
     *
     * Examples:
     *   'reddit.com'              blocks reddit.com and subdomains
     *   'youtube.com/shorts'      blocks matching paths
     *   '*.example.com'           blocks example.com and subdomains
     *   '/\\/watch\\?v=/'         blocks URLs matching this regular expression
     */
    const EDITABLE_BLOCKS = [
        // 'reddit.com',
        // 'x.com',
        // 'youtube.com/shorts',
    ];

    const STORAGE_KEY = 'websiteBlocker.rules.v1';
    const ALLOW_ONCE_PREFIX = 'websiteBlocker.allowOnce:';
    const BLOCK_MESSAGE = 'haha, nice try. GET BACK TO WORK';

    registerMenuCommands();

    const match = findBlockMatch(location.href);
    if (match && !consumeAllowOnce(location.href)) {
        blockCurrentPage(match);
    }

    function registerMenuCommands() {
        GM_registerMenuCommand('Block this site', function () {
            addRule(hostRuleFor(location.hostname));
        });

        GM_registerMenuCommand('Block this page path', function () {
            addRule(location.hostname.toLowerCase() + normalizePath(location.pathname));
        });

        GM_registerMenuCommand('Unblock this site', function () {
            removeRulesForHost(location.hostname);
        });

        GM_registerMenuCommand('Show block list', function () {
            alert(formatRuleList());
        });

        GM_registerMenuCommand('Replace saved block list...', function () {
            replaceSavedRules();
        });
    }

    function findBlockMatch(rawUrl) {
        const url = parseUrl(rawUrl);
        if (!url) return null;

        const rules = getAllRules();
        for (const rule of rules) {
            if (doesRuleMatch(rule, url)) {
                return rule;
            }
        }

        return null;
    }

    function getAllRules() {
        return EDITABLE_BLOCKS.map(function (pattern) {
            return normalizeRule(pattern, 'editable');
        }).concat(getSavedRules().map(function (pattern) {
            return normalizeRule(pattern, 'saved');
        })).filter(Boolean);
    }

    function getSavedRules() {
        const value = GM_getValue(STORAGE_KEY, ['instagram.com', 'linkedin.com', 'm.youtube.com']);
        if (!Array.isArray(value)) return [];

        return value
            .map(function (rule) { return String(rule).trim(); })
            .filter(Boolean);
    }

    function saveRules(rules) {
        const unique = [];
        const seen = Object.create(null);

        rules.forEach(function (rule) {
            const cleanRule = String(rule).trim().toLowerCase();
            if (!cleanRule || seen[cleanRule]) return;
            seen[cleanRule] = true;
            unique.push(cleanRule);
        });

        GM_setValue(STORAGE_KEY, unique);
    }

    function addRule(pattern) {
        const cleanPattern = String(pattern || '').trim().toLowerCase();
        if (!cleanPattern) return;

        const rules = getSavedRules();
        if (!rules.includes(cleanPattern)) {
            saveRules(rules.concat(cleanPattern));
        }

        notify('Blocked: ' + cleanPattern);
    }

    function removeRule(pattern) {
        const cleanPattern = String(pattern || '').trim().toLowerCase();
        if (!cleanPattern) return false;

        const previousRules = getSavedRules();
        const nextRules = previousRules.filter(function (rule) {
            return rule !== cleanPattern;
        });

        saveRules(nextRules);
        return nextRules.length !== previousRules.length;
    }

    function removeRulesForHost(hostname) {
        const host = normalizeHost(hostname);
        const previousRules = getSavedRules();
        const nextRules = previousRules.filter(function (rule) {
            const normalized = normalizeRule(rule, 'saved');
            return !normalized || !matchesHost(host, normalized.host);
        });

        saveRules(nextRules);
        notify(nextRules.length === previousRules.length ? 'No saved rule matched this site.' : 'Unblocked this site.');
    }

    function replaceSavedRules() {
        const currentRules = getSavedRules().join('\n');
        const input = prompt('One blocked site or URL pattern per line:', currentRules);
        if (input === null) return;

        const rules = input
            .split(/\r?\n/)
            .map(function (line) { return line.trim(); })
            .filter(function (line) { return line && !line.startsWith('#'); });

        saveRules(rules);
        notify('Saved ' + rules.length + ' block rule' + (rules.length === 1 ? '.' : 's.'));
    }

    function formatRuleList() {
        const editableRules = EDITABLE_BLOCKS.filter(Boolean);
        const savedRules = getSavedRules();
        const lines = [];

        lines.push('Editable rules in script:');
        lines.push(editableRules.length ? editableRules.join('\n') : '(none)');
        lines.push('');
        lines.push('Saved rules from Tampermonkey menu:');
        lines.push(savedRules.length ? savedRules.join('\n') : '(none)');

        return lines.join('\n');
    }

    function normalizeRule(pattern, source) {
        let cleanPattern = String(pattern || '').trim();
        if (!cleanPattern || cleanPattern.startsWith('#')) return null;

        if (cleanPattern[0] === '/' && cleanPattern.lastIndexOf('/') > 0) {
            const lastSlash = cleanPattern.lastIndexOf('/');
            const expression = cleanPattern.slice(1, lastSlash);
            const flags = cleanPattern.slice(lastSlash + 1);

            try {
                return {
                    display: cleanPattern,
                    pattern: cleanPattern,
                    regex: new RegExp(expression, flags),
                    source: source,
                    type: 'regex'
                };
            } catch (_) {
                return null;
            }
        }

        cleanPattern = cleanPattern.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '');
        cleanPattern = cleanPattern.split(/[?#]/)[0];

        const slashIndex = cleanPattern.indexOf('/');
        const host = normalizeHost(slashIndex === -1 ? cleanPattern : cleanPattern.slice(0, slashIndex));
        const path = slashIndex === -1 ? '/' : normalizePath(cleanPattern.slice(slashIndex));

        if (!host) return null;

        return {
            display: cleanPattern,
            host: host,
            path: path,
            pattern: cleanPattern,
            source: source,
            type: 'host'
        };
    }

    function doesRuleMatch(rule, url) {
        if (rule.type === 'regex') {
            return rule.regex.test(url.href);
        }

        return matchesHost(url.hostname, rule.host) && url.pathname.startsWith(rule.path);
    }

    function matchesHost(actualHost, ruleHost) {
        const host = normalizeHost(actualHost);
        const cleanRuleHost = normalizeHost(ruleHost).replace(/^\*\./, '');

        return host === cleanRuleHost || host.endsWith('.' + cleanRuleHost);
    }

    function normalizeHost(hostname) {
        return String(hostname || '')
            .trim()
            .toLowerCase()
            .replace(/^https?:\/\//, '')
            .replace(/^www\./, '')
            .replace(/\/.*$/, '');
    }

    function normalizePath(pathname) {
        if (!pathname || pathname[0] !== '/') return '/' + (pathname || '');
        return pathname;
    }

    function hostRuleFor(hostname) {
        return normalizeHost(hostname);
    }

    function parseUrl(rawUrl) {
        try {
            const url = new URL(rawUrl);
            url.hostname = normalizeHost(url.hostname);
            return url;
        } catch (_) {
            return null;
        }
    }

    function consumeAllowOnce(rawUrl) {
        const key = ALLOW_ONCE_PREFIX + rawUrl;
        if (sessionStorage.getItem(key) !== '1') return false;

        sessionStorage.removeItem(key);
        return true;
    }

    function allowOnce(rawUrl) {
        sessionStorage.setItem(ALLOW_ONCE_PREFIX + rawUrl, '1');
        location.reload();
    }

    function blockCurrentPage(rule) {
        const blockedUrl = location.href;
        let renderAttempts = 0;

        renderBlockScreen(rule, blockedUrl);

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', function () {
                renderBlockScreen(rule, blockedUrl);
            }, { once: true });
        }

        const renderTimer = setInterval(function () {
            renderAttempts += 1;
            renderBlockScreen(rule, blockedUrl);

            if (renderAttempts >= 20) {
                clearInterval(renderTimer);
            }
        }, 100);
    }

    function renderBlockScreen(rule, blockedUrl) {
        const html = document.documentElement;
        const body = document.body;
        if (!html || !body) return;

        document.title = BLOCK_MESSAGE;
        html.setAttribute('lang', 'en');
        html.style.cssText = [
            'margin:0!important',
            'min-height:100%!important',
            'background:#111!important',
            'color:#fff!important',
            'visibility:visible!important'
        ].join(';');

        body.style.cssText = [
            'margin:0!important',
            'min-height:100vh!important',
            'display:grid!important',
            'place-items:center!important',
            'background:#111!important',
            'color:#fff!important',
            'font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important',
            'visibility:visible!important',
            'overflow:hidden!important'
        ].join(';');

        const main = document.createElement('main');
        main.style.cssText = [
            'width:min(1100px,calc(100vw - 32px))!important',
            'padding:24px!important',
            'text-align:center!important',
            'visibility:visible!important'
        ].join(';');

        const headline = document.createElement('h1');
        headline.textContent = BLOCK_MESSAGE;
        headline.style.cssText = [
            'margin:0!important',
            'display:block!important',
            'font-size:clamp(44px,10vw,118px)!important',
            'line-height:.95!important',
            'font-weight:900!important',
            'letter-spacing:0!important',
            'overflow-wrap:anywhere!important',
            'color:#fff!important',
            'background:transparent!important',
            'visibility:visible!important',
            'opacity:1!important'
        ].join(';');

        const actions = document.createElement('div');
        actions.style.cssText = [
            'position:fixed!important',
            'left:16px!important',
            'right:16px!important',
            'bottom:16px!important',
            'display:flex!important',
            'justify-content:center!important',
            'flex-wrap:wrap!important',
            'gap:10px!important',
            'visibility:visible!important'
        ].join(';');

        const backButton = createBlockButton('Go back', true);
        backButton.id = 'go-back';
        const allowButton = createBlockButton('Allow once', false);
        allowButton.id = 'allow-once';
        const removeButton = createBlockButton(rule.source === 'saved' ? 'Remove rule' : 'Editable rule', false);
        removeButton.id = 'remove-rule';

        main.appendChild(headline);
        actions.appendChild(backButton);
        actions.appendChild(allowButton);
        actions.appendChild(removeButton);
        body.textContent = '';
        body.appendChild(main);
        body.appendChild(actions);

        allowButton.addEventListener('click', function () {
            allowOnce(blockedUrl);
        });

        backButton.addEventListener('click', function () {
            if (history.length > 1) {
                history.back();
                return;
            }

            location.replace('about:blank');
        });

        removeButton.addEventListener('click', function () {
            if (removeRule(rule.pattern)) {
                location.reload();
                return;
            }

            alert('This rule is in EDITABLE_BLOCKS. Remove it from the script to unblock it.');
        });

        try {
            window.stop();
        } catch (_) {}
    }

    function createBlockButton(text, primary) {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = text;
        button.style.cssText = [
            'min-height:40px!important',
            'border:1px solid ' + (primary ? '#f7c948' : '#7b8794') + '!important',
            'border-radius:6px!important',
            'padding:0 14px!important',
            'background:' + (primary ? '#f7c948' : '#ffffff') + '!important',
            'color:#111!important',
            'font:16px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif!important',
            'cursor:pointer!important',
            'visibility:visible!important',
            'opacity:1!important'
        ].join(';');

        return button;
    }

    function notify(message) {
        try {
            GM_notification({
                title: 'Website Blocker',
                text: message,
                timeout: 2500
            });
        } catch (_) {
            alert(message);
        }
    }
})();
