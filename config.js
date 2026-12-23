// =====================================================================
//  CHROMA DRAGONS — BALANCE & TUNING
//  Every gameplay number lives here. Edit, save, reload the page.
//  Times are in seconds unless the name says "Beats".
// =====================================================================
window.CONFIG = {
  tempo: {
    countInBeats: 4,        // beats of "3, 2, 1, FIGHT" before combat (each rival's song sets its own bpm)
  },

  timing: {
    parryWindow: 0.10,      // +/- around an enemy hit for a shift to count as a Chroma Parry
    onBeatWindow: 0.12,     // +/- around a beat for attacks / shifts / dashes to count "on beat"
    maxBeatFraction: 0.24,  // on fast songs the on-beat window shrinks to this fraction of a beat
    inputOffset: 0.0,       // calibration: added to input times (positive if you press early)
                            // the in-game CALIBRATE TIMING button overrides this and remembers it
  },

  // timing tiers for every rhythm input (attacks, shifts, dashes). "Good" = timing.onBeatWindow
  judgement: {
    perfectWindow: 0.040,   // +/- seconds
    greatWindow: 0.075,
    perfectMult: 1.25,      // extra damage on top of onBeatBonus
    greatMult: 1.1,
    perfectBurstBonus: 2,   // extra Prismatic meter for a perfect hit
    musicalHits: true,      // on-beat hits play a chord note, snapped to the beat
  },

  calibration: {
    taps: 16,               // clicks collected
    skip: 4,                // first few ignored while you lock in
  },

  colors: {
    // wheel order matters: opposites are 3 apart, neighbors 1 apart
    names: ['Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet'],
    hex:   ['#ff2d4b', '#ff8a1e', '#ffe330', '#2dff7a', '#2d8bff', '#b64dff'],
  },

  matchups: {
    opposite: 2.0,          // attacker directly across the wheel
    neighbor: 0.5,          // attacker next to defender (resisted)
    same: 0.75,             // same color
    other: 1.0,             // two steps apart
    parryMaxMult: 0.75,     // a shift parries only if the new color takes <= this multiplier
  },

  nativeBonus: 1.25,        // damage bonus while a dragon is in its native color

  player: {
    maxHealth: 100,
    maxEnergy: 100,
    energyRegen: 9,         // per second
    healOnPhase: 20,        // health back when you break a rival into its next phase
    nativeColor: 4,         // Blue. Beating a rival unlocks its color as another native you can pick
    moveSpeed: 14,
    moveResponse: 14,       // higher = snappier acceleration
    flyUpSpeed: 11,
    diveSpeed: 16,
    gravity: 22,
    maxHeight: 16,
  },

  // shared by every rival; health, size, song and attacks are per rival in `rivals` below
  enemy: {
    maxEnergy: 100,
    energyRegen: 8,
    preferredDistance: 13,
    followHeight: 0.2,      // how much it rises when you climb (0 = not at all, 1 = fully)
    hoverHeight: [1.5, 6],  // min/max altitude it drifts between
  },

  shift: {
    onBeatCost: 5,
    offBeatCost: 22,
    distanceMult: [0, 1, 1.6, 2.3], // index = steps around the wheel (1 = neighbor, 3 = opposite)
    blendSpeed: 14,         // how fast body color blends to the new color
  },

  dash: {
    speed: 40,
    duration: 0.17,
    iframes: 0.22,
    onBeatIframes: 0.45,
    cooldown: 0.5,
  },

  claw:   { damage: 8, range: 6.5, cooldown: 0.28 },
  // click the sky to fly above the rival, then click the rival to dive onto it from any range
  swoop: {
    damage: 13,             // a claw is 8 and a breath 5, but climbing costs you a beat
    minHeight: 2.5,         // how far above the rival you must be
    maxAbove: 8,            // how far above it you can climb
    hoverBeats: 4,          // beats you stay up before drifting back to its height
    duration: 0.15,         // seconds from click to impact
    cooldown: 0.4,
  },
  breath: { damage: 5, speed: 48, cooldown: 0.42, hitRadius: 3.0, lifetime: 1.4 },

  onBeatBonus: 1.5,         // attack damage multiplier when on beat
  offBeatMult: 0.7,         // attack damage multiplier when off beat

  combo: {
    perHit: 0.1,            // +10% damage per combo step
    maxMult: 2.5,
    burstGainPerHit: 4,     // Prismatic meter gained per on-beat hit
    burstGainSuperBonus: 2, // extra meter for super-effective hits
    burstGainParry: 12,
    meterMax: 100,
  },

  parry: {
    energyGain: 35,
    staggerBeats: 3,
    staggerDamageTakenMult: 1.3,
    // COLOR RUN: a chain that walks around the wheel one color per beat. Each parry in it keeps the run going
    runEnergyGain: 12,
    runBurstGain: 5,
    fullRunBurstGain: 15,   // extra meter for parrying every note of a run
  },

  // ECHO: the rival sings colors for a bar, you flick the same ones back on the next bar
  echo: {
    window: 0.14,           // +/- timing window per answer
    damagePerNote: 28,      // each right answer, released together at the end. Combo does not multiply it
    perfectMult: 1.5,       // every answer right
    staggerBeats: 3,        // stagger after a perfect echo
    missDamage: 6,          // you take this per wrong or missed answer
    burstGain: 5,           // Prismatic meter per right answer
  },

  // GLYPH: the rival draws a shape on screen. Trace it with the mouse, reaching each corner on its beat
  glyph: {
    nodeRadius: 46,         // px from a corner that still counts, measured on its beat
    grace: 0.09,            // seconds early / late you may pass through a corner for a GOOD
    followPx: 70,           // stay this close to the moving guide to count as following the line
    size: 0.25,             // shape radius as a fraction of the window's smaller side
    maxSizePx: 210,
    damagePerNode: 16,      // released together at the end, in YOUR color (so shift first!). Combo does not multiply it
    flawlessMult: 1.3,      // every corner hit and the line followed at least flawlessFollow of the time
    flawlessFollow: 0.75,
    staggerBeats: 3,
    missDamage: 6,
    burstGain: 4,
  },

  // SWIPE: arrow-shaped notes. Flick the mouse in the arrow's direction on the beat (no button) to knock it back
  swipe: {
    window: 0.14,           // +/- seconds around impact
    distancePx: 70,         // how far the mouse must travel...
    withinSec: 0.12,        // ...in this much time
    accuracy: 0.8,          // 1 = exactly along the arrow, 0.7 = within 45 degrees
    reflectDamage: 12,      // damage dealt back, in the note's color
  },

  // echoes and glyphs share this
  duels: {
    cooldownBeats: 16,      // minimum beats between set pieces
    pityPerChain: 0.4,      // each normal chain without one makes the next this much likelier (0.4 = +40%)
    healPerfect: 12,        // health back for a perfect echo or a fully traced glyph
  },

  stains: {
    threshold: 5,           // stains of one color before the defender is forced one step toward it
  },

  enemyAttack: {
    travelBeats: 1,         // projectile flight time (capped by the telegraph lead)
    fakeSwitchBeats: 0.5,   // how long before impact a fake-out flips to its real color
    // SLAM: a white attack no color resists. Dash through it on the beat.
    slamDamageMult: 1.6,    // x phase damage
    slamPerfectWindow: 0.15,// dash pressed this close to impact = PERFECT DODGE
    slamPerfectBurst: 10,   // Prismatic meter for a perfect dodge
  },

  // ===================================================================
  //  RIVALS, in ladder order
  //  song:   16-step patterns, one bar each ('.' = silent). bass: x = root, o = octave up
  //          key = semitones up from A minor. prog = [bass note, chord notes...] per bar
  //          lead = 16 eighth notes over 2 bars, semitones above A (null = rest). swing 0 to 0.3
  //          Keep a kick on steps 1, 5, 9, 13 so the beat is always audible.
  //  phases: hpAbove = the phase lasts while health is above this fraction
  //          leadBeats = warning time, notes = chain length, spacing = beats between hits
  //          fake / slam / run / echo / glyph = chance per chain of each trick, swipe = chance per note
  //  glyphs: shapes this rival draws: triangle, square, bolt, hourglass, star, circle, infinity
  //          glyphStep = beats between corners
  //  echo:   len = colors sung (max 4), jumps = not only neighboring colors, hidden = answer from memory
  // ===================================================================
  rivals: [
    { name: 'Cinder', color: 0, hint: 'Slow and honest. Learn to resist, parry and echo.',
      maxHealth: 700, scale: 1.2, shape: [1, 1, 1], wings: 1, eye: '#ffe9a0',
      echo: { len: 3, jumps: false, hidden: false },
      glyphs: ['triangle'], glyphStep: 1,
      song: { bpm: 104, key: 0, swing: 0, bassWave: 'sawtooth', leadWave: 'sawtooth',
        prog: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62]],
        kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bass: 'x.o.x.o.x.o.x.o.', stab: '...x..x...x...x.',
        lead: [0, 3, 7, 10, 12, 10, 7, 5, 3, 5, 7, 3, 0, -2, 0, 3] },
      phases: [
        { hpAbove: 0.60, leadBeats: 2, notes: [1, 1], spacing: [2],    rest: [2, 3], fake: 0, slam: 0, run: 0, echo: 0.0, glyph: 0.00, swipe: 0.00, damage: 6, counterChance: 0.3, moveSpeed: 6 },
        { hpAbove: -1,   leadBeats: 2, notes: [1, 2], spacing: [2, 1], rest: [1, 3], fake: 0, slam: 0, run: 0, echo: 0.5, glyph: 0.40, swipe: 0.15, damage: 8, counterChance: 0.5, moveSpeed: 7 },
      ] },

    { name: 'Saffron', color: 1, hint: 'Swings heavy. White SLAMS must be dashed on the beat.',
      maxHealth: 1000, scale: 1.55, shape: [1.15, 1.05, 0.95], wings: 0.9, eye: '#fff3c0',
      echo: { len: 3, jumps: false, hidden: false },
      glyphs: ['square', 'triangle'], glyphStep: 1,
      song: { bpm: 112, key: 5, swing: 0.22, bassWave: 'square', leadWave: 'square',
        prog: [[45, 57, 60, 64], [43, 55, 59, 62], [41, 57, 60, 65], [43, 55, 59, 62]],
        kick: 'x...x..xx...x...', snare: '....x.......x..x', hat: 'x.xxx.xxx.xxx.xx', bass: 'x..xo...x..xo.x.', stab: '......x.......x.',
        lead: [12, null, 10, 7, null, 5, 7, null, 3, null, 5, 7, null, 3, 0, null] },
      phases: [
        { hpAbove: 0.66, leadBeats: 2, notes: [1, 2], spacing: [2, 1],    rest: [1, 3], fake: 0, slam: 0.35, run: 0, echo: 0.0, glyph: 0.25, swipe: 0.20, damage: 8,  counterChance: 0.4, moveSpeed: 6 },
        { hpAbove: 0.33, leadBeats: 2, notes: [2, 3], spacing: [1, 2],    rest: [1, 2], fake: 0, slam: 0.45, run: 0, echo: 0.3, glyph: 0.30, swipe: 0.25, damage: 9,  counterChance: 0.5, moveSpeed: 7 },
        { hpAbove: -1,   leadBeats: 2, notes: [2, 4], spacing: [1, 1, 2], rest: [0, 2], fake: 0, slam: 0.60, run: 0, echo: 0.3, glyph: 0.30, swipe: 0.30, damage: 10, counterChance: 0.6, moveSpeed: 8 },
      ] },

    { name: 'Solstice', color: 2, hint: 'COLOR RUNS circle the wheel. Step one color per beat.',
      maxHealth: 1200, scale: 1.25, shape: [0.85, 0.9, 1.2], wings: 1.3, eye: '#ffffff',
      echo: { len: 4, jumps: false, hidden: false },
      glyphs: ['circle', 'square'], glyphStep: 1,
      song: { bpm: 120, key: 3, swing: 0, bassWave: 'sawtooth', leadWave: 'triangle',
        prog: [[48, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 57, 60, 65]],
        kick: 'x...x...x...x...', snare: '....x.......x...', hat: '..x...x...x...x.', bass: 'x.o.x.o.x.o.x.oo', stab: 'x..x..x...x..x..',
        lead: [7, 10, 12, 15, null, 12, 10, 7, 5, 7, 10, 12, null, 10, 7, 3] },
      phases: [
        { hpAbove: 0.66, leadBeats: 2, notes: [1, 2], spacing: [2, 1],      rest: [1, 3], fake: 0,    slam: 0.0,  run: 0.45, echo: 0.0,  glyph: 0.30, swipe: 0.20, damage: 9,  counterChance: 0.5, moveSpeed: 8 },
        { hpAbove: 0.33, leadBeats: 2, notes: [2, 4], spacing: [1, 1, 2],   rest: [1, 2], fake: 0,    slam: 0.25, run: 0.45, echo: 0.25, glyph: 0.25, swipe: 0.30, damage: 10, counterChance: 0.6, moveSpeed: 9 },
        { hpAbove: -1,   leadBeats: 2, notes: [3, 4], spacing: [1, 0.5, 1], rest: [0, 2], fake: 0,    slam: 0.25, run: 0.55, echo: 0.3,  glyph: 0.30, swipe: 0.35, damage: 11, counterChance: 0.7, moveSpeed: 11 },
      ] },

    { name: 'Verdigris', color: 3, hint: 'A liar. Attacks flip color at the last moment.',
      maxHealth: 1300, scale: 1.3, shape: [0.95, 1.15, 1.05], wings: 1.05, eye: '#ffd0f0',
      echo: { len: 4, jumps: true, hidden: false },
      glyphs: ['bolt', 'hourglass'], glyphStep: 1,
      song: { bpm: 126, key: -2, swing: 0, bassWave: 'triangle', leadWave: 'square',
        prog: [[38, 57, 62, 65], [45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62]],
        kick: 'x...x...x...x.x.', snare: '....x..x....x...', hat: 'x.x.x.x.x.x.x.xx', bass: 'x..x..x.x..x..o.', stab: '..x..x....x..x..',
        lead: [5, null, 7, 8, null, 7, 5, 3, 0, null, 3, 5, null, 7, 3, null] },
      phases: [
        { hpAbove: 0.66, leadBeats: 2, notes: [2, 3], spacing: [2, 1],      rest: [1, 2], fake: 0.25, slam: 0.15, run: 0.0,  echo: 0.0,  glyph: 0.30, swipe: 0.30, damage: 10, counterChance: 0.6, moveSpeed: 8 },
        { hpAbove: 0.33, leadBeats: 2, notes: [2, 4], spacing: [1, 1, 2],   rest: [1, 2], fake: 0.35, slam: 0.25, run: 0.2,  echo: 0.25, glyph: 0.30, swipe: 0.35, damage: 11, counterChance: 0.7, moveSpeed: 9 },
        { hpAbove: -1,   leadBeats: 2, notes: [3, 5], spacing: [1, 0.5, 1], rest: [0, 1], fake: 0.45, slam: 0.30, run: 0.2,  echo: 0.3,  glyph: 0.30, swipe: 0.40, damage: 12, counterChance: 0.8, moveSpeed: 11 },
      ] },

    { name: 'Nocturne', color: 5, hint: 'Sings in the dark. Echo its colors from memory.',
      maxHealth: 1450, scale: 1.4, shape: [0.9, 0.95, 1.3], wings: 1.4, eye: '#c0fff5',
      echo: { len: 4, jumps: false, hidden: true },
      glyphs: ['infinity', 'circle'], glyphStep: 1,
      song: { bpm: 132, key: 2, swing: 0, bassWave: 'sawtooth', leadWave: 'sawtooth',
        prog: [[45, 57, 60, 64], [40, 55, 59, 64], [41, 57, 60, 65], [38, 57, 62, 65]],
        kick: 'x...x...x...x...', snare: '....x.......x.x.', hat: 'xxxxxxxxxxxxxxxx', bass: 'x.xox.xox.xox.xo', stab: 'x.....x.....x...',
        lead: [12, 7, 3, 7, 10, 7, 3, -2, 8, 3, 0, 3, 5, 3, 0, -4] },
      phases: [
        { hpAbove: 0.66, leadBeats: 2, notes: [2, 3], spacing: [1, 2],        rest: [1, 2], fake: 0.10, slam: 0.20, run: 0.2,  echo: 0.4,  glyph: 0.25, swipe: 0.20, damage: 10, counterChance: 0.6, moveSpeed: 9 },
        { hpAbove: 0.33, leadBeats: 2, notes: [3, 4], spacing: [1, 0.5, 1],   rest: [1, 2], fake: 0.15, slam: 0.30, run: 0.25, echo: 0.4,  glyph: 0.25, swipe: 0.30, damage: 12, counterChance: 0.7, moveSpeed: 10 },
        { hpAbove: -1,   leadBeats: 1, notes: [3, 6], spacing: [1, 0.5, 1],   rest: [0, 1], fake: 0.20, slam: 0.35, run: 0.25, echo: 0.45, glyph: 0.25, swipe: 0.30, damage: 13, counterChance: 0.8, moveSpeed: 11 },
      ] },

    // the last rival has no color of its own: its native color changes every phase
    { name: 'Spectra', color: 2, prismatic: true, hint: 'Every color, every trick. Its native color keeps changing.',
      maxHealth: 1800, scale: 1.6, shape: [1, 1, 1.15], wings: 1.35, eye: '#ffffff',
      echo: { len: 4, jumps: true, hidden: true },
      glyphs: ['star', 'hourglass', 'infinity'], glyphStep: 1,
      song: { bpm: 140, key: 0, swing: 0, bassWave: 'sawtooth', leadWave: 'sawtooth',
        prog: [[45, 57, 60, 64], [41, 57, 60, 65], [48, 55, 60, 64], [43, 55, 59, 62], [38, 57, 62, 65], [45, 57, 60, 64], [41, 57, 60, 65], [40, 55, 59, 64]],
        kick: 'x...x...x...x..x', snare: '....x..x....x..x', hat: 'x.xxx.xxx.xxx.xx', bass: 'x.oxx.oxx.oxx.ox', stab: '...x..x...x..x..',
        lead: [0, 7, 12, 15, 14, 12, 7, 10, 12, 8, 5, 8, 7, 3, 2, 3] },
      phases: [
        { hpAbove: 0.66, native: 1, leadBeats: 2, notes: [2, 4], spacing: [1, 1, 2],   rest: [1, 2], fake: 0.15, slam: 0.30, run: 0.30, echo: 0.3,  glyph: 0.30, swipe: 0.30, damage: 11, counterChance: 0.7, moveSpeed: 9 },
        { hpAbove: 0.33, native: 3, leadBeats: 2, notes: [3, 5], spacing: [1, 0.5, 1], rest: [0, 2], fake: 0.25, slam: 0.35, run: 0.30, echo: 0.35, glyph: 0.30, swipe: 0.35, damage: 12, counterChance: 0.8, moveSpeed: 11 },
        { hpAbove: -1,   native: 5, leadBeats: 1, notes: [4, 6], spacing: [1, 0.5, 1], rest: [0, 1], fake: 0.30, slam: 0.45, run: 0.35, echo: 0.4,  glyph: 0.35, swipe: 0.40, damage: 13, counterChance: 0.9, moveSpeed: 12 },
      ] },
  ],

  burst: {
    length: 6,              // color prompts in the sequence
    leadBeats: 2,           // beats before the first prompt
    window: 0.15,           // +/- timing window per prompt
    baseDamage: 40,
    perColorDamage: 22,
    perfectMult: 1.5,       // all prompts hit
  },

  fx: {
    hitPauseSuper: 0.09, hitPauseParry: 0.13, hitPauseNormal: 0.035,
    shakeSuper: 1.0, shakeParry: 0.8, shakeNormal: 0.35, shakeWeak: 0.1,
    bloomStrength: 0.35,     // glow amount (0 = none)
    flashScale: 0.35,        // screen flash strength (0 = off, 1 = full)
    particleBrightness: 0.55,
  },

  controls: {
    smartShift: true,       // middle click or the wheel's center: auto-pick the nearest resisting color (timing is still on you)
    wheelCooldownMs: 90,    // stops one wheel flick from skipping several colors
    wheelScale: 1.6,        // size of the clickable color wheel (shrinks to fit small windows)
    radialFlickPx: 30,      // right-drag this far from where you pressed to shift toward that color
    radialTapMs: 260,       // right click released faster than this (no flick) = dash
    aimAssistPx: 80,        // left clicks this close to the enemy on screen count as attacks
    cursorBeatRing: true,   // ring around the cursor that closes on every beat
  },

  audio: {
    master: 0.8,
    music: 0.55,
    sfx: 0.8,
    comboPerLayer: 4,       // combo steps needed per extra music layer
  },
};
