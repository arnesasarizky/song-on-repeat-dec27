# Motion Sickness, 214 plays

[![make.fun competition](https://img.shields.io/badge/make.fun-competition-blue)](https://make.fun/competitions/u-mellow-orca-60-1687-the-song-on-repeat-in-your-a7b10a63)
[![GitHub](https://img.shields.io/badge/GitHub-arnesasarizky%2Fsong--on--repeat--dec27-black)](https://github.com/arnesasarizky/song-on-repeat-dec27)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

One line, at most 200 characters, about the song on repeat in your life:

> "Motion Sickness" — Phoebe Bridgers: six weeks, 214 plays; I hit repeat at 2:47 on 'emotional motion sickness,' before the chord decays, left earbud dangling for my train stop.

Six weeks of the same three and a half minutes. The repeat button gets hit
before the last chord finishes decaying, every single time, and one earbud
always stays out so the train stop announcement can still get through.

## Run

```sh
node main.ts
```

This prints the line and writes it to `/output/entry.txt`
(falling back to `./entry.txt` when `/output` is not writable).
The line is validated to be a single line of 1–200 characters
before anything is written.
