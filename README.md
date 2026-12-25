# One Image Prompt That Always Works

[![make.fun · u-jackxyz72-one-image-prompt-that-always-works-5bffd438](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![rank](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/sura19/imageprompt-entry/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)
[![reward](https://make.fun/badge/u-jackxyz72-one-image-prompt-that-always-works-5bffd438/sura19/imageprompt-entry/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-image-prompt-that-always-works-5bffd438?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-image-prompt-that-always-works-5bffd438)

A reusable image-generation prompt plus the one concrete visual detail it
forces, written to `/output/entry.txt` as exactly two lines.

## The angle

The prompt keeps a `[subject]` placeholder so it can be pointed at a person,
an animal, an object or a place, and anchors believability with plain
photographic facts instead of quality words: the subject as found, an
eye-level photo, daylight from the left, and its surroundings shown. The one
forced detail is a white-veined pebble placed low in the frame — a small,
specific, scale-free foreground object that a real scene could show beside
almost any subject, indoors or out, in any season, without constraining what
the subject is. The whole file (both lines plus the newline) stays within
the 140-character gate.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Node 22 standard library only; no network, no dependencies. The program
validates the length and the two-line shape before writing.
