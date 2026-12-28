# Music Disc Plus

**14 custom classical music discs for Minecraft Bedrock** - Bach, Mozart, Handel, and Albinoni. The included tracks are sample music, and the pack can be used as a template for your own custom songs.

## About

Music Disc Plus adds 14 custom music discs that work in jukeboxes. Each disc has its own recolored icon, comparator signal, and full-length track.

Discs play in a jukebox **manually, via hopper, or in a chest playlist** (single chest directly above the jukebox, Bedrock 26.70+). Ejecting a disc stops the music. Vanilla music discs are completely unaffected.

This add-on is also meant to be a starting point: you can replace or add your own `.ogg` tracks and register them as new discs.

## Installation

1. Import `Music Disc Plus.mcaddon` into Minecraft Bedrock (double-click the file, or use *Create New World -> Import*).
2. Activate **both** packs in your world:
   - Behavior Pack: **Music Disc Plus (BP)**
   - Resource Pack: **Music Disc Plus (RP)**
3. No experiments required. (The chest-playlist feature itself needs game version 26.70+.)

## How to use

- Get a disc in Creative (Items -> Records group, search "Music Disc"), or with commands, e.g. `/give @s music_disc_plus:bach_suite_no_3`
- Right-click a jukebox with the disc to play it
- Or place a **single chest** directly above a jukebox, fill it with discs, and let the playlist loop

## Make your own

Use this pack as a template for your own custom discs. The 14 included tracks are only samples.

1. **Prepare audio:** export your track as an `.ogg` file (mono recommended). Name it clearly, e.g. `my_song.ogg`.
2. **Add files:**
   - `MusicDiscPlus_RP/sounds/music_disc_plus/my_song.ogg`
   - `MusicDiscPlus_RP/textures/items/music_disc_plus/my_song.png` (disc icon)
   - copy an existing file in `MusicDiscPlus_BP/items/` to `my_song.json`
3. **Update IDs and values:** in the new item JSON, set a unique `identifier` (e.g. `music_disc_plus:my_song`), set `minecraft:record.duration` to the track length in seconds, and choose a `comparator_signal`.
4. **Register it:**
   - `MusicDiscPlus_RP/sounds/sound_definitions.json` - add a sound entry using the same ID
   - `MusicDiscPlus_RP/textures/item_texture.json` - add the icon texture key
   - `MusicDiscPlus_RP/texts/en_US.lang` - add the disc name/tooltip
   - `MusicDiscPlus_BP/scripts/main.js` - add the disc to `DISC_CATALOG`
5. **Add to `DISC_CATALOG` in `main.js`:** the key and fields must match the item/sound ID.

```js
const DISC_CATALOG = {
  "music_disc_plus:my_song": {
    "id": "music_disc_plus:my_song",
    "sound": "music_disc_plus:my_song",
    "title": "Artist - My Song",
    "duration": 183.5
  },
  // ...existing discs
};
```

6. **Test:** import the updated `.mcaddon`, enable both packs, then try `/give @s music_disc_plus:my_song`.

If you publish a fork, use your own namespace/UUIDs and only include music you made or have permission to redistribute.

## Tracklist (sample tracks)

| Disc ID | Track | Length | Comparator |
|---|---|---|---|
| `music_disc_plus:bach_suite_no_3` | J.S. Bach — Orchestral Suite No. 3 in D Major, BWV 1068 | 3:03 | 1 |
| `music_disc_plus:mozart_k333_ii_andante` | Mozart — Sonata No. 13 in B-flat Major, K.333: II. Andante cantabile | 6:16 | 2 |
| `music_disc_plus:mozart_k467_ii_andante` | Mozart — Piano Concerto No. 21 in C Major, K.467: II. Andante | 4:21 | 3 |
| `music_disc_plus:mozart_k333_i_allegro` | Mozart — Sonata No. 13 in B-flat Major, K.333: I. Allegro | 5:33 | 4 |
| `music_disc_plus:mozart_k333_iii_allegretto` | Mozart — Sonata No. 13 in B-flat Major, K.333: III. Allegretto grazioso | 6:38 | 5 |
| `music_disc_plus:mozart_alla_turca` | Mozart — Alla Turca (Rondo alla turca, K.331) | 3:35 | 6 |
| `music_disc_plus:handel_xerxes` | Handel — Xerxes, HWV 40 | 5:36 | 7 |
| `music_disc_plus:mozart_figaro_overture` | Mozart — Overture to The Marriage of Figaro, K.492 | 4:01 | 8 |
| `music_disc_plus:mozart_symphony_40_i` | Mozart — Symphony No. 40 in G Minor, K.550: I. Molto allegro | 5:59 | 9 |
| `music_disc_plus:bach_badinerie` | J.S. Bach — Orchestral Suite No. 2 in B Minor, BWV 1067: VII. Badinerie | 1:23 | 10 |
| `music_disc_plus:albinoni_adagio_g_minor` | Albinoni - Adagio in G Minor | 8:52 | 11 |
| `music_disc_plus:mozart_eine_kleine_nachtmusik` | Mozart - Serenade in G Major, K.525: Eine kleine Nachtmusik | 4:13 | 12 |
| `music_disc_plus:bach_suite_no_2_menuett` | J.S. Bach - Orchestral Suite No. 2 in B Minor, BWV 1067: VI. Menuett | 1:36 | 13 |
| `music_disc_plus:bach_toccata_fugue_d_minor` | J.S. Bach - Toccata and Fugue in D Minor, BWV 565 | 8:38 | 14 |

## Requests

- More tracks can be added on request, as long as the music is free to use (public domain or a compatible license).

## Credits

- Compositions by J.S. Bach, G.F. Handel, W.A. Mozart, and Tomaso Albinoni (Adagio in G minor, commonly attributed) are public domain.
- Sample recordings sourced from chosic.com (free-to-use classical recordings, per their terms).
- Disc icons are recolors of the vanilla Minecraft `music_disc_bounce` texture (c) Mojang AB.
- Addon code/data: MIT - see `LICENSE.md`.

## Requirements

- Minecraft Bedrock 1.26.70+ recommended (playlist support)
- Both the Behavior Pack and Resource Pack must be active

*Music Disc Plus v1.3.1 - fan-made addon, not affiliated with Mojang.*
