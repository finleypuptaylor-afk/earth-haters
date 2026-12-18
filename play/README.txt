EARTH HATERS 0.10.0 — Solo/cooperative development build

PLAY
Extract the ZIP first. Open Earth Haters.app on macOS, Earth Haters.exe on
Windows, or Earth Haters.x86_64 on Linux (mark executable if needed).
Native builds require a Godot Forward+ compatible GPU. The Mac app is ad-hoc
signed, not notarized. Browser: desktop keyboard/mouse and WebGL 2.0 required.
Play and get future updates: https://finleypuptaylor-afk.itch.io/earth-haters
Windows/Linux packages are exported but have not been played on those OSes.

CONTROLS AND HOTBAR
WASD move, mouse look, Space jump, Shift sprint, Esc settings.
F at the house computer opens amazan; use its search field or vertical scroll.
R opens Inventory, Crafting and Hotbar tabs. Keybindings are editable in Settings.
1-7 or mouse wheel select a hotbar slot. R > Hotbar assigns any owned tool,
resource, block or machine: click an item then a slot, or drag it into a slot.
Drag slots to swap; right-click a slot to clear. Slots show pictures and counts.
Default assignments: 1 shotgun, 2 axe, 3 wood, 4 casing, 5 empty hands,
6 free starter wrench, 7 whip. Locked/depleted items cannot be used.
Shotgun: left-click fires 12 pellets; V reloads six shells. Axe: left-click trees.
Empty hands at night: left-click punches protesters within 2 m (20 HP, 0.6 s cooldown).
Wrench: left-click a machine within 3.5 m to restore 10 HP and clear its stall.
Whip: left-click a local within 3 m to assign automatic machine repairs.
Right-click a refinery within 3.5 m to add 60 active seconds per carried wood.
Wood need not be equipped; the contextual prompt shows your wood count.
Steel Pipe Casing: right-click a tube within 4 m to fit opaque steel and flanges.
Block/machine: selecting its slot starts placement. Click to place, Q/E rotate,
right-click to cancel; select another slot to cancel its preview.
T connects cast-iron pipes with inspection windows. X packs buildings or deletes individual tubes.
Packing discards attached tubes and stored/in-transit oil. / begs near locals:
25% chance of $25, five-second cooldown. F2 credits, F6 Save Game settings.

OIL AND ECONOMY
Start with $500, a wrench and no purchased machines. Pumpjack $600; seller $100;
tank/refinery $2,000 each; laser drill $10,000; Maga Drill $1,000,000.
Pumpjack makes 10 mB per approximately 20.83 seconds, small laser 50 mB per
approximately 20.83 seconds, and Maga Drill 500 mB/second.
Tanks share 5,000 mB capacity across all stored products and incoming reservations.
Refining consumes 5 mB per two seconds and requires fuel: one wood or 10 mB
kerosene provides 60 seconds of active work, retaining unused fuel while idle.
Blue left hatch: KEROSENE FUEL IN (kerosene only). Rear: CRUDE IN.
Existing bottom crude/heavy feed and legacy kerosene fuel connections still work.
Each batch splits into separate product buffers; outlets cannot change its mix.
Approximate normalized EIA 2025 mix: gasoline 49.14%, diesel 32.12%, kerosene
11.88%, LPG 3.85%, heavy oil 2.03%, naphtha 0.96%. Unconnected products accumulate.
Every input mB is conserved, with small fractions carried across batches/saves.
Real yields vary by crude/process; other outputs and processing gain are omitted.
Reference: https://www.eia.gov/dnav/pet/pet_pnp_pct_dc_nus_pct_a.htm
Front outputs heavy oil; named side outlets output diesel, gasoline, kerosene,
naphtha and LPG. Existing generic refined blend stock remains supported.
Base $/mB: crude 10; heavy oil 8; diesel 14; gasoline 13; kerosene 14;
naphtha 10; LPG 5; existing refined blend 13. These are fixed, rounded gameplay
estimates, not live commodity prices. Inflation adds 10% of base price per rank;
fractional earnings are conserved and displayed accurately.
Typed products remain distinct in pipes, tanks and $300 merger/splitter junctions.

BUILDING AND CRAFTING
R > Crafting works anywhere with a square 3x3 grid and recipe book.
Wood Block: four wood in a 2x2 square. Wooden Pole: three wood vertically.
Lantern: eight iron around wood. Window: eight wood around diamond.
Iron Cross Bar: three iron diagonally, either direction. Iron Bar: three iron
vertically. Iron Chain: four iron in a 2x2 square. Steel Pipe Casing: four iron
above/below/left/right of an empty center, producing one casing per tube.
Iron costs $2,000 each at amazan. New blocks/windows/poles/iron bars are 1.33 m
tall and stack; machines require a complete level platform. Older construction
retains saved sizes. Eight colored blocks cost $1,000 each. Chopped trees give
wood and independently a 70% sapling chance; planted saplings mature in five minutes.
The house crafting table is removed. Conveyor belts/vaults/mining/logging workers
remain retired; their saved resources are salvaged without losing unrelated progress.

