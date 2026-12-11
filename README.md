# Path to Immortality

An idle cultivation game in the xianxia style. You raise a mortal through eleven realms to True Immortal. Progress continues while you are away, and you play short bullet-hell runs in the Secret Realm. It is inspired by Overmortal and *Mortal to Immortal: Idle RPG*.

It runs in any modern browser on desktop or mobile, and it can be installed like an app.

## Playing

Play it at **https://flsgpn.github.io/MyXianxiaGame/**. GitHub Pages deploys it from `main` automatically on every push.

**Installing it as an app:**
- **Android (Chrome):** menu › *Add to Home screen* / *Install app*.
- **iPhone/iPad (Safari):** Share › *Add to Home Screen*.
- **Desktop (Chrome/Edge):** the install icon in the address bar.

After the first visit, the game also works offline.

## The game

### Cultivation
- **Realms.** There are eleven major realms: Mortal, Qi Condensation, Foundation Establishment, Core Formation, Nascent Soul, Soul Transformation, Void Refinement, Body Integration, Mahayana, Tribulation Transcendence and True Immortal. Each has its own stages.
- **Bottlenecks.** Qi fills toward the next stage and stops at a bottleneck. You always break through by hand; there is no automatic breakthrough.
  - **Minor stages** break through as soon as you press the button.
  - **Major realms** need a heavenly tribulation. You enter seclusion, wait out the countdown, and then press *Face the heavenly tribulation*, which rolls success or failure. A success plays a full-screen breakthrough moment with the realm's portrait. A failure brings a recovery wait and a better chance next time.
- **Seclusion.** While your qi sits full at a bottleneck, you age at a quarter of the normal rate.
- **Condensed qi.** Qi gathered past a bottleneck is condensed and stored, up to four bottlenecks' worth. At minor stages it carries over into the next stages. At major realms, each bottleneck's worth gives +5% tribulation chance, up to +20%.
- **Lifespan.** Each realm has a lifespan, at about one year per minute. When it runs out, you reincarnate.
- **Spirit root.** A random root is rolled each life, from Trash to Chaos Spirit Body. It multiplies qi.
- **Cultivation arts.** These are cooldown abilities: Grand Circulation, Moonlight Absorption, Sect Patrol and Herb Foraging.
- **Respira.** Spirit flames drift into the scene every 5 minutes, up to 20 a day. Tap them to absorb their qi.
- **Away time.** Up to 12 hours away are simulated when you return, and you get a *Return from seclusion* report.

### Tabs
| Tab | What it holds |
|---|---|
| **Techniques** | Qi, attack and health techniques, bought with spirit stones. Their levels are capped per major realm. |
| **Abode** | Disciples, elders, stone veins and the Grotto-Heaven (stone and herb income), the Energy Array (qi, capped per realm) and the spirit garden, with an optional garden spirit puppet that harvests and replants for you. |
| **Alchemy** | Furnaces that refine pills in five rarities, from Common to Legendary. Pills go to a backpack, with a daily limit on how many you can take. Your alchemy rank is kept across lives. |
| **Pavilion** | A shop that restocks on every breakthrough: pills, herbs, spirit ore, technique jade slips and curios. |
| **Secret Realm** | The bullet-hell mode (see below), Secret Realm training upgrades and the Azure Frost Sword. |
| **Adventure** | Automatic hunting in ten zones, for stones and herbs. |
| **Missions** | Daily goals and timed sect missions. |
| **Rebirth** | Reincarnation and Insight upgrades, saves and cloud save, and the Hall of Feats. |
| **Chronicle** | The log of everything that happened. |

### Secret Realm
- **Runs.** These are short top-down bullet-hell fights in ten illustrated arenas, from the Misty Bamboo Grove to the Celestial Battlefield. Each arena covers several floors and ends with its own guardian.
- **Guardians.** Each guardian has its own set of attack patterns: rings, spirals, fans, crossing streams, sweeping walls, bullet rain, accelerating bursts, homing orbs, summoned minions and charges.
- **Controls.**
  - Move with WASD or the arrow keys, or the on-screen joystick on touch screens.
  - **Space** dashes, with a short cooldown.
  - **Esc** or **P** pauses.
  - **1–3** picks a skill when you level up.
- **Skills during a run.** Flying Sword Array, Sword Heart, Vermilion Fireball, Frost Lotus Aura, Mountain Guard Stones, Evergreen Vitality, Heaven's Judgement, Cloud-Treading Step and Golden Bell Shield.
- **Drops.**
  - Qi orbs.
  - Spirit peaches, which heal 25% health.
  - The Qi Vortex, which pulls in every orb on the field.
