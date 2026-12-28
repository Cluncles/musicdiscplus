/*

 * Music Disc Plus - scripts/main.js

 * Copyright (c) 2026 the Music Disc Plus contributors.

 * Original code written for this addon; not copied from or based on

 * any other addon's script code. Licensed under the MIT License

 * (see LICENSE.md in the pack root).

 */

import { BlockComponentTypes, BlockVolume, system, world } from "@minecraft/server";



// Music Disc Plus - jukebox playback (original implementation).

// Detects our discs inside jukeboxes in three ways:

//   1. a player inserts a disc by hand,

//   2. a disc is fed in by a hopper,

//   3. a chest playlist above the jukebox swaps discs automatically.

// Cases 2 and 3 fire no player event, so nearby jukeboxes are also

// scanned periodically (see scanSurroundings below).



const DISC_CATALOG = {
  "music_disc_plus:albinoni_adagio_g_minor": {
    "id": "music_disc_plus:albinoni_adagio_g_minor",
    "sound": "music_disc_plus:albinoni_adagio_g_minor",
    "title": "§7Albinoni - Adagio in G Minor",
    "duration": 531.513
  },
  "music_disc_plus:bach_badinerie": {
    "id": "music_disc_plus:bach_badinerie",
    "sound": "music_disc_plus:bach_badinerie",
    "title": "§7J.S. Bach — Orchestral Suite No. 2 in B Minor, BWV 1067: VII. Badinerie",
    "duration": 83.25
  },
  "music_disc_plus:bach_suite_no_2_menuett": {
    "id": "music_disc_plus:bach_suite_no_2_menuett",
    "sound": "music_disc_plus:bach_suite_no_2_menuett",
    "title": "§7J.S. Bach - Orchestral Suite No. 2 in B Minor, BWV 1067: VI. Menuett",
    "duration": 95.901
  },
  "music_disc_plus:bach_suite_no_3": {
    "id": "music_disc_plus:bach_suite_no_3",
    "sound": "music_disc_plus:bach_suite_no_3",
    "title": "§7J.S. Bach — Orchestral Suite No. 3 in D Major, BWV 1068",
    "duration": 183.3
  },
  "music_disc_plus:bach_toccata_fugue_d_minor": {
    "id": "music_disc_plus:bach_toccata_fugue_d_minor",
    "sound": "music_disc_plus:bach_toccata_fugue_d_minor",
    "title": "§7J.S. Bach - Toccata and Fugue in D Minor, BWV 565",
    "duration": 518.139
  },
  "music_disc_plus:handel_xerxes": {
    "id": "music_disc_plus:handel_xerxes",
    "sound": "music_disc_plus:handel_xerxes",
    "title": "§7Handel — Xerxes, HWV 40",
    "duration": 336.2
  },
  "music_disc_plus:mozart_alla_turca": {
    "id": "music_disc_plus:mozart_alla_turca",
    "sound": "music_disc_plus:mozart_alla_turca",
    "title": "§7Mozart — Alla Turca (Rondo alla turca, K.331)",
    "duration": 214.67
  },
  "music_disc_plus:mozart_eine_kleine_nachtmusik": {
    "id": "music_disc_plus:mozart_eine_kleine_nachtmusik",
    "sound": "music_disc_plus:mozart_eine_kleine_nachtmusik",
    "title": "§7Mozart - Serenade in G Major, K.525: Eine kleine Nachtmusik",
    "duration": 252.587
  },
  "music_disc_plus:mozart_figaro_overture": {
    "id": "music_disc_plus:mozart_figaro_overture",
    "sound": "music_disc_plus:mozart_figaro_overture",
    "title": "§7Mozart — Overture to The Marriage of Figaro, K.492",
    "duration": 241.0
  },
  "music_disc_plus:mozart_k333_i_allegro": {
    "id": "music_disc_plus:mozart_k333_i_allegro",
    "sound": "music_disc_plus:mozart_k333_i_allegro",
    "title": "§7Mozart — Sonata No. 13 in B-flat Major, K.333: I. Allegro",
    "duration": 332.99
  },
  "music_disc_plus:mozart_k333_ii_andante": {
    "id": "music_disc_plus:mozart_k333_ii_andante",
    "sound": "music_disc_plus:mozart_k333_ii_andante",
    "title": "§7Mozart — Sonata No. 13 in B-flat Major, K.333: II. Andante cantabile",
    "duration": 375.79
  },
  "music_disc_plus:mozart_k333_iii_allegretto": {
    "id": "music_disc_plus:mozart_k333_iii_allegretto",
    "sound": "music_disc_plus:mozart_k333_iii_allegretto",
    "title": "§7Mozart — Sonata No. 13 in B-flat Major, K.333: III. Allegretto grazioso",
    "duration": 397.55
  },
  "music_disc_plus:mozart_k467_ii_andante": {
    "id": "music_disc_plus:mozart_k467_ii_andante",
    "sound": "music_disc_plus:mozart_k467_ii_andante",
    "title": "§7Mozart — Piano Concerto No. 21 in C Major, K.467: II. Andante",
    "duration": 260.64
  },
  "music_disc_plus:mozart_symphony_40_i": {
    "id": "music_disc_plus:mozart_symphony_40_i",
    "sound": "music_disc_plus:mozart_symphony_40_i",
    "title": "§7Mozart — Symphony No. 40 in G Minor, K.550: I. Molto allegro",
    "duration": 358.82
  }
};



