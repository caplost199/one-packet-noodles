[![make.fun bounty](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![rank](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/caplost199/one-packet-noodles/rank.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)
[![reward](https://make.fun/badge/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/caplost199/one-packet-noodles/reward.svg)](https://make.fun/bounty/u-bryanphan-one-packet-one-genius-upgrade-2ed9c040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-one-packet-one-genius-upgrade-2ed9c040)

# One Packet, One Genius Upgrade

One English sentence (max 180 characters): the single best upgrade that turns
a packet of instant noodles into a restaurant-class bowl.

## The line

> Temper one raw egg yolk into the steaming broth off the heat, whisking until it melts into liquid silk that clings to every noodle like a glossy, golden restaurant sauce.

## Why this upgrade

Most instant-noodle "upgrades" pile on ingredients — an egg *and* vegetables
*and* cheese — and still taste like instant noodles with stuff in them. This
entry commits to exactly **one** upgrade and a chef's technique instead:

- **One ingredient, one move.** A single raw egg yolk, nothing else.
- **The technique is the twist.** Tempering the yolk into the broth *off the
  heat* means it never scrambles into sad little curds; instead it emulsifies,
  the same principle behind carbonara and tonkotsu-style richness.
- **It transforms the whole bowl, not just the topping.** The thin, watery
  seasoning soup becomes a glossy, golden sauce that *clings* to every noodle —
  every bite tastes richer, not just the bites with egg in them.
- **Sensory and specific.** "Liquid silk", "clings to every noodle", "glossy,
  golden" — you can see and feel the result before you taste it.

Deliciousness first, practicality second (one yolk, ten seconds of whisking,
no extra pan), vivid detail throughout.

## Run it

Requires Node.js 22+ (native TypeScript type-stripping, zero dependencies):

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-noodles node main.ts
```

This prints the line and writes it byte-exact (no trailing newline) to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt` when the
variable is unset. A built-in self-check enforces the bounty rules before
writing: 1–180 characters, a single line, no leading/trailing whitespace, and
exactly one sentence.
