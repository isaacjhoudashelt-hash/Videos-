# Animation kit

Makes vertical 1080x1920, 30 fps blocky 3D animated Shorts with voices, music, sound effects and one-word captions.

## Steps
1. `bash setup.sh` once per session.
2. Pick the next number N (one higher than the biggest `scenesN.js`). Write `scriptN.js` and `scenesN.js`.
   **Read `script20.js`, `scenes20.js`, `script23.js` and `scenes23.js` first and copy their structure.**
3. `bash prep.sh N name1 name2`. It prints lines the speech check misheard and makes `build/sheet_NAME.jpg`. LOOK at the sheet.
4. Fix problems. Redraw single shots with `node shoot.js NAME still 3:1.2 7:.5` (shot:seconds) -> `build/NAME_00.jpg`...
5. `nohup bash render.sh NAME > NAME.log 2>&1 &`, one video at a time (2 CPUs), then poll for ALLDONE.
6. Check `ffprobe` (h264 + aac, right length) and a contact sheet of the finished video before posting.

## Hosting a finished video
TikTok needs a public link. Put the day's files on a branch called `daily`, replacing yesterday's:
in a new clone, `git checkout --orphan daily`, remove everything, add only today's mp4 files, commit, `git push -f origin daily`.
Never force-push any other branch. Link: `https://raw.githubusercontent.com/isaacjhoudashelt-hash/Videos-/daily/FILE.mp4`
(use simple lowercase-with-dashes names; check that it returns 200 first).

## Saving work
Commit new scripts, scenes, `main.js` and `STORIES.md` to the `kit` branch. Never commit voice/, build/, out/ or any
account ids, emails, keys or analytics. This repository is public.

## Script format
`castN = {story:{speaker:[voice, pitch, speed]}}`, `musicN = {story:{key:0-6, bpm:108-120}}`,
`scriptN = {story:C=>[ [speaker, "Text with one *big* word.", gapAfterSeconds, [['sfx', offset]], shot], ... ]}`
- A negative sound offset counts from the end of the line; `'e.2'` means .2 seconds after the line ends. Speaker `''` with text `""` is a silent beat; the gap is its length.
- shot: `set` 'hall' or 'class', one entry per character (`{vis,x,y,z,ry,f,pose,blush,shake}`), `cam`, `lines:1` speed lines,
  `em:[['hearts','name']]`, plus any flags your scene reads. Character state CARRIES to the next shot, so reset everyone
  (the `c()` helper with `off` does this).
- Sound flags: `quiet:1` music off, `soft:1` soft piano and warm light (emotional part), `vol:.5` line volume,
  `hb:[bpm0,bpm1,gain]` heartbeat, `rv:1` robot voice, `th:[['hero'|'tuba'|'disco'|'jig'|'box',gain]]` theme song.
- Voices: am_puck am_eric am_liam am_michael am_adam am_onyx af_heart af_bella af_nova af_sky bf_emma bm_george.
  Kids: pitch 1.12-1.36. Adults: .9-1.05. Speed 1.0-1.14.
- Faces: smile happy sad angry shock panic smug flat love off.
  Poses: idle talk wave point up shock hips hide shy cross think heart cheer slump0 slump carry push hold give give2 stoop.
- Sounds: whoosh pop ding coin blip boing thud clang sparkle womp riser shrink powerdown rewind alarm sizzle splash fire
  hum float bub honk quack bark clap laugh ooh aww hic.

## Scene format
Each story returns `{set0,C,cast,wipe,col,hook,update,overlay}`. `avatar({skin,shirt,pants,shoe,hair,face,print,extra})` from
rb.js. `hair2`: fluffy spiky long pony bun. `goose()` from scenes13.js is the running-gag goose.
Handy: `cl(x,y,fov)` close-up, `two`, `full`, `mkSets`, `tee`, `suit`, `soft`, `wr` (outlined text), `pill`, `proj`.

## Known traps
- `mat(color)` is shared. Never recolor it; clone the material first.
- The hall wall blocks cameras farther than z=24. At z=24, x beyond about 4 is out of frame.
- Hook banner: about 20 characters per line at size 104; use 80-90 for longer lines.
- Over-the-head labels in the first shot must sit below the banner (y of at least 560).
- Hats, buns and tall hair need the label and camera raised. Look at every shot.
- Commands over 10 minutes get cut off, so render in the background.
- `*word*` is emphasised: use one or two per line.