const AUDIBLE_RANGE = 64;

const SCAN_XZ = 24;

const SCAN_Y = 8;



const activeSessions = new Map();

const lastSeenDiscByJukebox = new Map(); // jukebox key -> disc id last observed (null = empty)



const sessionKeyFor = (dimensionId, pos) => [dimensionId, pos.x, pos.y, pos.z].join("|");

const blockCenter = (pos) => ({ x: pos.x + 0.5, y: pos.y + 0.5, z: pos.z + 0.5 });

const recordPlayerOf = (block) => block.getComponent(BlockComponentTypes.RecordPlayer);



function catalogEntryInside(block) {

  const record = recordPlayerOf(block)?.getRecord();

  return record ? DISC_CATALOG[record.typeId] : undefined;

}



class JukeboxPlayback {

  constructor(block, entry) {

    this.dimension = block.dimension;

    this.position = { ...block.location };

    this.entry = entry;

    this.startedAtMs = Date.now();

    this.voiceHandles = [];

  }



  get key() {

    return sessionKeyFor(this.dimension.id, this.position);

  }



  playForNearbyListeners() {

    const at = blockCenter(this.position);

    let voicesStarted = 0;

    for (const listener of this.dimension.getPlayers({ location: at, maxDistance: AUDIBLE_RANGE })) {

      try {

        const voice = listener.playSound(this.entry.sound, { location: at, volume: 1 });

        if (voice) { this.voiceHandles.push(voice); voicesStarted++; }

      } catch {}

      try {

        listener.onScreenDisplay.setActionBar({

          rawtext: [{ text: "\u00a7eNow playing: \u00a77" + this.entry.title }],

        });

      } catch {}

    }

    if (voicesStarted === 0) {

      try {

        const voice = this.dimension.playSound(this.entry.sound, at, { volume: 1 });

        if (voice) this.voiceHandles.push(voice);

      } catch {}

    }

  }



  isStillPlaying() {

    const elapsedSec = (Date.now() - this.startedAtMs) / 1000;

    if (elapsedSec >= this.entry.duration) return false;

    let block;

    try { block = this.dimension.getBlock(this.position); } catch { return false; }

    if (!block || block.typeId !== "minecraft:jukebox") return false;

    const playerComp = recordPlayerOf(block);

    const record = playerComp?.getRecord();

    if (!record || record.typeId !== this.entry.id) return false;

    // small grace period right after insertion, before the jukebox reports playing

    if (elapsedSec >= 1 && !playerComp.isPlaying()) return false;

    return true;

  }



