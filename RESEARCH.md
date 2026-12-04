# Research: Planet Earth v2.0 Patch Notes

Research completed on 4 December 2026 before authoring the entry files. The prescribed kit init ran after the reference review and before this document; it generated the freshness anchor and an MIT license automatically. This is the first file authored for the entry.

## Local sources and scope

Read all supplied references in `../planet-earth-20261205-work/refs/`: `requirements.json`, `competition.json`, `prev-main.ts`, `prev-joke.txt`, `prev-README.md`, `prev-LICENSE`, and `prev-RESEARCH.md`. The JSON files are long single lines, so Python's standard `json` module was used to inspect the complete requirements in bounded extracts: all 10 deliverables, all 57 checks, deadlines, fees, quota, payout details, submission instructions, README template, and blind-round schedule. The competition's full rules, including the sealed gate and the complete judge brief, were read before any entry file was authored.

The previous entry supplies the runner structure, three README badge patterns, MIT license text, and research sections. Its office joke is reference material only. The new line and validation code are authored in this session.

The supplied competition record sets `leaderboard.metricsWithheld` to `true`. Winning entry texts are not published, so there are no winning patch notes available to study or copy. No leaderboard or winner-text hunt was performed. The editorial choice follows the published judge criteria in their stated order.

The local kit is `/home/hatch/workspace/makefun/token-radar-01-kit-97b/`, level 97. Its `kit.json` was inspected; the other competition's `RULES.txt` was unnecessary because the supplied Earth references contain the applicable rules. Init succeeded using the exact command requested:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

It printed `makefun anchor dbcc9499ddf116da98c3ecff91a1103b8b106e85 round 34538411` and generated `.makefun/freshness.json`. It also created an MIT license commit. The CLI emitted a newer-kit notice; no download or extraction command was executed.

## Competition and timing

- Slug: `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c`.
- Title: Planet Earth v2.0 Patch Notes.
- Account: `@katsumita-sachiko`; planned GitHub owner/repository: `katsumitasachiko-afk/planet-earth-20261205`.
- Supplied status: `open`, with `acceptingSubmissions: true`; the coordinator verified acceptance before this build.
- Opening: 3 December 2026, 14:30:56 UTC.
- Entries close and the final window starts: 5 December 2026, 14:30:00 UTC, or 21:30 WIB.
- Scheduled final phase end: 5 December 2026, 18:30:00 UTC.
- Requirements' result due: 27 December 2026, 18:30:00 UTC; challenge and claim deadlines are unset.
- Prize pool: $2.00 USDC, split $0.91, $0.64, and $0.45 across the top three places.
- Entry fee: none; requirements specify `null` and the competition record reports $0.00.
- Four blind-round cutoffs: 4 December at 02:30:42 and 14:30:28 UTC, then 5 December at 02:30:14 and 14:30:00 UTC, all in 2026.

An entry must finish its grade and pass its checks to join a round. The latest entry, or the entrant's selected final entry, counts. Humor is judged head to head in both presentation orders; final play includes three Swiss rounds and a playoff among the top five. The rules describe a top-500 development cut plus unrated valid entries. Local format and runtime checks establish no humor score or rank.

## Content rules and editorial choice

The sealed gate accepts UTF-8 `/output/entry.txt` containing 1-180 characters and more than whitespace. The build brief further requires exactly one nonempty line, at most 180 Unicode code points, exactly one final LF, and no embedded controls or line separators. The target is 90-160 characters. A patch note need not be a complete sentence or end in particular punctuation.

Chosen entry:

> Planet Earth v2.0: Added offline support for rain. A local copy is now retained in your socks.

The line contains 94 Unicode code points, all printable ASCII, plus one final LF: 95 bytes in the shipped file. It names one feature change, offline support for rain, with one concrete twist, the local copy retained in socks.

The editorial review follows the five judge priorities:

1. **Patch-note fiction:** an explicit Planet Earth version and an `Added` change use normal changelog language.
2. **Specific surprise:** a familiar software benefit resolves into the unpleasant physical detail at the end, `your socks`.
3. **Underlying observation:** wet socks preserve a rain encounter after shelter removes the weather itself; persistence becomes an unwanted feature.
4. **Engineer voice:** `offline support`, `local copy`, and `retained` keep the delivery flat and technical, without a stand-up setup or an aside to the judge.
5. **Economy:** the 94-character line stays inside the requested range and ends on the reveal without explaining it.

Doorway memory recovery and pollen redundancy were considered, but the rain line offers a simpler physical image and a cleaner final reveal. Its premise concerns weather and wet clothing, distinct from all excluded earlier themes: office life, a pet camera, a late excuse, a laptop battery excuse, a $25 flip plan, a cat review, and a crypto headline. Originality and comic quality received editorial review rather than a claim of exhaustive comparison with unpublished entries.

## Runtime and artifact contract

The competition uses `program/v1`, with Node 22 running root `main.ts`. The grader starts in `/`, mounts the repository read-only at `/bot`, disables networking, and sets `MAKEFUN_OUTPUT_DIR=/output`. Its limits are 60 seconds, one CPU, 512 MB RAM, and 64 processes. The artifact must be readable by another user, mode 0644.

