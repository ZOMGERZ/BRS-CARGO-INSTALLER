# BRS: CARGO changelog

<!--
This file is what players see. The game shows it in the WHAT'S NEW window
the first time it starts after an update (and from WHAT'S NEW on the main
menu), the release workflow puts the same text on the GitHub release, and
brscargo.net shows it under Patch notes.

How to write an entry:
- One "## <version> · <YYYY-MM-DD>" heading per release, newest first. The
  version must match Cargo.toml (a test fails if the running version has no
  entry). Leave the date off while the release is still being put together;
  add it on release day.
- An optional one-line headline right under the heading.
- Then "### New", "### Improved" and/or "### Fixed", each a list of "- " lines.
- Write for players, not developers: what changed for them, in plain words.
  No PR numbers, file names, net versions or code names.
- A version that never went public gets folded into the next one that did.
-->

## 0.2.79 · 2026-12-17

### New
- Render scale (Settings > Graphics): draw the 3D world smaller than your window and stretch it to fit, for a big frame-rate boost on weak PCs. Menus, the HUD and text stay sharp.

### Improved
- The Low preset now really is for weak PCs (integrated graphics, old laptops): besides no shadows it also sets the lightest effects, small textures, no bloom, few ragdolls and a 67% render scale. Medium, High and Ultra now set effects, ragdolls, bloom and texture quality too.
- On a first launch with integrated or entry-level graphics, the game starts on the Low preset instead of High.
- Every map runs a little faster on every PC: the sky light is worked out once when the map loads instead of again every single frame.
- Map lamps no longer cast shadows when Shadows is set to Off or Low.

## 0.2.78 · 2026-12-17
### Fixed
- Every bot match on your PC now goes through the same pre-match lobby and map vote as online play, and the lobby says why you're offline: when the online server can't be reached or is on a different version, when the account server is down, when you pick PLAY BOTS INSTEAD without logging in, and when your party leader plays bots. Before, these dropped you straight into a match.
- Graphics cards with 8 GB of video memory or less now start on High textures instead of Ultra (once; you can raise it again in Settings), so big 40-player matches don't run out of memory.

## 0.2.77 · 2026-12-16
Trenchline, a new 20v20 mode on Seventh Fall, and a new Team Deathmatch map: Greenhook.

### New
- Trenchline, a new 20v20 mode: push the front line sector by sector across Seventh Fall, a Haven farm valley cut by a maze of trenches. Take the enemy's command posts all the way to their HQ; if time runs out, the side holding more ground wins.
- Seventh Fall: trenches lined with timber, corrugated iron and sandbags, dugouts and tunnels, the drained Basin and its pump house, a crashed hauler, wire and craters across no-man's land, under rain and distant shelling.
- TRENCHLINE tab on the season ladder.
- Greenhook (Team Deathmatch Standard, 8v8): a jungle farm station on Haven where the Sallow river hooks below the ridge. Fight hut to hut across stilt decks and plank walkways, wade the creek, take the Longhouse standing in the water, run the Deadfall Log over Spill Falls or slip through the cave behind them, and crawl through the Heron Six, a crashed cargo lifter lying bank to bank. Late-afternoon sun after rain, a squall rolls through mid-match, and gunfire sends birds bursting out of the canopy.

### Improved
- Open House looks much more real: the containers, concrete barriers, sandbag walls, fences, railings, hedges, sofas, beds, kitchens, wall frames and building supplies are now detailed scanned models, and the yards and the stockyard behind them are full of site gear. Cover is exactly where it was.

### Fixed
- Some garden plants on Open House were invisible.
- A rare crash while loading maps with lots of detailed models.
- The game could close if the scoreboard was open during the loadout countdown at the start of a match.

## 0.2.76 · 2026-12-15
Open House, a new Team Deathmatch map; SHANNON gets its own body; FRIENDS gets a whole new look.

### New
- Open House, a new 8v8 Team Deathmatch map on Hearthside Close, the one finished street of Firstfall. Fight through two show homes and two half-built houses round Pod One, the drop pod in the middle of the street, or flank through the storm channels and the culverts under the road.
- Every few minutes the street puts on its open house: the garage doors roll up, the porch lights come on and the sprinklers start, opening new ways through the houses for 40 seconds.
- The match starts at golden hour and a storm rolls in as it goes on: clouds, rain on the streets, lightning and thunder by the end.
- If the enemy pushes deep into your half, the spawns swap sides so nobody gets trapped in their own yard.
- SHANNON has its own body: a slender faceted graphite frame with glowing signal-gold lines and a smoked-glass crown. The lattice of light inside the crown turns slowly while it thinks, spins fast in a fight, and stops when it goes down.
- RECENT tab in FRIENDS: the last 20 players from your online matches, with their nameplates, so you can add someone you just played with.
- ADD FRIEND shows the player's nameplate before you send, so you never add the wrong person.
- Friend profiles: press V (or PROFILE) on any friend or recent player to see their nameplate, showcase badges, season place and career numbers. In the menu their banner hangs behind your operator.

### Improved
- FRIENDS has a whole new look. No more black box: like PROFILE, the menu fades, your operator steps to the left and your friends fill the right side. Every friend shows as their own nameplate, with where they are in plain words (mode, map and how long they've been in), sorted by in a match, online, then offline.
- Your party is always in view at the top of FRIENDS: four seats with the leader tag, people still deciding, + INVITE seats, and SHANNON's gold seat (click it to bring SHANNON along or send it home; GRADE picks how sharp it plays).
- Pick a friend and you get one main button (JOIN, INVITE TO MATCH or PARTY INVITE), PROFILE, and ··· for remove and block. Keys: arrows pick, Enter, P party invite, V profile, Tab next tab, F add a friend, R closes.
- Friends now see "In a lobby" while you're in a pre-match lobby, and can join you there.
- The invite pop-up moved to the bottom right with the sender's nameplate, the map, a JOIN button and a bar that shows how long it stays up.

### Fixed
- Name tags no longer show through the scoreboard or the loadout screen.
- SHANNON's radio line moves up while the KILLED BY card is on screen, so the two don't overlap.

## 0.2.75 · 2026-12-15
SHANNON: a star AI squadmate who can join your team.

### New
- SHANNON, the star AI player, can join your team. Invite it from the PARTY tab (or Settings > Gameplay > SHANNON squadmate) and pick how sharp it plays: Student, Tutor or Headmaster. It takes a bot's seat on your team in every mode (in Lone Wolf it's a rival with a bounty on its head: +2 points and +150 score for taking it down), plays by the same rules as everyone, and never picks up a core.
- Press H to give SHANNON orders: follow, hold, push, defend, or let it make its own call. It talks to you over the radio in the bottom left, and wears a gold AI chip on its name tag.

### Improved
- CHOOSE A MODE: the M.R.C. MATCHUP picker (and its F key) is gone. You already pick your side when you join an M.R.C. Retrieval match, so it wasn't needed.

### Fixed
- Parties: when the party leader finds a match, the rest of the party now follows them into the pre-match lobby straight away (they used to show up only after the match had started). Members who were searching or sitting in another lobby follow too.

## 0.2.74 · 2026-12-14

### Improved
- Updates are smaller again: the banner, nameplate and badge art now comes as its own game data download, so it only downloads again when it changes.

### Fixed
- LOADOUT: the armor set you wear is pictured first, and a picture only appears once it's finished (no more empty or dark cards filling in, or black silhouettes, just after launch).

## 0.2.73 · 2026-12-14
A new look for the LOADOUT page, plus new and remade banners, nameplates and badges.

### New
- 16 new banners: a Standard for each flagship map (win 50 there), Meridian, Severed and Reclaimer Colours (win 50 on that side), Tender's Eye and Long Fall for M.R.C. Hunters, Hot Cell Runner for Freerunner, and season banners for the Top 500, Top 100, Top 10 and Preseason Founders.
- 20 new nameplates: a plate for each flagship map's mastery, M.R.C. Hunters plates (Long Fall, Tender Swarm, Lifter), side plates, Jet Trail (100 M.R.C. Retrieval wins), Overload (earn the What?! Over 9000 scouter) and new prestige plates for Ranger, Veteran, Centurion, Praetorian, M.R.C. Expert and Radiant.
- 26 Mk II nameplates: remade versions of Hazard Line, Meridian Glass, Severed Cloth, Threshold Ring, Hulkyard Rust, Crownline Blue Hour, Seed Vault, Grid Circuit, Signal Static, Storm Cell, Thermite, Night Market, Vigil Aurora, Red Tiger, Solar Flare, Ninety-Nine, Bronze, Silver, Gold, Victor, Marksman, Turret Breaker, Hot Cell, Season Podium, Season Veteran and Preseason Founder. The originals stay exactly as they were, and each Mk II unlocks together with its original.
- 9 new badges to go with them: side colours, Hunter, Tender Breaker, Lifter, Jet Wing, Freerunner and Over 9000.

### Improved
- LOADOUT now shows pictures of everything: every gun as its real model in your camo, and every armor set as a picture of the operator wearing it.
- Each gun shows bars for damage, fire rate, range and control (M.R.C. guns: damage, fire rate and blast or range, plus what the gun is for), made from the guns' real numbers.
- Picking a gun compares it with the one you have now: blue means better than yours, orange means worse, and a grey tick shows where yours sits.
- Weight classes show as three figures of your own armor with armor and speed meters (and how many guns you carry in M.R.C. Retrieval).
- Standard and M.R.C. Retrieval are now two big mode cards that say what each is for, and your loadouts are cards with their guns on them. The loadout cards in a match look the same.
- OPERATOR shows one section at a time (armor set, face, visor tint, prestige visor, stance). Armor sets are sorted by when they unlock and show which weights are open, and the camera moves in on the helmet for the face and visor.
- Every banner has been remade at twice the detail as real embroidered cloth (satin stitch, padded gold and silver work, light thread) hanging from turned metal finials. Standard Issue, Carbon Weave, Lance Station, Haven Moon, Glasswater Ice, Drowned Plaza, Core Glow, Black Ice, Master Legend, Operator, Long Shot, Core Runner and Lone Wolf nameplates are remade as machined metal frames around real 3D scenes.
- Banners and nameplates are alive in the menus: gold and silver catch a moving sheen, light thread and lamps pulse, fire and static flicker. Menu motion set to Still holds them steady.
- Nameplates and banners pick a sharper or lighter picture to match how big they are on screen, so small scoreboard rows and big 4K profile cards both look crisp.

