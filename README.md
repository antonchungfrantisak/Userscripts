# Userscripts

Small scripts that change how websites behave in the browser. They run in [Tampermonkey](https://www.tampermonkey.net/), an extension for Chrome, Safari, Firefox and other browsers.

## Install

1. Install Tampermonkey.
2. In Chrome, right-click the Tampermonkey icon, choose **Manage Extension** and turn on **Allow User Scripts**.
3. Click **Install** next to a script below and confirm in Tampermonkey. Tampermonkey then updates the script by itself.

## Ads and Cookie Banners

| Script | Browser | What It Does | |
|---|---|---|---|
| [Cookie Banner Rejecter (Chrome)](scripts/cookie-banner-rejecter-chrome.user.js) | Chrome | Rejects cookie banners, removes tracking codes from links and can clear the cookies of a site | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/cookie-banner-rejecter-chrome.user.js) |
| [Cookie Banner Rejecter](scripts/cookie-banner-rejecter.user.js) | Safari, Firefox | Rejects cookie banners and removes tracking codes from links | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/cookie-banner-rejecter.user.js) |
| [Google Sponsored Results Hider](scripts/google-sponsored-results-hider.user.js) | All | Hides sponsored results on Google Search | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/google-sponsored-results-hider.user.js) |
| [Homemade Adblock](scripts/homemade-adblock.user.js) | All | Blocks ads on most websites with EasyList, a public list of ad filters | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/homemade-adblock.user.js) |

## Social Media

| Script | Browser | What It Does | |
|---|---|---|---|
| [Instagram Tweaks](scripts/instagram-tweaks.user.js) | All | Opens the Following feed, hides suggested and sponsored posts, and stops a double-click from liking a post | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/instagram-tweaks.user.js) |
| [LinkedIn Tweaks](scripts/linkedin-tweaks.user.js) | All | Hides sponsored posts and suggestions, and blocks accidental likes | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/linkedin-tweaks.user.js) |

## Studying and Other

| Script | Browser | What It Does | |
|---|---|---|---|
| [Google Maps to Apple Maps](scripts/google-maps-to-apple-maps.user.js) | Safari on iPhone and iPad | Opens Google Maps pages in Apple Maps | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/google-maps-to-apple-maps.user.js) |
| [Quizlet TSV Export](scripts/quizlet-tsv-export.user.js) | All | Copies the flashcards of a Quizlet set as a table for a spreadsheet or the flashcard app Anki | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/quizlet-tsv-export.user.js) |
| [Website Blocker](scripts/website-blocker.user.js) | All | Blocks distracting websites. Instagram, LinkedIn and mobile YouTube are blocked at first; the list can be changed in the Tampermonkey menu | [**Install**](https://raw.githubusercontent.com/antonchungfrantisak/userscripts/main/scripts/website-blocker.user.js) |

## Credits and Licenses

Six of the nine scripts build on the work of other people. The license texts are in the folder [licenses](licenses).

- **Cookie Banner Rejecter, both versions:** based on a userscript by [Dan](https://greasyfork.org/en/users/85040-d-a-n) and on [Consent-O-Matic](https://github.com/cavi-au/Consent-O-Matic), a browser extension by Aarhus University that answers cookie banners (MIT License).
- **Homemade Adblock:** uses the filter rules of [EasyList](https://easylist.to/) and the code from [Adblock Plus](https://github.com/adblockplus/adblockpluscore) that compares web addresses with these rules (GPL 3.0 License).
- **Instagram Tweaks:** combines ideas from scripts by Big Naturals, squabbled and Jin-Cheng Guu.
- **LinkedIn Tweaks:** based on [LinkedIn Sponsor Block](https://github.com/Hogwai/FeedSponsorBlock) by Hogwai (MIT License). I added the part that blocks accidental likes.
- **Quizlet TSV Export:** based on a script by ioc (AGPL 3.0 License).

Google Maps to Apple Maps, Google Sponsored Results Hider and Website Blocker are my own.
