# Google Play store listing (copy and paste into Play Console)

**App name (max 30):** Pocket Party: 48 Games
**Short description (max 80):** 30 mini-games + 19 board games. Solo or 2-4 friends on one phone. Offline.

## Full description (max 4000)
Pocket Party turns one phone into a game night. Put it on the table, pick your corner and play with 2, 3 or 4 friends, or play solo against the computer on Easy, Medium or Hard. It works offline and needs no account.

30 mini-games, all quick, loud and easy to learn:
* Classic: Thunder Strike, Tug of War, Red Light Green Light, Balloon Pump, Hurdle Run
* Racing: Traffic Dodge, Flap Fly, Gravity Flip, Meteor Storm, Moon Lander
* Aim: Archery Range, Mini Golf (5 courses), Block Tower, Hoop Shot
* Arena: Hot Bomb, Broken Tiles, Tank Battle (real thumb joystick), Sumo Ring, Snake Duel, Paint Rush, Blob Battle, Wall Pong
* Reflex: Jump Rope, Whack a Mole, Beat Tap, Alien Blaster
* Brain: Yatzy Dice, Maze Runner, Color Clash

Plus a Board Games corner with 19 touch-only classics: Ludo, Snakes & Ladders, Chess, Checkers, Four in a Row, Tic-Tac-Toe, Yatzy, Sea Battle, Dots and Boxes, Gomoku, Nine Men's Morris, Code Breaker, Reversi, Mancala, Chinese Checkers, Dominoes, Carrom, Backgammon and Property Tycoon.

Play one game, or start a Tournament: random games, points for every place, and a winner at the end.

Make it yours:
* Daily missions and big lifetime goals that earn coins, XP and treasure chests
* Level up through ranks from Rookie to Mythic
* Unlock characters, hats, effects, tank skins and car paints in the Store
* Player profile with your own photo, name and stats
* Daily gift, free lucky wheel, win streaks and a local leaderboard
* Colorblind mode, vibration feedback and reduced-motion support

Perfect for car rides, family time, school breaks and parties.

## Other fields
* Category: Games > Casual (or Games > Party)
* Tags: party game, multiplayer, local multiplayer, mini games, offline
* Contact email: your own email
* Privacy policy URL: host store/privacy-policy.html somewhere public and paste the link
* Price: Free. Mark: **Contains in-app purchases**. Mark **Contains ads** only if you connect real ads (Capacitor + AdMob route).

## Graphics (already in this folder)
* App icon: store/icon-512.png . Feature graphic: store/feature-graphic-1024x500.png . Phone screenshots: store/screenshots/phone-1.png ... phone-7.png (1080 x 1920, upload at least 4). The older feature graphic still shows the previous look: replace it if you like.

---
## In-app products (Play Console > Monetize > In-app products)
* **remove_ads** one-time product, Rs 299: removes mandatory ads for that player. Optional reward videos still work. Not consumable (the game acknowledges it).
* Coin packs (consumable): pp_coins_300 = 3,000 coins (Rs 30), pp_coins_800 = 8,000 (Rs 79), pp_coins_2000 = 20,000 (Rs 149), pp_coins_5000 = 50,000 (Rs 299).
* Diamond packs (consumable): pp_dia_6 (Rs 30), pp_dia_15 (Rs 69), pp_dia_40 (Rs 169), pp_dia_100 (Rs 399).
* Premium cosmetics are bought with diamonds only. Treasure chests are earned by completing missions, never sold for money.
* Set the Rs price and let Play convert it for other countries. The game shows Play's local price when Google Play is reachable.
* Chest drop rates (shown in the game): Wooden: diamond 2%, rare item 2%. Silver: diamond 6%, rare item 5%. Golden: diamond 15%, rare item 12% (1% of rare drops can be a premium item). Every chest gives coins. Items a player already owns are never given twice.
* Payment code uses the Digital Goods API, which works only in a Trusted Web Activity (Bubblewrap route, game hosted on https). In Capacitor, connect a Play Billing plugin first.
* Coins, diamonds and items are stored on the device only. Test with a licence-tester account on an internal test track.