  halt() {

    for (const voice of this.voiceHandles) {

      try { voice.stop?.(); } catch {}

    }

    this.voiceHandles.length = 0;

    // playSound may return no handle to stop (version-dependent), so also

    // tell nearby clients to stop this sound by name.

    try {

      const at = blockCenter(this.position);

      for (const listener of this.dimension.getPlayers({ location: at, maxDistance: AUDIBLE_RANGE })) {

        try { listener.runCommand(`stopsound @s ${this.entry.sound}`); } catch {}

      }

    } catch {}

  }

}



function currentDiscId(block) {

  const record = recordPlayerOf(block)?.getRecord();

  if (!record) return null;

  return DISC_CATALOG[record.typeId] ? record.typeId : null;

}



function beginPlaybackAt(block, discId = null) {

  const entry = discId ? DISC_CATALOG[discId] : catalogEntryInside(block);

  if (!entry) return;

  const key = sessionKeyFor(block.dimension.id, block.location);

  const playback = new JukeboxPlayback(block, entry);

  activeSessions.get(key)?.halt();

  activeSessions.set(key, playback);

  lastSeenDiscByJukebox.set(key, entry.id);

  playback.playForNearbyListeners();

}



// Case 1: manual insertion by a player

world.afterEvents.playerInteractWithBlock.subscribe((event) => {

  if (event.block?.typeId !== "minecraft:jukebox") return;

  const discId = currentDiscId(event.block);

  if (discId) {

    beginPlaybackAt(event.block, discId);

  } else {

    // Disc ejected / no supported disc: remember it's empty so a later

    // insert is treated as a new transition.

    lastSeenDiscByJukebox.set(sessionKeyFor(event.block.dimension.id, event.block.location), null);

  }

});



// Cases 2 + 3: look for our discs in jukeboxes near players (covers

// hopper-fed discs and chest-playlist auto-swaps, and jukeboxes that

// were placed before this script loaded).

function scanSurroundings() {

  const seenThisScan = new Set();

  for (const player of world.getAllPlayers()) {

    const p = player.location;

    const volume = new BlockVolume(

      { x: Math.floor(p.x) - SCAN_XZ, y: Math.floor(p.y) - SCAN_Y, z: Math.floor(p.z) - SCAN_XZ },

      { x: Math.floor(p.x) + SCAN_XZ, y: Math.floor(p.y) + SCAN_Y, z: Math.floor(p.z) + SCAN_XZ },

    );

    let jukeboxLocations;

    try {

      const found = player.dimension.getBlocks(volume, { includeTypes: ["minecraft:jukebox"] });

      jukeboxLocations = found.getBlockLocationIterator();

    } catch {

      continue;

    }

    for (const loc of jukeboxLocations) {

      let block;

      try { block = player.dimension.getBlock(loc); } catch { continue; }

      if (!block?.isValid) continue;

      const key = sessionKeyFor(block.dimension.id, block.location);

      if (seenThisScan.has(key)) continue;

      seenThisScan.add(key);



      const discId = currentDiscId(block);

      const lastSeen = lastSeenDiscByJukebox.has(key) ? lastSeenDiscByJukebox.get(key) : undefined;



      // No supported disc present: clear state so a future insert is new.

      if (!discId) {

        lastSeenDiscByJukebox.set(key, null);

        continue;

      }



      // Same disc still inserted (includes "track finished naturally, no

      // playlist swap"). Do NOT restart - this prevents the end-of-track loop.

      if (discId === lastSeen) continue;



      // Transition: new disc inserted/swapped in, or first time we see this

      // jukebox with a disc. Record it so we don't restart after it ends.

      lastSeenDiscByJukebox.set(key, discId);

      if (activeSessions.has(key)) continue;



      const comp = recordPlayerOf(block);

      if (!comp) continue;

      if (!comp.isPlaying()) {

        try { comp.playRecord(); } catch {}

      }

      beginPlaybackAt(block, discId);

    }

  }

}

system.runInterval(scanSurroundings, 20);



// End sessions whose disc was ejected/swapped or whose track finished

system.runInterval(() => {

  for (const [key, playback] of [...activeSessions]) {

    if (!playback.isStillPlaying()) {

      playback.halt();

      activeSessions.delete(key);

    }

  }

}, 5);

