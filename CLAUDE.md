# Reels

The `/reel` skill makes vertical videos. Everything it uses lives in `reel-studio/`: work from that folder, and read
every path in the skill (`style.md`, `reels/`, `brand/`) as relative to it.

- `reel-studio/style.md`: the look and the voice. Read it first, every time.
- `reel-studio/reels/<short-name>/`: one folder per finished reel.
- `reel-studio/brand/`: the person's logo or pictures, if any.

## Tools in `reel-studio`

- In a fresh machine or session, run `npm install` and then `npm run setup-voice` once. It installs whisper.cpp and
  downloads the voice and timing models (about 480 MB in total).
- In a cloud session, prefix Node commands that download with `NODE_USE_ENV_PROXY=1`, and use the `reel-studio`
  cloud environment, which allows the hosts these tools need.
- Speak a script (one sentence per line): `node scripts/speak.mjs <script.txt> <voice> <out.wav>`. It also writes
  `<out>.sentences.json`.
- Time every word: `node scripts/word-times.mjs <out.wav> <out.words.json>`. It uses Remotion's Whisper tooling and
  keeps the script's own words.
- Render: `npx remotion render <composition-id> <output.mp4>`.
- Follow Remotion's agent skills (`reel-studio/.claude/skills`) whenever writing Remotion code.
