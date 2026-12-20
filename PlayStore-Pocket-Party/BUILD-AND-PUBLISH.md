# Pocket Party: from this folder to the Google Play Store

Google Play only accepts an Android app bundle (.aab), not an HTML file. This folder has everything else ready. I could not build or sign the .aab for you (no Android tools in my workspace), so these steps run on your own computer.

## What is in this folder
* `www/` the game as an installable web app (index.html, manifest, offline service worker, icons, `.well-known/assetlinks.json` template)
* `twa/twa-manifest.json` Bubblewrap settings (Play Billing switched on)
* `android-wrapper/capacitor.config.json` settings if you choose the Capacitor route instead
* `extras/admob-capacitor-example.js` optional example for real rewarded ads (Capacitor route only)
* `store/` icon, feature graphic, 7 fresh phone screenshots, privacy policy, listing text, form answers
* `RELEASE-REPORT.md` what is tested and what is still open

## FIRST: choose your route (this matters for money features)
The game sells things (coin and diamond packs, and the Rs 299 "Remove Ads") and shows rewarded ads. Android lets only one route do each job easily:

| | Bubblewrap / TWA (recommended) | Capacitor |
|---|---|---|
| Real-money purchases (Google Play Billing) | Works as-is (the game already uses the Digital Goods API) | Needs a billing plugin and code to connect it (`window.PPBilling`) |
| Real rewarded ads (AdMob) | NOT possible | Possible with the AdMob plugin (`extras/admob-capacitor-example.js`) |
| Needs the game hosted on https | Yes (GitHub Pages is free) | No |

**What the Play Store build does when no real ad SDK is connected:** the "Watch Ad" buttons and the Revive option are hidden (the file sets `window.PP_RELEASE = true`). Nothing is ever faked. Everything else (missions, chests, store, remove-ads purchase) still works. With the TWA route you therefore ship without ads or revive, and "Remove Ads" is then not needed (hide it or keep it as a "supporter" purchase). If you want ads and revive, use Capacitor with AdMob and also add a billing plugin.

## Step 1: Google Play developer account
* https://play.google.com/console . One-time fee US$25, identity check (can take days).
* New personal accounts must usually run a closed test with at least 12 testers for 14 days before production. Check the dashboard for the current rule.

## Step 2A: Build with Bubblewrap (TWA)
1. Put the contents of `www/` online on https (for example a GitHub Pages repo; `index.html`, `icons/`, `manifest.webmanifest`, `sw.js` and `.well-known/assetlinks.json` must be at the site root).
2. Edit `twa/twa-manifest.json`: replace every `YOUR-SITE.github.io` with your real host (and the path if the site is not at the root).
3. Install Node.js, then in a terminal: `npm i -g @bubblewrap/cli`, then `bubblewrap init --manifest https://YOUR-SITE/manifest.webmanifest` (it asks for the JDK and Android SDK and downloads them). When it asks, keep package id `com.bhavyachetwani.pocketparty`, turn **Play Billing ON**, and create a signing key. Keep the key file and passwords safe forever.
4. `bubblewrap build` creates `app-release-bundle.aab` and `assetlinks.json`.
5. Get the SHA-256 fingerprint (shown by `bubblewrap fingerprint list`; after you enrol in Play App Signing use the "App signing key" fingerprint from Play Console > Setup > App signing) and paste it into `www/.well-known/assetlinks.json`, then upload that file to your site. If this file is wrong, the app opens with a browser address bar.
6. Check `twa-manifest.json` against the current Bubblewrap docs before building: options change between versions.

## Step 2B: Build with Capacitor (only if you want real ads)
```
cd PlayStore-Pocket-Party
mkdir app && cd app
cp ../android-wrapper/capacitor.config.json .
cp -r ../www .
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor-community/admob
npx cap add android
npx cap sync android
npx cap open android
```
Then: copy `extras/admob-capacitor-example.js` to `www/ads.js`, add `<script src="ads.js"></script>` before the game's main script in `www/index.html`, put your AdMob app id into `AndroidManifest.xml` and your real rewarded ad unit id into `ads.js` (the example uses Google's test unit). Add a Play Billing plugin (for example cordova-plugin-purchase) and make it define `window.PPBilling = { buy(sku) -> Promise<boolean>, owned() -> Promise<string[]> }` (the game calls it for `remove_ads`; the coin and diamond packs use `PAY.buy` / `PAY.restore` inside the game, which you must also connect). In Android Studio: set `android:screenOrientation="portrait"`, create the launcher icon from `store/icon-512.png`, then Build > Generate Signed App Bundle.

## Step 3: Create the in-app products in Play Console (Monetize > Products > In-app products)
* `remove_ads` one-time (non-consumable), Rs 299
* Coin packs (consumable): `pp_coins_300`, `pp_coins_800`, `pp_coins_2000`, `pp_coins_5000`
* Diamond packs (consumable): `pp_dia_6`, `pp_dia_15`, `pp_dia_40`, `pp_dia_100`
Exact amounts and prices are in `store/listing.md`. Activate each product.

## Step 4: Create the app and fill the forms
1. Create app: name "Pocket Party: 48 Games", Free.
2. App content forms: use `store/data-safety-and-rating.md` (this build has in-app purchases and random reward chests; if you add real ads, answer the ads questions as written there).
3. Privacy policy: put `store/privacy-policy.html` online and paste the link. Replace YOUR-EMAIL-HERE first.
4. Store listing: text from `store/listing.md`, icon, feature graphic, at least 4 screenshots.
5. Release the .aab to an **internal test** track first, add your Gmail as a licence tester, and make a test purchase (testers are not charged). Then closed test, then production.

## Good to know
* Chest odds are shown inside the game (Missions > Chests). Keep them: Play requires loot-box odds to be disclosed.
* Purchases and coins are stored on the device only (no server). Uninstalling loses coins; "Remove Ads" is restored from Google Play on start-up.
* Fonts load from Google Fonts when online and fall back offline; bundle IBM Plex in `www/` for an identical offline look.
* The app name may already be taken on Play; use a variation if so.
* Test on a real phone before you submit. I tested in a desktop browser only.
