/* OPTIONAL - only for the Capacitor route (NOT needed for the Bubblewrap/TWA or PWABuilder route; those cannot show AdMob ads).
   Install in your Capacitor project:  npm i @capacitor-community/admob   then   npx cap sync
   (pick the plugin version that matches your Capacitor version: see the plugin README on npm/GitHub).
   Put your AdMob APP id in android/app/src/main/AndroidManifest.xml inside <application> as:
     <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY"/>
   Copy this file to www/ads.js and add <script src="ads.js"></script> BEFORE the game's main script in www/index.html.
   The game only needs window.PPAds.rewarded() to return a Promise that is TRUE when the player watched the ad to the end. */
(function () {
  const cap = window.Capacitor; const AdMob = cap && cap.Plugins && cap.Plugins.AdMob; if (!AdMob) return;
  /* Google's official TEST rewarded ad unit. Replace with YOUR rewarded ad unit id before release (and never click your own live ads). */
  const UNIT = 'ca-app-pub-3940256099942544/5224354917';
  const ready = Promise.resolve(AdMob.initialize({})).catch(() => {});
  window.PPAds = {
    async rewarded() {
      await ready; let earned = false, sub = null;
      try {
        sub = await AdMob.addListener('onRewardedVideoAdReward', () => { earned = true; });
        await AdMob.prepareRewardVideoAd({ adId: UNIT });
        const item = await AdMob.showRewardVideoAd();   /* resolves when the ad is closed; newer plugin versions return the reward item */
        return !!(earned || (item && (item.amount || item.type)));
      } catch (e) { return false; }
      finally { try { sub && sub.remove(); } catch (e) {} }
    }
  };
})();