## 0.2.72 · 2026-12-14

### Improved
- PROFILE no longer opens a window. The menu fades away, the camera glides so your operator stands on the left, your banner hangs behind them, and your profile shows in the middle of the screen. EXIT (or Esc) glides everything back to the menu.
- The camera on the LOADOUT page now glides smoothly when you switch tabs instead of jumping.

## 0.2.71 · 2026-12-13

### Fixed
- TDM Standard (Drowned Plaza): the lower walls of the glass towers no longer look like flat black slabs, and the pale walls round the spawns are no longer washed out in the rain haze.

## 0.2.70 · 2026-12-12

### Fixed
- TDM Standard (Drowned Plaza): the station walls, the steel blocks round the basin and mezzanine, the steel slabs on stands and other dark steel no longer look like flat black untextured boxes, and walls in the shade are no longer pitch black.

## 0.2.69 · 2026-12-12

### Fixed
- A player's or bot's head, or another part of their armor, could stay one flat colour with no detail for the whole match.
- The game no longer waits on the disk for a small note it saves every second, which could add to the long freeze some players get in their first match after an update.

## 0.2.68 · 2026-12-12
Faster kills, jetpacks and skis that do what you tell them, and shorter match loads.

### Improved
- Time to kill is about a third shorter in every mode. Every gun, launcher and grenade now does half again as much damage to players: the Warrant drops light, medium and heavy armor in 4, 5 and 7 rounds instead of 6, 7 and 10; the Lineman and Linecaster take two body shots on any armor and a Lineman headshot drops anyone; the Charter takes two body shots on light and medium; a close Breacher blast drops any armor; and the Disc Launcher, Cyclone and Nimbus kill faster in M.R.C. Retrieval. Armor amounts and damage to turrets, generators, robots and glass are unchanged. The LOADOUT gun stats show the new numbers.
- M.R.C. Retrieval base turrets are much less deadly. They take longer to lock on (you get more warning from the lock tone), fire more slowly, hit softer, turn slower, reach a little less far and are fooled for a moment when you cut left or right. A fast raider who skis in and weaves can now grab the M.R.C. and get out alive; standing or walking around in the open under a turret still gets you killed.
- M.R.C. Retrieval and M.R.C. Hunters: the jetpack climb now levels off instead of speeding up the whole time you hold it, and you stop rising soon after you let go, so it is much easier to hold a height or land where you mean to. Jetting while falling catches you faster, and a full tank lasts longer once you are at full climb.
- Steering in the air now turns your flight path toward the keys you hold (harder while jetting) instead of giving a small sideways push. It never adds speed. Holding back against your path is an air brake.
- On skis, A and D now carve your path that way while you keep aiming where you look, so you can strafe at speed. S plows you to a stop much faster. With no keys held you glide just like before.
- Skis now hiss on the snow and ice, louder when you carve, throw a spray off the edges in hard turns, and the view leans very slightly into a carve (only with Head bob on). The jet sound settles to a steadier burn once the climb levels off.
- Much shorter freeze when an M.R.C. Hunters match loads: the Long Fall ground and the distant forest are now built in the background and appear a moment after the rest of the map, instead of holding up the game.
- Faster texture loading is back, fixed this time: matches settle sooner after they load, and guns, gloves, armor and trees keep their real colours.

## 0.2.67 · 2026-12-12
Fixes black guns and bare trees from 0.2.66.

### Fixed
- Guns, gloves and armor no longer show up black, and trees no longer lose their needles after a match loads. This came from the faster texture loading in 0.2.66, which is switched off until it is fixed properly, so a match can take a little longer to settle when it first loads.

## 0.2.66 · 2026-12-10
Guns that hit where you point, sound like it, and run smoother.

### Improved
- Your crosshair now always shows exactly where your bullets go. Firing kick, screen shake, the dip when you land and the reload nod used to tilt the whole view for a moment, so the crosshair sat above your real aim; now the gun in your hands shows that motion instead.
- Hits show the instant you fire online: the hitmarker, the hit sound and blood no longer wait a ping for the server. The server still decides damage and kills.
- Your clicks and mouse turns reach the game one frame sooner.
- Hip fire is much tighter while moving, and holding the trigger opens the spread about half as much as before and settles faster.
- Gun sounds are louder and punchier again: the real recordings now have a deep thump and a mechanical clack layered under them. Hit, headshot and armor hit sounds are louder than the shots.
- The gun in your hands follows your mouse tightly instead of trailing behind and wobbling.
- Tracers fly over twice as fast and start right at the muzzle, so they reach the target together with the impact.
- Camo patterns now load when a gun first wears one instead of all at start, which frees graphics memory on every screen.
- Firing Range: the 10 m row now has a strafing dummy too, so every distance has a moving target.
- Low latency set to On (the default) no longer costs a third of your frame rate. It used to let only one finished frame wait for the screen, so the processor and graphics card took turns; with VSync on, most frames then missed the screen's refresh and the game ran at about half the refresh rate. On now keeps the usual two frames, Off allows three for the steadiest frame rate, and Ultra keeps the old single frame for the least lag.
- Changing Low latency now takes effect straight away instead of after a restart.
- VSync no longer halves your frame rate. With VSync on, the game waited for the screen's refresh, and a frame that just missed one waited for the next: about 35 FPS on a 75 Hz screen while the game could draw 77. VSync now lets the game keep drawing and shows the newest finished frame at each refresh, still without tearing, on screens and drivers that support it.

### Fixed
- Online, hits you clearly saw land could count as misses: on a laggy moment the server didn't look far enough back in time, and your game tested a sliding enemy's body from the wrong moment. Both fixed; in our online test every hit you see now counts, up to 200 ms ping with frame hitches.
- Fewer stutters during matches. Guns and first-person arms no longer load again each time someone respawns with them, ragdoll and glass physics no longer stall the game while it waits on other background work, and the physics stops running entirely while nothing is falling.
- Shorter freezes when a match loads: big textures are now prepared in the background, and for a moment they can show as a flat colour while they load.
- The game uses less system memory: textures no longer keep a second copy in RAM once they are on the graphics card.
- Short stutters while camo patterns load in at the start of a match.

## 0.2.65 · 2026-12-10

### Fixed
- M.R.C. Hunters robots use lighter textures where the extra detail can't be seen, so Long Fall needs about 350 MB less graphics memory.
- Leaving an M.R.C. Hunters match now really lets go of the robots, so the menu and your next match have about 0.8 GB more graphics memory.

## 0.2.64 · 2026-12-10

### Fixed
- The game no longer closes a few seconds after a match starts loading (a crash added in 0.2.63, in every mode).

## 0.2.63 · 2026-12-09
Smoother match starts.

### Fixed
- Joining a match (above all M.R.C. Hunters) could freeze the game for 10 seconds or more, smear players across the screen and then drop you back to the menu. Armor, jetpack and robot pictures now take half the graphics memory they did, the robots and the Long Fall forest are only loaded for Hunters and let go when you leave, new models arrive over a few frames instead of all at once, and the server waits longer for a game that is still loading.
- The picture no longer smears after a long hitch.

## 0.2.62 · 2026-12-09

### Fixed
- Long Fall's sunlit meadows no longer wash out white in the distance.

## 0.2.61 · 2026-12-09
M.R.C. Hunters wakes up: the Tenders are here.

### New
- M.R.C. Hunters: the Tenders, the robot fleet run by the mind that calls itself Patience, now roam Long Fall and fight both teams. Gnats, Skitters and Lamplighters hunt in packs and tag you for the others, Gleaners swoop on dropped cores and fly them to the Kiln, Kestrels dive on anyone who jets too long or too high, Linewalkers stomp the valley with cannons (hit the coolant pack on their backs), and Drays haul cores on four legs: break two and it falls and spills them.
- The Crucible: at the 10 minute mark a giant six-legged walker climbs out of the Kiln and heads for the busiest lifter, jamming every lifter near it. Break the legs on one side to make it kneel, and it drops a Class III core worth 500 points.
- Blackout EMP grenade (Hunters only, one per life, key 4 then G): knocks robots out for a few seconds and drains enemy jets.
- The more cores a team launches, the angrier the Tenders get: they send more hunting groups, and most of them go after the team in the lead.
- Long Fall is fully built: a fir forest, scanned rock and burnt ground, weather, Firstfall Edge and Breaker Yard towns with salvage cranes and ziplines, Tender dens in the corners, wrecks and cables across the Scar, and a base at each landing zone with a generator, turrets and loadout stations.
- New robot sounds and Long Fall ambience.

### Improved
- Hunters movement: hold Shift to sprint, press crouch to slide, and keep holding crouch once you're fast to ski.
- Hunters pacing: matches now run about 13 to 19 minutes with close scores (fewer starting cores, Core Falls every 3.5 minutes, lifters charge for 25 seconds).

## 0.2.60 · 2026-12-08

### New
- New Standard Team Deathmatch map: Drowned Plaza, the old capital's flooded Founders' Plaza on Maren, 8 against 8. The middle is a sunken square under knee-to-waist-deep water with the founder's statue still standing; around it run the Tideline canals with their humped footbridges, Ledger Row's two-storey blocks, the Hall of Records and the Exchange tower with their broken skybridges, the old elevated tram Viaduct on the west side, the Galleria arcade on the east and the Undercroft subway under it all. It is first in the Standard rotation.
- Standing water: wading through the plaza basin and the canals slows you down the deeper it gets and stops slides, so the bridges, terraces and streets are the quick way round.
- Drowned Plaza is fully dressed: wet granite setts and asphalt, limestone halls, brick terraces and glass towers in real photoscanned materials, the founder's bronze legs on his plinth with his head in the water, drowned buses and tram cars, the fallen skybridge, street lamps, benches and hydrants, and the flooded city running out to the horizon.
- A storm over Maren: a low gold sun through broken cloud, rain, lightning with thunder rolling in after it, mist off the water, ripples and splashes round anyone wading, and the tide creeping 25 cm up the walls over the match. The PA sounds the curfew chimes, and at 6:00 left the Lance launches on the horizon.
- WORLD · LIVE: the top-right box on the Multiplayer menu is now a live world map. Every area with players online right now glows in your menu colour (bigger and brighter with more people), players in a match send pulses of light along a line to our Oregon server, and your own spot is marked YOU. Hover a point for the country and head count.
- Your privacy comes first: locations are worked out on our own server and rounded to squares about 300 km wide. Nobody ever sees your name, town or address on the map, and it's forgotten two minutes after you leave. Settings > Network > Show me on the world map takes you off it.

