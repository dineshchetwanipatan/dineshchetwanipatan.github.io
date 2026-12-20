# Pocket Party - release report (honest status, 18 December 2026)

## What this build contains
* 30 mini-games plus 19 touch-only board games, solo vs computer or 1-4 players on one phone, tournament mode.
* Tank Battle with a real joystick, Yatzy with one roll button and a rotating board, big score boxes beside each player's pad, Exit button and pause dialog, no time limits in board games.
* Player profile (photo, name, stats), lobby win counters, local leaderboard, win streak, colorblind mode, haptics, foldable and wide layouts, reduced motion.
* Store, daily gift, lucky wheel, levels and ranks.
* **Missions:** 4-5 daily missions (coins + chest), 12 lifetime missions (XP), Wooden/Silver/Golden chests with disclosed odds.
* **Revive:** after losing to the computer, watch a rewarded ad to rewind about 4 seconds (once per match). **Remove Ads** (Rs 299) poster after every 2-3 ads.
* Play Store build flag: `window.PP_RELEASE = true` (in www/index.html). With no ad SDK connected, ad buttons and Revive are hidden. Purchases are never granted without a confirmed Google Play purchase.

## Tested by running the code (headless Chromium, desktop)
* All 30 games run with no JavaScript errors; Revive tested in every game; missions, chests, profile, remove-ads flow, layouts down to 300 px wide.
* Not testable here: real purchases, real ads, real Android devices.

## NOT done / needs you
* Build and sign the .aab (see BUILD-AND-PUBLISH.md). Host the privacy policy and `www/` (TWA route). Fill YOUR-EMAIL-HERE, YOUR-SITE and the SHA-256 fingerprint.
* Create the in-app products in Play Console and test with a licence tester.
* Real rewarded ads need AdMob through Capacitor (see extras/admob-capacitor-example.js, now updated to the current plugin style) (cannot be done in a TWA). Until then the ad features are hidden in the Play build.
* TRIPLE has its own flow and was not covered by Revive or the automated all-games run.
* Real-phone testing: touch feel, frame rate, battery, sound.
* Check Play's current target-API requirement and the closed-testing rule before upload.
* The feature graphic is from an older build.