## The regular cast (use them in every new story)
The world: everybody has a battery over their head. It drops when they do things or feel big feelings.
- **Finn**: the hero. Black fluffy hair, gray battery shirt, orange cuffs, blue jeans. Always low. Kind, dramatic, bad at planning.
- **The goose**: always at 999%. Nobody knows why. Honks at the worst moment. Usually gets the last laugh.
- **Dave**: best friend. Spiky orange hair, yellow I LOVE TALKING shirt. Never stops talking.
- **Skye**: always near 100%. Goes to bed at eight.
- **Grandpa Pops**: at 3% since 1980.
- **Mia**: Dave's little sister. Her battery doesn't hold a charge well, and friends share theirs (see scenes19 `thief`).
- **The teacher**: nameless, tired, funny.
`scenes23.js` swap has reusable parts: `sw:[a,b,t]` makes two batteries fly across and trade places, anybody over 900 gets
spiky hair and lightning, `night` turns the lights off, `sit` seats Finn on the floor, and `capY` moves a shot's caption.
`scenes25.js` hiccups has more reusable parts: `hic:[['finn',t,n]]` makes a character hiccup and lands on battery number n (they
fall flat at 5 or less and leap at 90 or more), `ball:'play'` is a game of catch, `sit:1` seats Finn and Pops on the grass,
`set:'yard'` is Grandpa's yard, `eve:1` or `soft:1` makes it sunset, and `stuck` puts Finn's head through the ceiling.
How to build them: `const b=scenes5.battery(S),cast=b.cast` (see `scenes22.js` lowpower and `scenes19.js` thief), then draw
batteries with `batt()` from scenes19.js. Keep their looks the same every time. `graying()` in scenes22.js drains one
character's colour.
Real voice recordings: put them in `rec/STORY/07.wav` (the number is the script line) and audio.py uses them instead of the
computer voice. Never commit rec/: this repository is public.

## Town stories (the main style now: copy script26.js + scenes26.js)
The owner asked for one video a day like "My Cloud Only Cries". Read `script26.js` and `scenes26.js` before writing a new one.
- The shape: a fast narrator (`fvo`) explains ONE strange rule about the town in the first line, 3-4 funny townspeople show it, Finn is
  the worst at it, something goes wrong, the adults fail in quick funny ways, Finn's weakness saves everybody, one honest quiet
  moment, then a last joke from the goose. Something big must already be moving in the first frame.
- A new shot every 1-3 seconds and every camera moves. `q(x,z,{a,d,h,l,f, a2,d2,h2,l2})` orbits a point from a to a2; `cams:[{at:0,...},
  {w:4,...}]` cuts when word 4 of the line is said. main.js supports this (`p2`, `l2`, `end`).
- Reusable from scenes26.js: `townSet()` (bakery, town hall, plaza) and `people()` (baker, mayor, coach). Finn, Skye, Dave and the
  teacher come from `scenes5.battery(S)`; hide the ones you don't use (`c.g.visible=false`), Grandpa Pops too, or they stand in every shot.
- Captions sit about 1/5 of the picture height below the middle. Aim `l` low enough that the face is above them, or move them with `capY`.
- Extra sounds: `rain` (3 s) and `boom` (thunder). Loud sounds on top of a short line hide it, so place them after the line (`'e.05'`).
- Keep the front of the plaza clear of tall props; they block the first shot.
- No batteries over heads in town stories; that is the other world.

## What works on this channel (update as new numbers come in)
- Short titles: 2-4 words and one emoji. One simple rule, shown in the first 2 seconds.
- A number over people's heads or a body that changes, getting worse and worse. Embarrassment and crush moments.
- Funny first, then one honest emotional moment, then a quick gag. End soon after the problem is solved.
- 30-45 seconds. Weaker: plain silly-creature stories and long titles.
- Best of the recent batch: Don't Blush and Big Head. Both follow ONE kid whose own body changes, with the consequence shown
  in the first 6 seconds. The 31-37 second videos were finished more often than the 45-60 second ones.
- The first battery story was the most-watched YouTube Short of the last week of December, well ahead of second place
  (Saying Sorry Makes You Shrink). Both are one kid with one rule, and short titles. Keep building on the battery world.
- Most people who leave do it in the first 4 seconds, so the first shot has to change something on screen.
- Weaker: openings that introduce a list of people (The Battery Thief's suspects) and long "At My School..." titles.
- Week ending Jan 1, 2027: the first battery story is still far ahead on YouTube. On TikTok the best finished videos are the
  30-37 second ones about one kid's body changing (Don't Get Jealous, Don't Blush, Too Many Arms, Big Head). About twice as
  many people finish them as the 50-60 second "At My School..." ones. Aim for 32-40 seconds.
- On the first battery story most of the leaving happens in the first 10% of the video, then it holds steady. Spend the most
  effort on the first shot.
- The owner also made a long video about the goose's battery hitting 0. Don't make that story again.
- Don't lean on the same twist every time. "The other person secretly has the same problem" was used in Don't Blush and
  The Magnet, so avoid it for a while.

- Lines that start with a name ("Abe? My shoe?") get misheard. Start with a normal word instead ("What about my shoe?").
- Captions sit at about y=1330. In close-ups keep shirt text low on the shirt, below the caption.
- In `update`, make `.visible` a real true/false (`!!x`). An undefined value still draws the object.

## Rules
- Original stories and characters only. Never use names, plots, lines or designs from other channels, games, films or shows.
- Made for kids: no swearing (reword anything the speech check hears as a swear), violence, romance beyond a simple crush,
  dangerous stunts kids could copy, brands or real people.
- If a video has a problem you can't fix, don't post it.