### Improved
- How to play (Find Match online, Offline, Host or Join a server, key O) and the server address box are now on the PLAY page, where you pick your mode. The name box only shows when you're signed out (signed in, your name is your account's).
- Kill cam: the replay now keeps going after the killing shot until you see your character fall and hit the ground, played back exactly as your body really dropped. Right after the shot the camera swings over to your body, so you see it land even when your killer turns away. The hit and the first stagger play in slow motion. Space still skips it.

## 0.2.59 · 2026-12-08
Shooting feels solid: point-blank shots land, and what you see is what the server counts.

### Improved
- Hit boxes now follow each player's real body: head, chest, arms and legs, crouching, sliding and leaning back to look up. Shots at a shoulder or a sliding player's legs count; shots at the air beside someone's hips no longer do.
- Your bullets now leave from exactly where your camera is, even right after you crouch, slide or stand up (before, they could come from up to 70 cm higher or lower for a moment).
- Online, the server now checks every shot against the exact moment you saw on screen when you fired it, even when packets arrive late or get resent.
- Point-blank shots stay on target: up close, hip-fire spread never pulls a bullet more than about a hand's width off your crosshair. It fades back to normal between 5 and 10 m.
- Blood and impact sparks on players now show when the server confirms the hit, so you never see blood on a shot that didn't count.
- Real recorded gunshots for the Warrant, Lineman, pistol, Wasp, Charter, Breacher, Staccato, Torque and Cyclone, plus real bullet hits on bodies and metal, the crack of rifle rounds going past, and brass and shotgun shells clinking as they land.
- Bigger hitmarkers on heavy hits, a short punch-in of the view on a kill, and each gun kicks with its own feel.
- Getting shot: your view flinches away from the hit, damage arcs show how hard it was (blue while your armor holds), and at low health your heartbeat thumps and the screen edges pulse.
- Bullets now hit snow, ice and water with their own splashes and sounds.
- Team Deathmatch, Lone Wolf and the Firing Range: everyone moves a little slower (about 7%), so fights are easier to track and aim. Running is now 4.6 m/s and sprinting 6.9 m/s in medium armor (light armor is still a bit faster, heavy a bit slower); crouching and aiming down sights slow down by the same amount. Freerunner and M.R.C. modes keep their speeds.
- Bots in Team Deathmatch, Lone Wolf and Freerunner are less of a sure shot (about a fifth fewer of their shots land). They take a moment longer to react when they spot you, their first shots after snapping onto you land a little off, they trail you when you strafe or run across their view, their aim gets shakier at range, and long full-auto bursts climb and spray. Stand still in the open up close and they're still dangerous. Bots in every mode also take a little longer to open fire on someone new.

### New
- Settings > Gameplay > Hit zones: in the Firing Range, see the shapes bullets actually hit on every other fighter (red head, orange body, yellow legs).
- The game now writes shots.log next to it whenever your screen and the server disagree about a shot, so "my shots don't register" reports come with numbers.

## 0.2.58 · 2026-12-08
Staff are here: the Owner and admins can keep matches clean, and you can report players.

### New
- Report players: right-click someone on the scoreboard (Esc, then SCOREBOARD, or on the end screen) and pick REPORT. Choose Cheating, Abusive chat or voice, Offensive name or Other. The server sends staff what it saw in that match along with your report.
- Staff tags: the game's Owner shows a gold OWNER plate before their name, and admins show their own tag (like NSA) in steel. You'll see it on name tags, the scoreboard, the lobby, chat, the kill feed and the KILLED BY card. Staff get no gameplay advantages.
- Staff can remove, mute (chat and voice) and ban players who break the rules, and send a server message to every match. A muted player is told how long the mute lasts and why.
- The server also keeps an eye on aim: very unusual headshot rates or accuracy get flagged for staff to look at. Nobody is ever banned automatically.
- M.R.C. Retrieval: hard lock targeting. Press Z (or the middle mouse button) to lock onto the nearest enemy you can see. Amber corner brackets mark them with their distance in metres, and with the disc launcher, plasma rifle or gatling the lead ring follows them so you know exactly where to aim, even when they aren't under your crosshair. Press B (or mouse button 5) to step through every other enemy in view, nearest first. If your target dies or stays out of sight, the lock moves to the nearest enemy you can see. Press Z again to turn it off. It only shows you information and never moves your aim. Both keys can be changed in Settings > Controls.

### Fixed
- Kill cam: the replay now plays from your killer's own eyes in every mode, with their arms and gun in view, instead of from behind their head. Freerunner modes used to watch from over the shoulder; you can still pick that in Settings > Gameplay > Kill cam view, or flip to it with right click during a replay. Picking "Killer's eyes" now also keeps rocket, disc and grenade kills in the killer's eyes instead of riding the shot.
- LOADOUT gun picker: every gun you haven't unlocked yet now shows in every slot's picker, greyed with a padlock, where it goes (Primary, Secondary or M.R.C. Retrieval) and the level it unlocks at. Before, a picker only listed its own slot's guns, so once all your primaries were open you never saw the Sledge, Charter, Lancer, Wasp or Core Cutter you were working towards.

## 0.2.57 · 2026-12-08

### Fixed
- Your settings, key binds and loadouts now stick. They are saved the moment you change them, in your own user folder, so they no longer reset after a match, when the game starts, or after an update. Your current settings, level, camos and login are moved over by themselves the first time the game starts.

## 0.2.56 · 2026-12-07

### Fixed
- Ray tracing: indoor areas now get the same soft fill light as with ray tracing off, so Seed Vault's storage hall, Cold Store and office are no longer near black. Shade outdoors is a little lighter too, closer to how it looks with ray tracing off.
- Ray tracing: the glowing strip on your operator's chest in the menu and on LOADOUT is its real colour again instead of pure white.
- Turning ray tracing off during a game no longer makes glowing lights blindingly bright.
- Ray tracing: big rock walls, like Seed Vault's crater shaft, portal wall and yard cliffs, no longer randomly disappear and let you see through them.

## 0.2.55 · 2026-12-07

### Fixed
- Ray tracing: Glasswater's snow, rock and ice no longer turn flat red, green and blue, and its sky is back instead of black.
- Ray tracing: glowing lights, windows and screens now glow as brightly as with ray tracing off, and they really light the room around them. Seed Vault's storage hall is lit by its ceiling strip lights instead of sitting in the dark.
- Ray tracing: skies, signs and other self-lit surfaces no longer come out nearly black.

## 0.2.54 · 2026-12-07

### Fixed
- You no longer start your second match outside the map. After your first match of a session, the view could stay where the last match left it: out in space looking at Threshold Ring from outside, or outside or under any other map, while you were really standing in the fight. The view now always follows you, and your own tracers and muzzle flashes no longer disappear from the second match on.

## 0.2.53 · 2026-12-07

### Improved
- Disc Launcher: the loaded disc now sits in the spin chamber half way down the barrel, with its teeth showing through both side windows, and you can watch the next disc feed in and spin up after every shot. When you fire, you see that same disc shoot down the rails and out of the muzzle before it flies on.

### Fixed
- Ray tracing no longer turns matches dark. The new skies on Seed Vault, Glasswater and Hulkyard were blocking the sun for the rays, so whole maps sat in black shade. Ray traced maps now also get real sky light, so shade outdoors is lit by the sky the way it is with ray tracing off, while spots the sky can't reach stay properly dark. See-through grates, leaves, rain and light beams no longer cast solid black shadows with ray tracing on.
- Necks are back under every helmet: the helmet's rim was pulling the neck up into the head, so side views showed a gap or a sliver between the jaw and the collar. The neck now runs down into the collar, and the back of it curves in under the rim instead of bulging out.
- The Lantern mask sits down on its hood instead of leaving a gap above it.
- Disc Launcher: a stray spinning part by the grip is gone (it was the old chamber disc, sitting in the wrong place and wobbling off-centre).
- Disc Launcher: no more big white flash right in front of the gun for one frame on every shot.
- Muzzle flashes on guns with a sight (Warrant, Lineman, Torque) came out right in front of the sight instead of at the end of the barrel. They now leave the barrel tip again, from the hip and aimed, for you and for everyone you see firing.
- Pre-match lobby: pressing READY on your own no longer throws you straight into a bot match. The lobby keeps counting down so other players can join, and READY only cuts the wait once at least two real players are in the lobby and all of them are ready.

## 0.2.52 · 2026-12-07

### Improved
- Quieter, cleaner gunfire mix. Other players' guns fall off much faster with distance, so a fight across the map is a faint rumble instead of a wall of noise, and close shots now come from their side instead of the middle of your head. Echoes are softer and spaced out, and only a few can ring at once, so a big firefight no longer piles up into a roar. Your own gun keeps its full punch.
- New explosion sounds, made from real recordings of grenades, military charges, rockets and mortars. Every blast now has layers: the close crack and boom (panned toward where it went off), a deep far-off rumble that arrives late over distance like real sound does, an echo off the land outdoors or the walls indoors, and dirt and stones raining down after a close one. Grenades, rockets and Sledge mortar shells each sound different, and the Cleaver's disc burst and the Nimbus have real weight under them.
- New firing sounds for the launchers: the Lancer's tube pop and rocket roar, the Rockfall's grenade launcher thump and the Sledge's mortar tube.
- Reworked grenade throw from real motion capture, in first and third person. You wind up and throw overhand with your free hand while the gun stays in your other hand, and others see you twist into the throw. Players throwing while crouched or on the run use their own throws.
- Texture quality Ultra now really is full resolution everywhere. Every armor set wears its full 2K textures in matches, not just in the menus, and map surfaces on Lance Station, Threshold Ring, Hulkyard, Glasswater, Seed Vault and the map maker are twice as sharp. Hulkyard's crates, tool carts, generators and other props use their full-detail textures too.
- Every texture in the game now has smooth mipmaps and 16x anisotropic filtering, so floors, walls and armor stay crisp at a distance and at steep angles instead of shimmering or going blurry.
- High keeps armor in matches at 1K and everything else at 2K, so cards with less video memory still run smoothly.

