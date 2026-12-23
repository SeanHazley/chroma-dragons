# Chroma Dragons

A mouse-only rhythm and color duel in the browser, built with Three.js. Every sound is synthesized live, and everything lands on the beat.

**Shape** says what to do. **Color** says which color. **The beat** says when.

| Cue | What to do |
|---|---|
| Diamond | Right-drag to a color next to it on the wheel. Right on the hit is a Chroma Parry |
| Triangle | A slam no color resists. Right tap to dash through it |
| Arrow | Swipe the mouse that way, no button, to knock it back |
| Glyph | Trace the shape with the mouse, one corner per beat |
| Echo | The rival sings colors for a bar, then you flick them back |

Opposite colors hit twice as hard, both ways.

## Controls

Everything is on the mouse. The game doesn't read the keyboard at all.

| Mouse | What it does |
|---|---|
| Left-click the rival | Attack, on the beat: claw up close, breath from range |
| Left-click the floor | Move there (hold to steer) |
| Left-click the sky | Fly above the rival, then click it to swoop |
| Left-click your dragon | Prismatic Burst, when it glows |
| Right-drag | Shift toward that color (or click the big wheel) |
| Right tap | Dash toward the cursor |
| Just move | Swipe along arrows, trace glyphs |

Optional: scroll steps your color, and middle click picks a safe one.

Six rivals, each with their own song (104 to 140 BPM) and specialty. Beating one unlocks the next, and lets you fight in its color.

## Run it

Serve the folder with any static server and open it in a desktop browser:

```
python -m http.server 8765
```

Then go to http://localhost:8765. Three.js loads from a CDN, so you need to be online. If hits feel early or late, use **Calibrate Timing** on the menu.

## Tuning

Every gameplay number, rival, song and attack pattern is in [`config.js`](config.js). Edit, save, reload.