NIGHTS, REPAIRS AND POLLUTION
Nights recur every 15 minutes and last two minutes. Protesters arrive around
builds continuously, capped at 8 on night 1, then +0.5 slots/night rounded down.
Pollution speeds arrivals. Each eliminated protester awards $100.
At pollution 1,500+, newly spawned protesters carry guns: 32 m range, 5 HP/second.
Solid blocks, buildings, pipes and terrain stop bullets; no shooting through cover.
At each night start, each powered raid-registered machine has one 10% stall roll.
Wrench repairs restore 10 HP per click (0.5 s cooldown) and clear a stall.
Stalls pause production, fuel consumption and relevant machine effects/defense.
Whip costs $100,000. Assigned locals walk to damaged/stalled machines, repairing
10 HP per two seconds and clearing stalls. Assignment and machine condition save.
Shotgun/turret cost $100,000 each; axe $30,000. Turrets fire at night.
Cooper Minivan $10,000 lures protesters within 24 m. Lured protesters destroy nearby
builds within 5 m before boarding from any side. The fictional trap has no gore.
Machine HP: pumpjack 50, laser 100, refinery 60, seller/turret 100.
Maga Drill is immune to HP damage but may stall. Destroyed machines cannot be repaired.
At pollution 1,000, sickness begins; trees wither at 1,200. An oxygen mask unlocks
at 1,200 for $500,000. At 2,000 without a mask, Restart/Enter starts a new world
while retaining previous saves. Smoke rises from machines and smog accumulates.
High-pollution fog/smoke are capped, close smoke fades, and day/night ambient
lighting stays readable without changing pollution, penalties or enemy difficulty.
The first 10 pollution levels grant a choice of +10% base production, transport
or oil prices. Later thresholds grow by 50%: 10, 15, 22.5, 33.75...
Choose automatic selection to stop popups; change it under Esc > Gameplay.

SKIES, PRAIRIE AND INDUSTRIAL PIPES (0.9.0)
The sun follows the saved day/night clock across the sky, with vibrant sunrises,
sunsets, layered clouds and stars. Esc > Graphics > Use original sky restores
the former sky; performance presets leave this explicit choice alone.
Rolling prairie continues beyond the impassable playable borders, with low
hills and sky-matched haze. Playable terrain heights and saved positions remain.
Distant grass retains its olive/gold palette without the orange color shift.
Machine ports now mount to model surfaces with necks and bolted iron flanges.
Default pipes are rough cast iron, with oval inspection windows every 3 m;
steel cladding also retains the windows. Existing routes, product flows,
hatch IDs, solid pipe collisions and save data remain supported.

LANDSCAPE, FLUIDS AND GRAPHICS
Original olive-and-gold 3D grass blankets the plains with mirrored instances.
Grass render distance is adjustable from 20 to 1,200 m; distant coverage stays
visible across hills using lightweight patches based on the original blades.
Detailed original oak trees have textured bark, leaves and distance detail;
chopping, pollution withering and old saved tree IDs remain supported.
Inspection windows show each oil product with its own representative liquid appearance.
Esc > Graphics adds color vibrance, lighting depth, shadow quality/distance/
softness and anti-aliasing. Use Low-end computer or Minimal lag on slower PCs.
Native and browser renderers support the core settings; high desktop quality
adds contact-softening where supported. Performance depends on the device.

SAVES AND SETTINGS
Worlds receive reusable random 12-digit save numbers. Esc > Save Game shows the
number and Save Now / Load controls; autosave runs every 30 seconds.
Use a number in another tab of the SAME BROWSER on the SAME DEVICE to resume.
The newer tab owns saving so an old tab cannot overwrite it. Save numbers are
local, not cloud storage; clearing browser site data deletes them. Native saves
are also local. Starting a new world retains earlier slots. Older saves remain supported.
Hotbar layout, inventory, machines, typed/in-transit oil, balances, fuel, repairs,
equipment, pollution, forestry, upgrades and night progress are preserved.
Esc has sensitivity/FOV, audio, editable keybindings, graphics/particles/animations,
comfort, progression, password-locked Admin, Multiplayer and Save Game.
Low-end and Minimal lag presets reduce rendering cost. Solo Settings pauses;
multiplayer continues. Admin closes/relocks with Settings. Its password is not
stored in readable text; client-side checks can be modified by changing the game.

MULTIPLAYER
Esc > Multiplayer > Host Room creates a separate six-character room, up to 8 players.
The creating PLAYER runs the world and must stay in the game. No service on the
game creator's Mac is needed. The independent HTTPS service exchanges short-lived
WebRTC connection details; gameplay travels directly between the players.
Only the host saves the shared world or uses Admin/upgrades. Guests keep their
hotbar layout and recover their original solo saves on leave/disconnection.
Some restrictive networks need TURN, which is not configured. No host migration.
Native WebRTC license/source notices are bundled as WEBRTC-LICENSE-*.txt.

CREDITS AND UPDATES
F2 and CREDITS.txt show the main game credits. Required model/software attribution
and license notices are under Licenses & acknowledgments and ACKNOWLEDGMENTS.txt.
The existing itch.io page receives browser/macOS/Windows/Linux updates.
The editable project/source backup is private; public downloads contain playable builds.
Content includes stylized violence against human-like locals/protesters and a fictional
gas trap; no gore. This remains an in-development game.