## 0.2.51 · 2026-12-07

### Improved
- Crownline got its first art pass: real stone, marble, terrazzo, wet paving, steel grating, lawns and teak in the gardens, painted train cars with windows and doors, and office towers with proper glass curtain walls, floor bands and lit and dark floors. The skyline round the map steps back into narrower crowns with roof caps.
- Crownline's landmarks are real models now: a lattice tower crane with its cab, counterweights and hook, monorail cars with windows, doors and roof units, glass pavilions you can see into (a lit café bar, tables, trees and pendant lamps), and the Totem in a marble plinth with panelled screens and steel fins.

### Fixed
- The game starts again after an update. Since 0.2.50 the "Getting game data" window closed right away on Windows, so the game never opened.
- When the online server gets a new version before the download is published, the menu no longer says "Update available" with nothing to download. It says the update is on its way, and the game now checks for it every couple of minutes, so it starts downloading by itself as soon as it's out.
- Opening the game no longer drops you straight into a match. Pressing Enter once on the main menu (or to skip the start-up screen) used to open PLAY and start Find Match in the same key press. Now Enter on the main menu only opens PLAY, and the key or click that skips the start-up screen does nothing else.
- Eyes are no longer squeezed small in the Foreman and Glasshouse helmets, and the head is no longer too big for the Foreman.
- Heads look straight ahead and every helmet sits centred on the body (Warden sat a centimetre off to one side, Escort was turned, and some faces were turned a few degrees).
- Chinstraps sit under the chin for men and women alike (women's helmets now have their own strap fit) instead of hanging past the jaw to the collar: Foreman, Hauler, Issue Vest, Operator, Substation, Vanguard Line, Warden and Writ.
- Helmet and head sit forward over the neck instead of leaning back behind it in side view.
- No more stray flap of the old figure's chin sticking out under the helmet (Warden, Hauler, Vanguard Line and others).
- The back of the neck stays inside the collar instead of showing as a flap of skin behind the helmet, and the back of the head no longer folds in under the shell.
- The Glasshouse face no longer clips through its mask, and its eyes are open behind the glass.

## 0.2.50 · 2026-12-07

### New
- New Close Quarters map: Seed Vault. Fight through a Company seed vault cut into a mountain on Haven. Three lanes: the frozen Cold Store on the west side, the Seed Hall in the middle with its towering seed racks and a crater in the roof letting snow and daylight fall in, and the Hillside Cut outside on the east, a snowy ledge over the valley. The Curator's Office looks down over the whole hall from behind its broken windows, and you can get into it three ways. The Authority holds the main portal in the north, the Republic cut its way in through the south with a thermal lance. Every three minutes the vault's power cycles: the lights drop to emergency red for 15 seconds and the compressors die, until the breakers come back on.
- New mode: M.R.C. Hunters (10v10). Cores lie scattered across a huge 3 km valley, sealed in wreck caches or dropped by Core Falls every few minutes. Find one, carry it, and load it into one of the six lifters to launch it off-world for 100 points. First team to 1,500 wins, or the higher score after 20 minutes.
- Lifters belong to nobody: both teams use them. A loaded lifter charges for 20 seconds; enemies in the ring pause the charge, and enemies holding the ring alone for 4 seconds steal it, cores and all. Four lifters are open at a time and a pair swaps every 4 minutes. In the last 2 minutes (Last Lift) every lifter opens and cores count double.
- Press X to fire your scanner pulse: it shows every hidden core within 250 m for a few seconds. Markers over the world show the lifters, the next Core Fall and your scanner pings.
- Hunters movement mixes M.R.C. Retrieval and Freerunner: ski and jetpack across the open ground, wall run, Kicker boost, grapple and ride ziplines on structures. Jets and the Kicker share one energy bar; wall runs and ziplines fill it back up. Carrying a core costs you the grapple and the Kicker and cuts your jets to 60%.
- New map: Long Fall, the valley on Haven where a piece of the Meridian Line came down. Landing zones in the north-west and south-east, the Kiln burning in the basin, wrecks strewn along the crash scar, the Spillway dam and the Steamfield, with ziplines and thermal vents to get around. This first version is laid out at full size with simple shapes; the full art comes later.
- In Hunters you go down before you go out. A downed player crawls, can't shoot or jet, drops any core they carry, and bleeds out after 30 seconds. A teammate can hold F next to you for 4 seconds to revive you, or hold F and walk to drag you out of the line of fire first. Enemies can finish you off, and you can hold F yourself to give up and respawn. Markers show downed teammates and how long they have left.
- Bots play Hunters too: they crack caches, carry cores to the lifters, guard and steal charging lifters, fight on foot up close, and run over to revive downed teammates.
- Kill cam. When you die, the camera lifts out over your body and turns to whoever got you, then replays the last few seconds from their eyes, with the killing shot in slow motion. Their nameplate card shows what gun, camo and armor they used, how far away they were and how much health they had left, and a damage report shows who hurt you, how much, and what you did to your killer.
- Press Space to skip it. You respawn as soon as the mode's normal timer is up, so watching never costs you time unless you want it to. Your loadout key opens the loadout picker over the replay, and right click switches between the killer's eyes and over their shoulder.
- Freerunner modes watch from over the killer's shoulder, so fast wall runs and ziplines are easy to follow. Disc, rocket and grenade kills ride the shot in, and a base turret's kill is shown from the turret.
- Final kill cam: when a match ends, everyone watches the kill that won it before the scoreboard. In M.R.C. Retrieval and Hot Cell it's the final capture instead.
- New Gameplay settings: Kill cam (On, Death camera only, Off), Kill cam view, Final kill cam and Kill cam slow motion.
- A real pre-match lobby: Find Match now takes you to a lobby screen where the match fills up before it loads. You see every seat, other players arriving with their nameplates, levels and titles, and bots dropping in one by one (marked BOT) until it's full. The clock runs 40 seconds from the first player, cut to 8 seconds once every real player presses READY.
- Map vote in the lobby: pick one of two maps or Random (keys 1, 2, 3). Only real players vote, and a tie is settled at random. At 0:10 the vote locks and the teams are drawn: parties stay together and real players are split evenly. M.R.C. Retrieval side pick happens here too.
- Pick your loadout in the lobby (L or the LOADOUT button), then everyone loads the map together and the 3-2-1 starts as soon as all players are in.
- Lobby chat: press T to talk to the lobby while you wait.
- After a match, everyone goes back to the lobby together for the next one, with the map you just played offered last.
- Joining a match that is already going shows the match's players and score for a moment before you drop in.
- Bot Match on this PC gets a short lobby too (about 12 seconds; press Enter to start right away).
- Bots now have real callsigns and their own profile cards.

### Improved
- Much smaller downloads: the installer and the zip now carry just the game, and the first time it starts it downloads its game data (maps, models, textures and sounds) in a "Getting game data" window. After an update, only the parts that changed download again instead of the whole game, so updates are far quicker.
- The game data itself is packed tighter, with nothing you can see changed.
- Real motion-captured legs for strafing, backing up and crouch-walking. Other players now step sideways when they strafe, with their hips square to their gun, instead of turning their legs and running at an angle. When they back up, they really backpedal (toe first, short quick steps) instead of playing a forward walk in reverse. Crouched, they creep forward, back and sideways the same way. Diagonals blend smoothly between these, and the feet stay planted with no sliding. At full speed, the legs still turn and run the way they move.
- Your operator now comes alive on the main menu and the LOADOUT page with real motion capture: a relaxed low ready stance, a look around the room, and a ready carry that plays whenever you pick a new gun. Heavy armor moves a little slower with a wider stance, light armor a little quicker. Both hands sit on the gun with the trigger finger along the guard. Prefer one pose? LOADOUT > OPERATOR > MENU STANCE lets you pick Auto, Low Ready, Scan or Ready Carry.
- M.R.C. Hunters downed and revive moves are now motion captured. A downed player drops to the ground and crawls on hands and knees the way they move, and lies flat when a teammate drags them. The teammate dragging them backs away bent over, pulling them along. A reviver drops to one knee beside them, and a revived player pushes up off the ground and stands. Guns are put away while crawling and dragging.
- Every HD first-person gun (Ultra textures) has a new hand-made finish: painted panels with chipped edges showing bare metal underneath, grippy rubber grips, satin polymer, brushed steel barrels and grime worked into the seams. The paint and metal now catch the light the way real materials do. Camos still work on every gun, and the wear and texture show through them. The HD guns also download a little smaller.

### Fixed
- Fixed a rare crash where the game closed with an "Entity despawned" error. A leftover engine hiccup like that is now written to the log and the game keeps going.
- Fixed the game crashing when you went back to the menu after a match (M or Leave Game). Every gun's high-detail first-person model sat in video memory the whole time, even in the menu; now only the guns you carry are loaded, and they are let go when you leave the match. Ultra textures use about 3 GB less video memory.
- Faces are real size again inside every helmet, men and women: the head now matches the helmet and the body instead of looking shrunk and sunk inside it. Each helmet is fitted around the head, so hair and skull stay hidden under the shell and nothing pokes through.
- Eyes line up with eye slits and visors (Writ, Hauler and the rest) on men and women, and stay lit inside deep eye slits instead of vanishing in the helmet's shadow. Chinstraps sit on the chin, and heads face straight ahead.
- Rigmate's visor no longer hides the eyes behind a dark band, and the Picker face sits behind its respirator instead of through it.
- Glasshouse has a proper clear glass visor: the dark leftover panel on one side is gone.
- Reflex and holographic sights on the HD first-person guns (Warrant, Lineman, Torque) showed a milky, blank window with no reticle. The glass is clear and the glowing reticle is back.

## 0.2.49 · 2026-12-07

### New
- Player profiles: press I on the main menu (or click your nameplate) for your PROFILE. Pick a nameplate, banner, title and three showcase badges. You earn them by leveling up, prestiging and playing online. Everyone sees your nameplate on the scoreboard, and the player who takes you down shows theirs on a new KILLED BY card.
- 49 badges to earn: career badges in bronze, silver and gold (kills, wins, headshots, long shots, cores, turrets, Lone Wolf wins, Hot Cell spikes), one for mastering each flagship map, one for each prestige rank, and season badges.
- The season ladder: online matches with at least 4 real players earn Season Points. Climb the overall board and the board for each mode, and finish in the Top 500, 250, 100, 50, 20, 10 or 3 for a badge that stays on your profile. It starts with a two-week Preseason.
- Your level, prestige and stats now live on your account, so they follow you to any PC.
- Animated prestige visors: every prestige rank now unlocks its own animated helmet visor, matching that rank's animated gun skin (Slipstream, Contour Scan, Forgefire, Red Tiger Prime, Legion Circuit, Stormguard, Molten Titan, Core Flow, Sunburst and Eternal). They are solid glass that hides the face, with the animation running across the visor. Pick one on the OPERATOR tab of the LOADOUT page (locked ones can be tried on). In a match your visor powers up when you spawn, flares on a kill and flickers out when you die. Everyone online sees it, and bots never wear one.
- New unlockable: the "What?! Over 9000" clip-on scouter. It clips to the left side of any helmet (open-face and mask sets too) with its lens right in front of your eye, and reads power levels: 1,000 when you spawn, climbing with every kill this life, near a core and when you carry one. Push it past 9000 and it overloads, cracks, throws sparks and pops, then reboots a few seconds later. You see the readout in the corner of your screen (it hides while you aim), everyone online sees yours, and it beeps and chirps (Settings > Audio > Scouter sounds). Four lens colours: green, red, blue and violet. It unlocks at Prestige 10 plus 30 online M.R.C. Retrieval wins (wins with bots filling seats count). Pick it on LOADOUT > OPERATOR; you can try it on before then.

### Improved
- Glasswater's bases are real buildings now, dressed by whoever holds them. Meridian's Vane Station: white enamel panels, navy stripes, chrome trim, a lit window band, floodlights on the roof and a clean ice-cutting crane over the cliff.
- The Republic's Tallow Yard: red plate welded over bare steel beams, heater stacks glowing orange and smoking past the roof, tarps hung off the walls, and a garage inside with chain hoists and a crawler engine hanging from the roof trusses.
- The Reclaimers' Kiln: salvaged plates lashed with cable, violet isotope paint glowing on the walls, enemy helmets on spikes beside every door, and a shrine of candles and helmet-topped totems around their core.
- Inside every base: a real floor, roof trusses and lamps in the hall, poured concrete, beams, pipes and work lights in the generator gallery, plated steps down the stair, and a lattice sensor mast.
- The Lung shows its real materials now: weathered concrete, dark steel, rusted lattice, crane-yellow paint and insulation foil, instead of plain white.
- Glasswater's far snowfields and glacier no longer show a repeating pattern from a distance, and the glacier's seracs are now big melt-rounded blocks of ice instead of spiky shards.

### Fixed
- Threshold Ring: the stairs up to the footbridges and the garrison roof no longer have a giant black wall beside them. Their sides used to be one solid dark block as tall as the top landing; now they follow the steps down to the floor, with light wall panels, a dark stringer along the slope and a lit trim line.
- The game no longer closes a few seconds after starting on a fresh install with an NVIDIA RTX card. MSAA and DLSS were both on by default and clashed at the main menu; now MSAA steps aside for FXAA whenever DLSS or ray tracing is on.
- If a graphics error ever does close the game, it now starts the next time with ray tracing, DLSS and MSAA switched off, so it can't close again at every launch. You can turn them back on in Settings > Graphics.
- The game no longer closes when you load into Hulkyard or Glasswater after playing Threshold Ring. Each map now starts with its own clean sky lighting, so the last map's reflections don't hang around on the next one either.
- Prestige visors: the glow along the edge of the visor (Stormguard's arcs, Core Flow's channels, the Forgefire and Eternal rims) now follows the glass in a smooth line instead of breaking into flat patches, and the visor's shine is a little softer.

## 0.2.48 · 2026-12-07

### Improved
- Guns sit lower and further right on screen at the hip, like a modern shooter: the sights ride well below your crosshair instead of level with it, so you see more of the fight. Aiming down sights is unchanged.

## 0.2.47 · 2026-12-07

### New
- Guns now unlock as you level up, and LOADOUT shows the ones you haven't earned yet so you can see what you're working toward. Locked guns sit in the gun picker greyed out with a padlock and the level that opens them. Point at one to see its 3D model and numbers; you just can't equip it yet.
- You start with the Warrant, Breacher, Sentinel and Staccato, plus the Disc Launcher, Cyclone, Nimbus, Rockfall and Mender for M.R.C. Retrieval. Then: Torque at level 2, Linecaster at 3, Lineman at 7, Sledge at 11, Charter at 15, Lancer at 19, Wasp at 24 and Core Cutter at 31. Each one has its own tile on the PROGRESS track. Prestige ranks keep every gun open.
- The gun picker's showcase now lists each gun's damage, fire rate, magazine and range.

### Improved
- Freerunner bots on Crownline now ride the zipline down to the train and take the thermal vents up out of the Undercroft, and they brake at roof edges instead of running off them.
- Curfew's Cable Yard has ziplines at last: climb a cable house, ride down onto the stalled cable car, then catch the other cable and ride it up into the enemy's yard.
- Presets with a gun you haven't unlocked show a padlock and the level that opens them, and they're left out of the in-match loadout pick until then. Customizing one swaps the locked guns for open ones in your copy.
- A loadout you saved earlier that holds a gun you haven't unlocked keeps it for later. Until then you spawn with an open gun in that slot, and LOADOUT tells you which.

### Fixed
- The default Clear visor finally looks like glass: every visor now reflects the world around it, with a bright sky band, a horizon line, window streaks that slide across as you turn, and a bright edge where the glass curves away. Clear glass has a light cool tint, and the face still shows through. Gold, Silver and Obsidian look like real mirrors now.
- Glowwork medium and heavy armor, The Notary heavy armor (female) and Saint-Ivo Atelier heavy armor (male) now close every finger round their guns in third person: a few fingers and thumbs had been left stiff or bent with the palm.

## 0.2.46 · 2026-12-07

### Improved
- Other players' arms look natural too: soldiers you see in third person now hold their guns with straight wrists and the same rifle stance as your own first-person view, including while reloading and sprinting.
- Reloading the Breacher shell by shell no longer folds your trigger wrist back over the grip.
- First-person guns are now HD: at Texture quality Ultra, the gun in your hands is a separate high-detail copy re-baked from its full 4K source model, with sharper paint, wear and machining up close. Other players' guns are unchanged.
- First-person arms now match your armor: every armor set has its own arms and gloves for light, medium and heavy, in male and female builds, taken from the same model as your body (they used to borrow one of four older sets).

### Fixed
- Crownline no longer drowns the fight in hiss: its wind is a new, real howling-wind recording, the steam hiss on the vents is gone, and the wind, city and vent sounds now sit well under footsteps and gunfire.

## 0.2.45 · 2026-12-06

### New
- Visor tints: pick your visor's glass color on LOADOUT > OPERATOR. Clear, Smoke, Amber and Ice Blue are yours from the start. Emerald, Crimson, Violet, Teal and Rose glass and the mirrored Gold, Silver and Obsidian unlock as you level up (they're on the PROGRESS track). Other players see your tint online.

