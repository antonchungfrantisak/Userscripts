# Userscripts

Userscripts are small scripts that change how websites behave in the browser. Mine run in [Tampermonkey](https://www.tampermonkey.net/), an extension for Chrome, Safari, Firefox and other browsers.

## Install

1. Install Tampermonkey.
2. In Chrome 138 and later, right-click the Tampermonkey icon, choose **Manage Extension** and turn on **Allow User Scripts**. Older versions of Chrome need Developer Mode instead, a switch at the top right of the page chrome://extensions.
3. Click **Install** next to a script below and confirm in Tampermonkey. From then on, Tampermonkey updates the script by itself.

## Ads and Cookie Banners

| Script | Browser | What It Does | Install |
|---|---|---|---|
| [Cookie Banner Rejecter (Chrome)](scripts/cookie-banner-rejecter-chrome.user.js) | Chrome | Rejects cookie banners, removes tracking codes from links and can clear the cookies of a site | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/cookie-banner-rejecter-chrome.user.js) |
| [Cookie Banner Rejecter (Safari and Firefox)](scripts/cookie-banner-rejecter-safari-and-firefox.user.js) | Safari, Firefox | Rejects cookie banners and removes tracking codes from links | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/cookie-banner-rejecter-safari-and-firefox.user.js) |
| [Google Sponsored Results Hider](scripts/google-sponsored-results-hider.user.js) | All | Hides sponsored results on Google Search | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/google-sponsored-results-hider.user.js) |
| [Ad Blocker](scripts/ad-blocker.user.js) | All | Blocks ads on most websites with EasyList, a public list of ad filters | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/ad-blocker.user.js) |

Cookie Banner Rejecter (Chrome) clears cookies only after you turn this on in the Tampermonkey menu. From then on, it clears the cookies of a site when the last tab of that site closes, which signs you out there. A menu entry keeps the login for sites you choose. Another entry clears the cookies of the current site at once.

Ad Blocker can block pop-ups as well. On most sites this is off. You turn it on for one site at a time in a panel that Option+Shift+L opens (Alt+Shift+L on Windows). The strictest of its pop-up settings blocks every link or form that opens another site in a new tab.

## Social Media

| Script | Browser | What It Does | Install |
|---|---|---|---|
| [Instagram Feed Cleaner](scripts/instagram-feed-cleaner.user.js) | All | Opens the Following feed, hides suggested and sponsored posts, and stops a double-click from liking a post | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/instagram-feed-cleaner.user.js) |
| [LinkedIn Feed Cleaner](scripts/linkedin-feed-cleaner.user.js) | All | Hides sponsored posts and suggestions, and blocks accidental likes | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/linkedin-feed-cleaner.user.js) |

LinkedIn Feed Cleaner still depends on Hogwai, its original author. Each time it starts, it loads its current filter settings from Hogwai's page on GitHub, the site that hosts these scripts. Its feedback link opens a form of Hogwai's, so feedback goes to Hogwai together with the script version and the language setting of the script.

## Maps, Flashcards and Website Blocking

| Script | Browser | What It Does | Install |
|---|---|---|---|
| [Google Maps to Apple Maps Redirector](scripts/google-maps-to-apple-maps-redirector.user.js) | Safari on iPhone, iPad and Mac | Opens Google Maps pages in Apple Maps | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/google-maps-to-apple-maps-redirector.user.js) |
| [Quizlet Flashcard Exporter](scripts/quizlet-flashcard-exporter.user.js) | All | Copies the flashcards of a Quizlet set as a table for a spreadsheet or the flashcard app Anki | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/quizlet-flashcard-exporter.user.js) |
| [Website Blocker](scripts/website-blocker.user.js) | All | Blocks distracting websites, by default Instagram, LinkedIn and mobile YouTube. The list can be changed in the Tampermonkey menu | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/website-blocker.user.js) |

## Credits and Licenses

Google Maps to Apple Maps Redirector, Google Sponsored Results Hider and Website Blocker are my own. The other six build on the work of other people, listed below. License texts are in the folder [licenses](licenses) next to the scripts. The two cookie scripts carry theirs at the top of the script file.

- **Cookie Banner Rejecter, both versions:** Both are based on a userscript by [Dan](https://greasyfork.org/en/users/85040-d-a-n) and on [Consent-O-Matic](https://github.com/cavi-au/Consent-O-Matic), a browser extension by Aarhus University that answers cookie banners. Both versions are under the MIT License.
- **Ad Blocker:** It uses the filter rules of [EasyList](https://easylist.to/) and the code from [Adblock Plus](https://github.com/adblockplus/adblockpluscore) that compares web addresses with these rules. The script is under the GPL 3.0 License.
- **Instagram Feed Cleaner:** It combines ideas from scripts by Big Naturals, squabbled and Jin-Cheng Guu.
- **LinkedIn Feed Cleaner:** It is based on [LinkedIn Sponsor Block](https://github.com/Hogwai/FeedSponsorBlock) by Hogwai (MIT License). I added the part that blocks accidental likes.
- **Quizlet Flashcard Exporter:** It is based on a script by ioc (AGPL 3.0 License).
