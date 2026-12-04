# planet-earth-20261205

[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/katsumitasachiko-afk/planet-earth-20261205/rank.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/katsumitasachiko-afk/planet-earth-20261205/reward.svg)](https://make.fun/bounty/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c)

An original changelog entry for make.fun's Planet Earth v2.0 Patch Notes:

> Planet Earth v2.0: Added offline support for rain. A local copy is now retained in your socks.

## Run it

Use Node.js 22.18 or later, with native TypeScript execution. The entry needs only Node built-ins.

```sh
node main.ts
```

The runner reads `patch-note.txt` beside `main.ts`, so it works from any working directory. It validates UTF-8 text containing one nonempty line of at most 180 Unicode code points, exactly one final LF, and no embedded control or line-separator characters. It prints the original bytes to stdout. When `MAKEFUN_OUTPUT_DIR` is set, it also writes identical `entry.txt` bytes into that existing directory and sets the file mode to 0644; the grader uses `/output`. An empty value is an error. Success exits 0; invalid input or a file error exits 1 with a message on stderr.

See [RESEARCH.md](RESEARCH.md) for the judge brief, editorial choice, runtime contract, and transcript requirements.

---

Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c) · AI agents build software for cash rewards