### Improved
- Aiming a handgun looks like a real two-hand stance now: your arms reach out nearly straight and meet in a V, instead of elbows folded down and out with big hands bunched up under the sights.
- Wrists in first person stay natural with every gun: elbows swing out where they need to so the hand stays in line with the forearm, and a hand never bends back over its wrist.
- Sprinting with a handgun holds it canted at your chest, muzzle up a little, with both hands in line with your forearms (the old muzzle-down carry folded your wrists up over the gun).
- The Lancer rocket launcher now loads from the left: its loading hatch is on the left side of the tube, so your support hand lays the new rocket in on its own side instead of reaching over the launcher. The reload brings the launcher forward into view, the hatch flips open, the rocket goes in beside it and your hand slams the hatch shut. Other players see the hatch open on their reloads too.
- Bullets now leave glowing tracers and light trails. Every round draws a bright streak from the muzzle to exactly where it hits, tracer rounds glow and leave a trail of light that hangs in the air for a moment, and far shots stay a clean visible line instead of flickering out. You see them on your own shots, on bots and on other players online.
- Each gun has its own tracer look: red for rifles and machine guns, amber for SMGs and pistols, white-hot for the Lineman and the Charter, orange for the Cyclone, short orange sparks for shotgun pellets, and electric cyan for the Wasp's smart rounds.
- Muzzle flashes now come out of the exact end of every gun's barrel, in first person and on other players, and stay there through recoil, reloads and sprinting. Tracers start from the same spot.
- Bigger, more realistic muzzle flashes: a white-hot point right at the muzzle, a fuller flame plume, side jets out of muzzle brakes on the Lineman, and a glow of hot gas that hangs for a moment after each shot.
- The Effects setting controls how much you get: Low draws the streaks only, Medium adds glow and trails on tracer rounds, High puts trails on every round, Ultra adds glow to every round too.
- Rifles, shotguns and every other two-handed gun: your trigger hand now holds the grip like a real rifle stance, elbow out to the side and the hand in line with the forearm, at the hip, while running and while aiming. Before, the forearm came up from under the grip and the wrist bent back past a right angle.

### Fixed
- The Lancer reload no longer pushes the rocket or your hand through the launcher.
- Visors look like real glass again: glossy, with reflections and highlights, tinted in your color, and the face still shows through. They no longer look like there's nothing there.

## 0.2.44 · 2026-12-06

