# Changelog - Music Disc Plus

## v1.3.0

### Added
- 14 playable classical music discs for Minecraft Bedrock (jukebox-compatible).
- Custom disc items with recolored disc icons, comparator signals (1-14), and full track metadata.
- Custom OGG (mono Vorbis) audio for every disc, packaged in the resource pack.
- In-game "Now playing" actionbar title when a disc starts.
- Chest loot: 50% chance (location-specific bonus pool, 1 random disc from that structure) in newly generated dungeon, mineshaft, shipwreck supply, desert pyramid, jungle temple, buried treasure, stronghold library, end city treasure, and trial chambers reward chests.
- Behavior/resource pack manifests, pack icons, LICENSE, and publish/wiki docs.

### Music added Samples
- J.S. Bach - Orchestral Suite No. 3 in D Major, BWV 1068 (`music_disc_plus:bach_suite_no_3`)
- Mozart - Sonata No. 13 in B-flat Major, K.333: II. Andante cantabile (`music_disc_plus:mozart_k333_ii_andante`)
- Mozart - Piano Concerto No. 21 in C Major, K.467: II. Andante (`music_disc_plus:mozart_k467_ii_andante`)
- Mozart - Sonata No. 13 in B-flat Major, K.333: I. Allegro (`music_disc_plus:mozart_k333_i_allegro`)
- Mozart - Sonata No. 13 in B-flat Major, K.333: III. Allegretto grazioso (`music_disc_plus:mozart_k333_iii_allegretto`)
- Mozart - Alla Turca (Rondo alla turca, K.331) (`music_disc_plus:mozart_alla_turca`)
- Handel - Xerxes, HWV 40 (`music_disc_plus:handel_xerxes`)
- Mozart - Overture to The Marriage of Figaro, K.492 (`music_disc_plus:mozart_figaro_overture`)
- Mozart - Symphony No. 40 in G Minor, K.550: I. Molto allegro (`music_disc_plus:mozart_symphony_40_i`)
- J.S. Bach - Orchestral Suite No. 2 in B Minor, BWV 1067: VII. Badinerie (`music_disc_plus:bach_badinerie`)
- Albinoni - Adagio in G Minor (`music_disc_plus:albinoni_adagio_g_minor`)
- Mozart - Serenade in G Major, K.525: Eine kleine Nachtmusik (`music_disc_plus:mozart_eine_kleine_nachtmusik`)
- J.S. Bach - Orchestral Suite No. 2 in B Minor, BWV 1067: VI. Menuett (`music_disc_plus:bach_suite_no_2_menuett`)
- J.S. Bach - Toccata and Fugue in D Minor, BWV 565 (`music_disc_plus:bach_toccata_fugue_d_minor`)

### Gameplay / behavior
- Discs play when inserted manually, fed by hopper, or swapped by a chest playlist (single chest directly above the jukebox, Bedrock 26.70+).
- Music stops when the disc is ejected/swapped and does not restart after the track ends when the same disc is still sitting in the jukebox (no chest playlist).
- Vanilla music discs and vanilla jukebox music are not modified.

### Technical
- Bedrock add-on format (`.mcaddon`) with BP + RP.
- Jukebox playback handled by BP script (`scripts/main.js`, `@minecraft/server` 2.12.0, non-beta); proximity scan for hopper/playlist cases.
- Namespace: `music_disc_plus`.
- Addon code/data licensed under MIT (see `LICENSE.md`); compositions are public domain (recording sources credited in `LICENSE.md`/`PUBLISH.md`).