- **Floor rewards.** Each first clear gives stones, herbs, spirit ore, +3% gains for the rest of the life, and a curio every 5 floors.
- **Instant conquest.** When floors are rated Easy for you, they can be conquered instantly for their first-clear rewards.
- **Repeating floors.** A cleared floor can be swept with a token or replayed for free.
- **Training.** Spirit ore buys permanent Secret Realm upgrades: attack speed, movement speed, pickup radius and extra flying swords. It also refines the Azure Frost Sword.

### Across lives
- **Insight.** Earned when you reincarnate, and spent on permanent upgrades: qi, fortune, battle, longevity, breakthrough chance and better roots.
- **Hall of Feats.** 35 milestones, including realms reached, floors cleared, foes slain, flames, pills, missions, daily goals and lives. Each one grants a small permanent bonus.
- **Name.** You can change your name by tapping it in the header, and optionally keep it in future lives.

### Sound
Everything is synthesised in the browser; the game has no audio files.
- **Calm theme:** a soft guqin-style theme plays in the cultivation view.
- **Secret Realm theme:** a more driving theme plays during runs.
- **Effects:** soft click sounds, plus quiet effects for pickups, upgrades and breakthroughs.
- **Mute:** the ♫ button next to your name. The setting is remembered per device.

## Saves
- **Local saves.** The game saves to the browser every few seconds, under the localStorage key `xianxia-idle-v1`.
- **Save code.** *Rebirth › Save* has a copyable save code, to back up or move progress by hand.
- **Cloud save.** Sign in with your email under *Rebirth › Save*. Use the same email on every device and your progress follows you.
  - **Uploads.** Each device uploads about every 30 seconds, and when the game goes to the background.
  - **Conflicts.** If two devices both have progress the other doesn't, the game asks which to keep. It never overwrites silently.
  - **Comparing.** *Compare with cloud save* lets you choose by hand.
- **The Claude version** of the game uses the player's Claude account for cloud saves instead of Supabase.

## Implementation

The whole game is one self-contained page. There's no build step and no framework.

| File | Purpose |
|---|---|
| `index.html` | All markup, styles and game code. |
| `img/` | Midjourney art. `backdrop.jpg` is the cultivation scene. `p0`–`p10.jpg` are the realm portraits, and the `…L.jpg` files are their large versions. `z-*.jpg` are the ten Secret Realm arenas. `c-*.jpg` are curio icons. `s-*.png` are sprites: the player, the flying sword, and the first arena's enemies. |
| `manifest.webmanifest`, `icon-*.png` | App install metadata and icons. |
| `sw.js` | Service worker for offline play. Pages load from the network first, so updates arrive. Images and fonts are cache-first. Cloud-save requests are never cached. |

**Notes for editing:**
- **Updating assets.** After replacing an image in `img/`, change the `CACHE` name in `sw.js` (for example `pti-v2` → `pti-v3`). Otherwise installed copies keep serving the old file.
- **Running locally.** Opening `index.html` straight from disk works for playing. Installing as an app, offline play and the service worker need https or `localhost`.
- **The game loop.** Cultivation ticks every 250 ms, in a `tick(dt)` function. `simulate(seconds)` replays time spent away in steps. The Secret Realm runs on a canvas, with its own `requestAnimationFrame` loop.
- **Balance.** The pacing is tuned so a full first run, Mortal to True Immortal, takes roughly a day of normal play. The main levers:
  - The `req` stage-requirement curve.
  - The technique level cap `TCAP`.
  - `YPS`, the years per second.
- **The path choice** (Corporia/Magicka) is still in the code but switched off with `PATH_ON = false`. It is kept for a possible future play-style option.

### Cloud save setup (Supabase)
- **Where it's configured.** The project URL and publishable key are set at the top of the cloud-save section in `index.html`, as `SUPA_URL` and `SUPA_KEY`.
- **The public key.** The publishable key is meant to be public. Never put the secret / `service_role` key in the page.
- **The library.** The sign-in library (`@supabase/supabase-js`) is loaded from jsDelivr.

**One-time setup in the Supabase dashboard:**
1. **SQL Editor.** Run:
   ```sql
   create table public.saves (
     user_id uuid primary key default auth.uid() references auth.users on delete cascade,
     data text not null,
     t bigint not null,
     dev text,
     updated_at timestamptz default now()
   );
   alter table public.saves enable row level security;
   create policy "read own save"   on public.saves for select to authenticated using ((select auth.uid()) = user_id);
   create policy "create own save" on public.saves for insert to authenticated with check ((select auth.uid()) = user_id);
   create policy "update own save" on public.saves for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
   grant select, insert, update on public.saves to authenticated;
   notify pgrst, 'reload schema';
   ```
2. **Authentication › URL Configuration.** Set *Site URL* and *Redirect URLs* to the game's address.
3. **Sign-in by email link.** The default Supabase email works without changes. A sign-in link opens in the phone's browser, not in an installed iPhone home-screen app. (On Android, an app installed from Chrome shares Chrome's sign-in.)