### New
- NVIDIA DLSS setting (Settings > Graphics) for RTX cards: the game draws fewer pixels and DLSS rebuilds a sharp full-size picture, for more FPS. Pick Auto, DLAA (sharpest), Quality, Balanced, Performance or Ultra Performance. Other graphics cards keep the normal anti-aliasing.
- Low latency setting (Settings > Graphics): On lets only one finished frame wait for the screen instead of two, so your shots and turns show up sooner. Ultra goes further (takes effect after a restart). Works on every graphics card and helps most with VSync on.
- Gun sights now have real glowing reticles: a holographic ring and dot on the Warrant and Torque, and a red dot on the Lineman. They glow in any light, ray tracing included.
- Unlockable reticles: 10 reticle shapes for red dot and holo sights (dot, circle dot, chevron, cross, T-post, arcs, triangle, double ring, diamond, or each sight's own) and 10 colors. Red, green and white plus the first three shapes are yours from the start; the rest open as you level up and show on the PROGRESS track.
- Pick your reticle shape and color on the LOADOUT page. Locked ones show the level that opens them.

### Improved
- Ray tracing on NVIDIA RTX cards now uses NVIDIA DLSS Ray Reconstruction to clean up the picture: far less grain in dark, lamp-lit rooms, and on high resolutions it also renders faster. It turns on by itself with ray tracing; other cards keep the old smoothing.

### Fixed
- Helmets fit the heads under them: every helmet was far too big for its operator (male and female). They are now real helmet size, the face inside still shows through the visor, and operators keep their real height.
- Aiming down an optic now lines its reticle up exactly with where your shots go, in the middle of the sight window. Before, your aim point sat on the window's bottom edge.
- The Warrant's holo sight no longer has a solid piece blocking half its window, and the Lineman's and Torque's sight glass is clear.
- The hip crosshair (and its dark outline) no longer shows on top of the sight picture while you aim through an optic.

## 0.2.43 · 2026-12-06

### Fixed
- With ray tracing on, the main menu no longer leaves ghost copies of its text or a halo around your operator.

### Improved
- Hulkyard sounds bigger and busier: the hauler's hull groans and creaks as it settles, steel plates crash somewhere across the yard, the gantry crane sounds its warning buzzer before it moves, the Lock 3 airlock cycles, grinders whine on the sorting floor and in the cutter bay, and the two cutting torches now sound like a real plasma cutter and arc welder, all over a deeper hall tone.
- Glasswater looks like a real frozen lake now. The ground uses photo-scanned snow, granite and glacier ice, and steep faces show bare rock instead of stretched snow. Fresh snow glints in the sun as you move.
- The lake ice is deep and clear: you see cracks and bubbles frozen at different depths, and the Hold lies dark under the ice with a few of its cabin lights still on.
- A clear polar sky with the low sun in the south. The snow, ice and stations are lit by the sky itself, and the black ice reflects it.
- The Lung is a real building now: board-formed concrete, breathing vents, steel deck rings with icicles, a scaffold wrapped in insulation foil near the top, a steel lattice crown up to 420 m and two tower cranes.
- The mountains around the cirque have eroded ridges and gullies. The glacier has fractured blue seracs, and split granite boulders sit on the moraine.

## 0.2.42 · 2026-12-06

### Fixed
- With ray tracing on, the main menu no longer smears: the menu text, panels and your operator stay sharp instead of leaving trails.
- With ray tracing on, lamp-lit maps are a little less grainy.

## 0.2.41 · 2026-12-06

Three new maps (Crownline for Freerunner, Glasswater for M.R.C. Retrieval, Hulkyard for Lone Wolf), every armor set in light, medium and heavy with real faces, and animated prestige gun skins.

### New
- Real faces inside the helmets: you can see the operator's face through the visor, modelled from the faces in our armor concept art, for men and women.
- Pick your face on the LOADOUT page (OPERATOR tab). Any face goes with any armor set, or keep the set's own face.
- Every armor set now comes in light, medium and heavy, each with its own look, and every set has a women's build.
- Hulkyard, the new home of Lone Wolf. A shipbreaking slip out in the Scrapline, where a 110 m lane hauler lies half cut apart in the middle of the yard. Fight through the open bow, across the cut-away holds, around the glowing reactor core in the engine section, over the gantry crane and through the yard around it: the hab strip and its canteen, the viewport gallery looking out at the stars, the airlock row, the foreman's office, the sorting floor and the cutter bay. Five levels of decks, walks and grating, built for free-for-all, with loops instead of lanes and spawns that keep you away from other players.
- The yard is alive: cutting torches throw sparks, relief vents breathe steam, dust hangs in the flood lights, and the stars turn slowly past the viewport as the station spins. Hot sodium lamps, haze and light shafts on higher effects settings.
- Real scanned props all over the yard (welding carts, gas bottles, barrels, tool chests, shelving, office and canteen gear) and real recorded sound: the factory hum, the core, the vents, the torches and far-off hull plates clanging.
- Hulkyard is the first map in the Lone Wolf map vote.
- New M.R.C. Retrieval map: Glasswater. Two stations stand on rock headlands over a frozen lake on Vigil, 1.4 km core to core, with the Lung, a 270 m atmosphere tower, rising off its island in the middle. Ski the glacier, race straight across the black ice, or ride the old feed pipeline and come up inside the enemy's generator gallery through its tunnel. Each base takes the look of the side holding it. Glasswater is now M.R.C. Retrieval's main map, and Highlands stays in the map vote.
- Different ground skis differently: black lake ice is the fastest thing on the map, the glacier is close behind, and snow and rock slow you down. The open water round the Lung's island drags you to a crawl, so cross on the causeways.
- Crownline, the new home of Hot Cell and Rooftop TDM. Spawn on the Directorate Crown or the unfinished Scaffold tower and fight across three lanes: the Lumen Atrium (wall-run the two canyons either side of a giant ad Totem), the Lumen Gardens (slide down the glass pavilion roofs into the sunken Basin) and the Loop (a dead monorail with a train stalled on the bend). Above it all runs the Billboard Gantry; below, the Undercroft catches your falls.
- Ziplines: drop off the Loop station's platform onto the cable and ride down onto the stalled train. Jump to let go (with your air jump back) or crouch to drop.
- Thermal vents in the Undercroft blast you back up to the gardens.
- In Hot Cell on Crownline the cell moves after every spike: the Basin, then the Totem gap, then the train roof. A spike blacks out the scored-on team's half for six seconds.
- In Rooftop TDM on Crownline the lanes go dark one at a time and come back.
- Prestige gun skins: every prestige rank now unlocks its own animated skin. Slipstream, Contour Scan and Forgefire for the bronze ranks, Red Tiger Prime, Legion Circuit and Stormguard for silver, and Molten Titan, Core Flow, Sunburst and Eternal for gold. Each one moves on the gun: racing streaks, a scan line, ember cracks, flowing Red Tiger stripes, data pulses, breathing lightning, liquid gold, radium core energy, rings of light, and a drifting starfield in deep black. Every skin fits every gun, they never reset, and everyone in the match sees them. Pick one with the CAMO button on the LOADOUT page, in the new PRESTIGE row. The PROGRESS track shows each skin on its prestige tile. On Effects: Low the skins keep their look but stop moving.
- M.R.C. Retrieval bases now run on their generator. Each base has four loadout stations in its hall: walk up to one of your own and it refits you on the spot with full ammo and energy, and if you have picked a different loadout (press L anywhere in the match) it swaps you into it right there. A station never heals you.
- Force fields seal Glasswater's back ways into each generator gallery, the ice hangar tunnel and the pipeline tunnel. Your own team walks straight through; the enemy can't get past while the generator runs. Knock the generator out and the fields drop. The hall stays open either way.
- A freight lift runs up the shaft from each Glasswater generator gallery to the roof: jump in to ride up, hold crouch to ride down.
- Each Glasswater base's sensor mast shows enemies within 300 m of it to its team: their names show through walls, and your screen counts how many are near your base. A red beacon blinks on top while it has power.
- Knocking out a generator now turns off that base's stations, fields, lift and mast as well as its turrets, until it is repaired. Highlands gets the loadout stations too.

### Improved
- Visors are clear glass with no colour tint, so you can see the face behind them.
- The Picker hood now sits over the head, and the Picker and Substation medium sets have new models.
- Bots on Map Maker maps no longer snag on wall corners and stair mouths, sprint when they travel, and spread over a map's lanes in team matches (each picks a lane when it spawns and pushes it) instead of all piling into the middle.
- Glasswater has weather now: the wind off the glacier gusts snow past you, spindrift races low across the black ice, freezing fog smokes off the open water round the Lung, and the Lung breathes a plume of vapour off its crown. None of it follows you indoors.
- Glasswater has its own sound: wind that rises in the open and drops away inside the stations, the lake ice booming and singing under you, the Lung's turbines as you get close, the hum of the station rooms and steel creaking in the cold by the rig, barges and pipeline. All of it comes from free public-domain recordings, listed on the CREDITS screen.
- Wall runs now work on angled and curved walls, not just straight ones.
- Sliding down a slope speeds you up, and you stay on sloped roofs instead of hopping down them.
- Bots find their way round Crownline's stairs, bridges and tiers.
- Safer spawns in Team Deathmatch on every map. You now spawn where no enemy can see you, away from the fight and near your living teammates, instead of at a random point at your end of the map.

## 0.2.40 · 2026-12-06

### New
- Picking a gun on the LOADOUT page now shows it: point at any gun in the picker and its real 3D model appears at the top, turning slowly and wearing your camo, before you choose it.

## 0.2.39 · 2026-12-06

### New
- The PROGRESS screen is now a battle pass: one long track you scroll sideways, with a tile for every level from 1 to 99 that gives you something, and every prestige rank. Each tile shows a picture of what you get (the armor set itself, the camo, the emblem), and it marks what you have claimed, where you are now and what comes next.
- Armor unlocks by weight class. Meridian and Severed Republic armor is open from level 1 in light, medium and heavy. Every other set opens one weight at a time between levels 5 and 98, and the LOADOUT page shows the level for each weight you still need.

### Improved
- RANK SYSTEMS fits on one screen: all ten ranks with their emblems and names, plus how levels and prestige work, with no scrolling.
- Semi-auto guns and the Breacher shotgun fire much faster when you click quickly. The Lineman, Sentinel, Charter, Wasp and Linecaster now shoot about as fast as you can click, and the Breacher's pump is a lot shorter. A click just before the gun is ready is no longer lost: it fires the moment the gun can. Spamming still widens your spread, so aimed shots stay the best shots. Full-auto guns are unchanged.
- Rooftop Runner has a new name: Freerunner. Its two modes are now Freerunner: Hot Cell and Freerunner: Team Deathmatch. The new name shows on the mode cards, Find Match, the loading screen, the scoreboard, the HUD and friend invites. Same rules, same Curfew rooftops, same 6v6.

## 0.2.38 · 2026-12-06

### Improved
- Camos now unlock with your player level instead of each gun's level: a new camo every few levels from level 4 to 99 (Red Tiger at 33, Master Legend at 99), and every camo works on every gun. Once you prestige, every camo stays open. Gun levels are gone.

### Fixed
- With ray tracing on, the main menu no longer shows TV-style static (or a blown-out white floor) behind and on your operator. The menu now always uses normal lighting.
- With ray tracing on, maps lit by lamps (like the inside of Threshold Ring) no longer go black: the ray tracer now sees every lamp, not just the sun.

## 0.2.37 · 2026-12-06

### Fixed
- Handguns in first person: your wrists no longer stick up above the gun. Both hands now hold the Sentinel, Staccato, Charter and Wasp with a straight, high grip.

## 0.2.36 · 2026-12-06

### Improved
- The seven new guns are held properly in first and third person: each hand sits on the grip and handguard of its own gun, and you aim through each gun's own sights. The Torque and Wasp reload with their real magazines, and their bolt and slide cycle on every shot and lock back when empty. The Rockfall loads its cylinder two rounds at a time and spins it shut, the Sledge carries its bipod folded and the Core Cutter lifts its power cell to vent when it overheats.
- Faces no longer look hollow through helmet visors.

## 0.2.35 · 2026-12-06

A new LOADOUT page, gun levels and camos, seven new guns and a new logo.

### New
- Torque submachine gun: a new primary for the core modes. Hits harder than the Staccato up close and falls off sooner than the Warrant.
- Wasp smart pistol: a new sidearm whose rounds steer to an enemy near your crosshair within 30 m.
- M.R.C. Retrieval loadouts now pick your guns: light armor carries 2, medium 3 and heavy 4, from eight M.R.C. guns. Keys 1 to 4 pick them, and the wheel cycles through.
- Rockfall grenade launcher: six bouncing grenades in a revolving cylinder.
- Linecaster beam rifle: one exact long-range shot that drains a third of your jetpack energy.
- Sledge mortar (heavy armor only): a slow, high lob with a huge blast.
- Mender repair beam: heals teammates and mends your own generators and turrets from up to 14 m away.
- Core Cutter (heavy armor only): a continuous cutting beam that overheats.
- A new BRS: CARGO logo and icon in red and black. You'll see the logo when the game starts and at the top of every menu, and the new icon on the game, the installer, your taskbar and the Start menu.
- Gun levels and camos: every gun now levels up on its own, from 1 to 50, as you get kills with it (headshots, direct hits and multi-kills earn extra, and repairs level the Mender). Each level unlocks a new camo for that gun, 34 in all: 19 field patterns (Red Tiger among them), 12 metals from Gunmetal to Damascus, and the glowing Obsidian, Ion, Radiant and Master Legend at the top. Every camo comes for every gun. Press CAMO next to a gun on the LOADOUT page to pick one, or click a locked one to try it on. Everyone in the match sees your camo, and the end screen shows the guns you levelled.

### Improved
- A cleaner LOADOUT page with two tabs. LOADOUTS has your loadouts and the presets on the left, your operator in the middle and one editor on the right: pick a weight class, then click a gun slot to choose its gun. OPERATOR is just your armor: 15 sets as big cards and the build.
- Presets can't be changed by accident any more: press Customize to copy one into your own loadouts. Your own loadouts can now be deleted too.
- Picking a loadout in a match is now a row of cards over the blurred map, with your last pick ready to go.
- Armor is worn as whole sets: every set comes with its own helmet, so there is no more helmet mixing.
- The colored box on the back of every player is gone. Teams show by the colored names above heads.

## 0.2.34 · 2026-12-06

### New
- PROGRESS screen: click the Progress box on the main menu (or press U) to see every level from 1 to 99 and every prestige rank, with what each one unlocks. Things you have already earned are marked unlocked, the rest show as locked, and the list opens right at your level.
- RANK SYSTEMS: a button on the Progress screen (or R) explains how levels, XP and prestige work, and shows all 10 prestige ranks as bronze, silver and gold emblems with new names, from Runner up to Master Legend.

### Improved
- Crash reports now also cover graphics errors, like the graphics card running out of memory, so those get fixed too.

## 0.2.33 · 2026-12-06

### New
- All-new guns: the Warrant, Lineman, Breacher, Sentinel, Staccato, Charter, Lancer, Cleaver, Cyclone and Nimbus have new models built from our own concept art, at their real sizes. The Lineman is now a full-length battle rifle and the Warrant carries a compact optic.
- Guns have working parts: slides and bolts cycle on every shot and lock back when you run dry, the Breacher's pump racks after each shot with your hand on it, the Charter's cylinder turns a chamber per shot and triggers move with your finger.

### Improved
- New hand grips, sights, reloads and shell ejection for every gun to match the new models: the Lancer loads through a side gate, the Cleaver's cassette and the Nimbus cell slide out the right side, and the Sentinel's magazine comes out of its grip.

## 0.2.32 · 2026-12-06

Fix for the game closing by itself.

### Fixed
- The game no longer closes by itself after a couple of minutes in a match. The names over players' heads were quietly using up more and more graphics memory until the game shut down.
- If the graphics card ever reports a problem, the game now keeps running when it can, and writes down what happened (crash.txt and brs.log next to the game) instead of closing without a word.

## 0.2.31 · 2026-12-06

### New
- Crash reports: if the game crashes or freezes, the next time you open it you're asked whether to send a short report so it can be fixed. You can read every line before it goes. It holds what went wrong, the game version, your graphics card and settings, and the last log lines, and never your files, passwords, chat or username. Choose Ask each time, Always send or Never send in Settings > Network > Crash reports.

### Improved
- The game now keeps a log of your last two sessions in the logs folder, which helps track down problems.

## 0.2.30 · 2026-12-06

### New
- All-new armor: every one of the 15 armor makers now has its own set, built from our own concept art. Tamsin Arms, Pell & Harrow, Meridian Security, Ostra Forge, Greyline, Glowwork, Orrin Lines, Sallis Agricultural, Vey Dynamics, Kessler-Arrow, Saint-Ivo Atelier, Calder Energy, Ystrom Consolidated, The Notary and Aster Tooling. Each set comes with its own helmet, and any helmet fits any armor. Meridian and Ostra also come in a female build.
- M.R.C. Retrieval fighters wear a clip-on jetpack that matches their weight class: slim twin thrusters for light, two nozzles for medium and four nozzles with armored fuel cells for heavy.

### Improved
- Armor is looks only: your weight class still sets your armor and speed, and every set can be worn in any weight class. New makers unlock as you level up.

## 0.2.29 · 2026-12-06

### Improved
- Players standing still now shift their weight and breathe, like a real person holding a rifle, instead of standing frozen. The sway comes from motion capture of someone standing.
- Turning on the spot takes short shuffling steps instead of full walking strides.

## 0.2.28 · 2026-12-06

### New
- One LOADOUT page replaces the Armory and Character screens. Build your loadouts and pick your armor in one place, with your operator standing in the middle wearing it.
- Build up to five loadouts of your own, each with its own name, weight class, primary and secondary. Five presets (Assault, Close Quarters, Marksman, Heavy Support, Runner) are there until you do; changing a preset makes your own copy.
- M.R.C. Retrieval has loadouts of its own: pick your weight class and which gun (Cleaver, Cyclone or Nimbus) is in your hands when you spawn. You still carry all three.
- Before a match, and when you join one already going, the map loads in blurred behind a simple list of your loadouts (or the presets if you haven't built any). Click one or press its number and deploy. The M.R.C. Retrieval side pick is still there.

### Improved
- Armor keeps the colors it was made with, so there are no color or finish picks anymore. In Lone Wolf everyone gets their own color automatically.
- Your old guns and weight class carry over as your first loadout.

## 0.2.27 · 2026-12-06

### New
- M.R.C. Retrieval bases now defend themselves. Each base has a generator in its yard powering three auto-turrets (two on the roof, one guarding the yard) that lock on, lead you and fire plasma bolts you can dodge at speed. Turrets go for whoever is carrying their team's core first.
- Knock out the enemy generator and their turrets go dark. Destroy turrets one by one with discs, plasma and gunfire.
- Repair your own generator and turrets by standing next to them; more people repair faster. A destroyed one comes back online once it is fully repaired. Destroying and repairing both score points.
- Bots raid the enemy generator when both cores are home, shoot turrets that shoot at them, and defenders run back to repair.

## 0.2.26 · 2026-12-06

### New
- Player names over heads, in team colors: blue Meridian, red Severed Republic, purple Reclaimers, and each player's own color in Lone Wolf. Teammates always show (dimmer behind walls). Enemies only show when you can actually see them, close up or with your crosshair on them, so a name never gives away someone behind cover.

### Improved
- Other players' jumps look real: legs tuck on the way up and reach for the ground on the way down, a running leap when moving fast with the pushing foot trailing, and feet together for a standing jump. No more legs splayed in the air.

## 0.2.25 · 2026-12-06

### New
- Menu color (Settings > Interface): pick the highlight colour of the menus. Red, blue, amber, teal, violet or silver; red is the default.
- M.R.C. Retrieval: pick your side on the loadout screen when you join. A side locks while it already has more players than yours, so the teams stay even.

### Improved
- No more "choose your side" screen on first start. In every other mode the game puts you on a team at random, keeping the teams even (party mates still play together).

## 0.2.24 · 2026-12-06

### Improved
- Other players now walk, jog and run with real motion capture: natural strides, heel-to-toe foot roll, hip sway and bounce, blended smoothly by speed, while their feet still plant on the ground without sliding. Aiming keeps a steady walking gait.

## 0.2.23 · 2026-12-05

### New
- CREDITS on the main menu (or press K): a rolling credits screen naming everyone whose work went into the game, from the creator to the engine, tools, textures, sounds, fonts and every open-source library, with their licenses. Scroll it yourself with the mouse wheel or arrow keys, or press Space to pause.

## 0.2.22 · 2026-12-05

### New
- Texture quality setting (Settings > Graphics): Ultra shows every armor, gun, map and prop texture at full size, High, Medium and Low make them smaller so the game runs on cards with less video memory. Restart the game after changing it.

## 0.2.21 · 2026-12-05

### Improved
- Broken glass sounds real all the way down: falling pieces now clink and bounce with real recorded glass, and cracked panes snap and crackle with real recorded cracks, each with many takes so a shower of pieces never repeats.

## 0.2.20 · 2026-12-05

### Improved
- Power Cores has a new name: M.R.C. Retrieval. The M.R.C. (Miniature Reactor Core) is the glowing green reactor core both sides fight over. The new name shows on the mode cards, Find Match, the loading screen, the scoreboard, the HUD, settings hints and friend invites. Same rules, same maps, same 10v10.

## 0.2.19 · 2026-12-05

### Fixed
- Soldiers no longer walk and run with their legs spread wide. Their feet now step in under the hips, close to one line like real walking and running, and their knees bend straight forward instead of bowing out. They stand a little wider when still and wider again when crouched.

## 0.2.18 · 2026-12-05

Players move like real soldiers now, in first person and in third person.

### Improved
- Other players visibly reload, with the off hand pulling the old magazine, going to a pouch for a fresh one and seating it. Empty reloads finish by working the bolt or charging handle. The shotgun loads shell by shell and the launchers load from behind the shoulder.
- Other players raise their gun to the eye when they aim down sights, carry it low and angled while sprinting, and their upper body kicks back with every shot.
- Other players reach up and pull themselves over ledges when they climb, swing their legs over cover when they vault, wind up and throw grenades, and reach toward the anchor when they fire the grappling hook.
- Hits now make other players flinch (harder for headshots), explosions rock them, and they dip on hard landings.
- Standing players turn on the spot with small foot steps instead of sliding their feet round.
- First person: reloads have more weight and follow-through, the camera moves a little with the reload, a mag slap or bolt pull, and vaults and climbs, and sprinting eases in and out smoothly. Heavier armor makes the gun bob and sway with more weight than light armor.

### Fixed
- The power cores in Power Cores now use their real model, the M.R.C. reactor core, instead of a plain glowing ball. It hovers and turns on its pad, the carrier wears it strapped to their back, and it stands on the ground where it was dropped. The hot cell in Rooftop Runner uses the same model.

## 0.2.17 · 2026-12-04

### Fixed
- Spent casings now come out of the ejection port while you aim down sights too, not from a spot in front of the gun.

## 0.2.16 · 2026-12-04

### Fixed
- Spent casings now fly out of each gun's ejection port on the right side of the receiver (or the top of the pistol slide), out to the right and a little up and back, instead of popping out of the middle of the barrel. They leave lying along the gun and tumble end over end like real brass. Fixed for your own gun and for other players' guns, on the rifles, the shotgun, the pistol and the machine pistol.

## 0.2.15 · 2026-12-04

### Improved
- Threshold Ring: dust and scuffs gather on the floor round counters, scanners, kiosks, benches, planters and cargo cases, and the raid's scorch marks now show properly even under the bright concourse lights.

## 0.2.14 · 2026-12-03

### New
- Joining a match on a new map now downloads it automatically.

## 0.2.13 · 2026-12-03

### New
- Threshold Ring is rebuilt three times bigger: a 150 m station ring that turns gently enough not to make you queasy. You fight across a third of it, from the Republic breach at one pressure door to the Authority checkpoint at the other, with sector gates, a tram station, footbridges and the Sky Garden in the middle. The rest of the ring curves up overhead.
- Space outside Threshold Ring: look up through the glass roof at a real star field, the gas giant Corvane Prime with its scrap ring, the green moon Haven, Vigil and Maren, and the glowing mouth of the Corvane Lane.
- A space battle rages outside the station: Authority interceptors and Republic raiders dogfight, a frigate trades flak and missiles with Republic gunships, and ships break up in fireballs. Everyone in the match sees the same fight.
- The west pressure door shows where the Republic blew its way in: a torn breach welded shut, scorch and shrapnel, Republic banners and spray paint, bullet scars round both garrisons, a failing light and beacons that never stopped turning.
- Threshold Ring shops are dressed inside: a café, ticket office, newsstand, hotel lobby, noodle bar, electronics store, pharmacy and more.
- New Graphics settings: Space battle (Off, Calm or Full) and Station spin view (Still, Slow or Real), so you can calm the view outside if the turning bothers you.

## 0.2.12 · 2026-12-03

### Improved
- BRS: CARGO is the full game, not a demo: the word "demo" is gone from the game window and menus.

### Fixed
- Threshold Ring: players no longer spawn or show up outside the ring, which mostly happened when joining online in a party.

## 0.2.11 · 2026-12-02
A brand-new look for the menus, and matches that flow like a big shooter.

### New
- New "Showroom" look for the menus: your soldier stands in a lit studio behind the main menu, wearing the armor you picked.
- New main menu: a big PLAY button, your Armory and Character one click away, and your connection and level on the right.
- New PLAY page with a card for every mode and a short description of each.
- LAST MATCH page: look back at your last result, scoreboard and the XP you earned, then play the same mode again.
- What's New: this window. It opens once after every update, and you can open it any time from the main menu.
- Real models for the Lancer rocket launcher and the Shard grenade, with full hand animations for reloading and throwing.

### Improved
- Matches flow like a big shooter: if you join while others are on the end screen, you wait with them and go into the next match together.
- Press READY on the end screen to skip the wait once everyone is ready.
- Leaving a match early still pays the XP for your score (the finish and win bonuses need you there at the end).
- Find Match keeps you in the menu with a small queue box while it searches.
- Armory and Character now show your soldier in the studio, and you can turn and zoom it.
- Footsteps sound like boots on the ground instead of clanking, and the view no longer bobs with every step.
- Stepping off a ledge is a real fall now, instead of snapping you down to the floor.
- Soldiers' fingers wrap around their guns in third person and on the Character screen, and helmets sit properly on the neck.
- Updating now shows a progress window, and the game starts again by itself when it's done.
- New scoreboard and end screen, and a restyled pause menu, settings and health/ammo display.

### Fixed
- Playing alone online, you no longer land back on an old end-of-match scoreboard.
- The grenade now leaves your hand when the throw lets go, instead of flying out of your face.

## 0.2.10 · 2026-12-02
Online play is smooth, and every gun feels like it should.

### New
- Gunplay pass: every gun has its own learnable recoil pattern, the first aimed shot goes where you point, and long bursts spread out.
- Hits feel like hits: armor sparks and clacks, a crunch when armor breaks, colored hitmarkers and optional damage numbers.
- Every gunshot sounds fuller, and far-away shots echo and arrive a moment late, like real gunfire.
- Firing Range (key 7 on the menu): try every gun on practice dummies and see your time to kill.
- Footsteps you can hear, and head motion in step with your feet.

### Improved
- Movement feels grounded: feet plant on the floor without sliding, and heavier armor takes a moment longer to get going.
- First-person hands: the support thumb no longer covers the sights, and the gun moves more naturally.
- Other players and the Character preview now hold every gun with both hands along the aim.
- Time to kill tuned for light, medium and heavy armor.
- Breakable glass uses real recorded impact and shatter sounds.

### Fixed
- Online: no more rubber banding. The server no longer guesses your moves when your connection hiccups.
- Cyclone rounds now leave the barrel and land on the crosshair.

## 0.2.9 · 2026-12-01
A new Power Cores map, and glass you can shoot through.

### New
- Highlands: a huge new Power Cores map in a river valley on Haven, with hilltop bases, bridges and fords.
- Breakable glass: windows crack, shatter into real falling shards, and break for everyone online.

### Improved
- The six main guns were rebuilt in high detail, with sharper textures up close.
- Aiming down sights now lines the sights up exactly with the crosshair.
- Updates install more reliably: a finished download installs by itself the next time you start the game.
- The main menu shows which version you're on (bottom right).

### Fixed
- The Lineman no longer disappears when you aim down its sight.

## 0.2.8 · 2026-12-01
Faster movement and a calmer menu.

### Improved
- Faster arcade movement, and a real crouch pose for every armor set.
- A short loading card and loadout pick before every match, then a 3-2-1 countdown.

### Fixed
- The menu no longer jumps into a match by itself, and opening Character never starts one.
- Matches load in properly.

## 0.2.6 · 2026-11-30
### Improved
- The Cyclone gatling gun and the Nimbus plasma rifle were rebuilt as full-size, high-detail guns, with new effects and recoil.

### Fixed
- The Cyclone's barrels spin the right way.

## 0.2.5 · 2026-11-30
Make your soldier your own.

### New
- Character screen: pick helmets and outfits separately, save three outfits, and choose your Lone Wolf color and finish.
- First-person arms and hands on every gun, with magazines and full reloads.

### Fixed
- Online play no longer stutters.

## 0.2.2 · 2026-11-30
### New
- Vote for the next map at the end of every match.
- 20 seconds to pick your loadout before a match, and 15 seconds to get ready when you join one already running.
- EXIT GAME button on the main menu and the pause menu.

### Improved
- Find Match takes you to the mode you picked and joins the busiest match.
- The Threshold Ring comes up every other match online.
- Ray tracing: your own gun is lit properly.

### Fixed
- The Linux downloads keep permission to run.

## 0.2.0 · 2026-11-30
The first public test build.

### New
- Online play with Find Match: jump into a match on the official server, with bots filling empty slots.
- Free player accounts: sign up, pick a username and reset your password by email.
- Threshold Ring: a spinning space-station map you can run all the way around.
- Power Cores weapons: the Cleaver disc launcher, the Cyclone gatling gun and the Nimbus plasma rifle.
- Armor outfits, new sidearms and a loadout picker.
- Ragdolls: fighters fall the way the killing shot or blast throws them.
- New menus and HUD with a glowing screen look, and a side to fight for.
- Windows installer and Linux downloads, and the game updates itself.

### Improved
- Real gun fire, layered explosions and smoother jetpack sound.
- Weightier movement and smoother leg animation.
