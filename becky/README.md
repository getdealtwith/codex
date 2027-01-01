# Lord Have Mercy Becky: Porch Wrecker

A three.js demolition driving game. Becky drives, the chicken rides shotgun and Peggy rides in a recliner in the bed. Open `index.html` in a browser with an internet connection (three.js loads from a CDN). Keep the `voices/` folder next to it.

Common tweaks, all in `index.html`:

- Becky's and Peggy's lines: `LINES` (B is Becky, P is Peggy)
- Jobs and bonuses: `JOBS`
- End-screen ranks: `RANKS`
- House names and colours: `HOUSES`
- How they look: the sections marked `Becky` and `Peggy`

## Using your own voices

The recordings in `voices/` are computer-generated with the open Kokoro-82M voice model (Apache 2.0). To use real recordings, save each line as an MP3 under the same file name and replace the file. Names are `speaker-event-number.mp3`: `peggy-floor-1.mp3` is Peggy's line in the first exchange under `floor` in `LINES`. Mouth movement and timing follow whatever recording is there.

![Falling through the living room floor](screenshot.png)