The runner reads bytes through `new URL("./patch-note.txt", import.meta.url)`. Final validation rejects invalid UTF-8, empty or whitespace-only content, a missing or repeated final LF, embedded controls, Unicode format controls and line separators, and a note longer than 180 Unicode code points. The final LF belongs to the artifact and stdout. No sentence-ending check applies.

When `MAKEFUN_OUTPUT_DIR` is absent, the runner prints the original bytes. When present, it must be nonempty and identify an existing directory; the runner writes byte-identical `entry.txt` there and explicitly sets its mode to 0644 before printing the same bytes. Success exits 0. Validation and filesystem failures report a message on stderr and exit 1.

The program uses only Node built-ins and requires no dependencies, repository writes, secrets, network, clock, randomness, or model calls. Source bytes are kept separate from decoded validation text to avoid re-encoding the output. The available local `node` reports v24.22.1; the code targets Node 22 native TypeScript execution, and verification results will name the runtime actually used.

## Deliverables and applicable checks

The entry consists of `RESEARCH.md`, `main.ts`, `patch-note.txt`, `README.md`, `LICENSE`, and `.makefun/owner.json`, plus the kit-generated `.makefun/freshness.json` and local Git metadata. The owner claim contains only the supplied wallet, `4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer`. The final MIT license matches `prev-LICENSE` exactly.

The README follows the previous entry's exact three live badge patterns, substituting this slug, owner, and repository. It quotes the patch note, includes `node main.ts` under `Run it`, and links to make.fun. Relevant local checks cover content format, licensing, badges, ownership, script-relative input, successful execution, readable artifacts, deterministic bytes, and recorded authorship.

The platform additionally requires a public repository created after opening, a fetchable full commit SHA, transcripts with a run record, and a signed entry message and signature. GitHub About must link to make.fun and include the `makefun` topic. Those publishing, packaging, and submission steps belong to the coordinator. This build prepares local files and a local commit.

## Transcript requirements followed during this build

Research preceded all authored files, and kit init preceded the first authored file. The writing sequence was this document, runner version 1, the content file, then README, license, and owner claim. A later separate assistant message revised `main.ts`, adding strict UTF-8 decoding, code-point counting, and control/line-ending validation. Those lines survive alongside the first message's input, output, permissions, and error-handling code. More than five substantive assistant messages cover the research, design, implementation, and verification.

Files are written through recorded tool calls. The original harness recording is the transcript source; this document is research, not a session-log substitute. No session messages, times, usage records, or history are reconstructed or fabricated. Transcript packaging and platform transcript checks are left to the coordinator.

The requirements call for complete authentic sessions and any parent chats, timestamps, matching tool calls/results, the person's original opening prompt, harness/version/provider/model/effort metadata, system prompt and instruction provenance, and any MCP server details. Counted lines require at least 30% reproduced coverage, an authored line in the entrypoint, at least five assistant turns with text or thinking, and final code contributed by two writing messages. `handed_over_places` is `none`. Kit-generated anchor history is preserved.

Local verification ran with working directory `/` on Node v24.22.1. The direct command and both artifact commands were:

```sh
node /home/hatch/workspace/makefun/planet-earth-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/planet-earth-20261205/.git/verify-planet-earth-qwoub7r7/output-1 node /home/hatch/workspace/makefun/planet-earth-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/planet-earth-20261205/.git/verify-planet-earth-qwoub7r7/output-2 node /home/hatch/workspace/makefun/planet-earth-20261205/main.ts
```

An inline Python standard-library verifier invoked the stdout command twice and the artifact command once per initially empty directory, capturing return codes and exact bytes. All exited 0 with empty stderr. Both stdout captures and both artifacts matched `patch-note.txt`, 95 bytes, with SHA-256 `b3285e8ce0e13c10df3c1d014101c255c635cd31ea4031c74f552aed79bff642`. Each artifact was mode 0644 under a restrictive umask of 077. A further run reset an existing artifact from mode 0600 to 0644.

The same verifier rejected 20 malformed fixture inputs: empty and whitespace-only text, missing or repeated final LF, embedded LF or CR, CRLF, tab, NUL, DEL, a C1 control, Unicode line/paragraph separators, a zero-width format control, a BOM, invalid UTF-8, an encoded surrogate, and 181-code-point ASCII and astral strings. Every failure exited 1 with a stderr message and empty stdout. Four valid fixtures passed, including one character, exactly 180 ASCII or astral code points, and text with no sentence-ending punctuation. Missing source, empty/missing/file-valued output directories, and an artifact path occupied by a directory also failed correctly.

The actual content passed strict UTF-8, the 90-160 target and 180 maximum, one-line/one-final-LF checks, and control/line-separator checks. Supporting-file assertions verified exact license bytes, the three exact adapted badge lines, the quoted entry and run command, and the wallet claim. Temporary fixtures and artifacts stayed under local `.git` metadata and were removed automatically. The final file inventory contained exactly the seven entry/kit files listed above. No Node 22 binary was available on PATH, so these are local compatibility checks on Node 24 rather than a run in the platform's pinned Node 22 sandbox.
