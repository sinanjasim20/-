# Nova Center: plan

Voice: Kokoro `af_heart`. Length: 15.2 s (456 frames). Word times: `words.json`.

| # | Words | Start | End | On screen |
|---|-------|-------|-----|-----------|
| 1 | You know the words, yet you still hesitate to speak. | 0.00 | 3.00 | Hook text on the first frame while a speech bubble draws itself. Six word chips pop into it on "know the words". On "hesitate" the chips shake and dim, the bubble shrinks, and three orange "typing" dots start pulsing under it. |
| 2 | Today's job market demands real English, not just textbook rules. | 3.00 | 7.38 | A job listing card. Its lines draw in on "job", "market", "demands". A "Real English" row lands on "real" and gets ticked in orange on "English". A textbook lands on "not just", is struck through on "textbook" and drops on "rules". |
| 3 | At Nova Center, you practice speaking live, in online courses and one-on-one sessions. | 7.38 | 12.85 | A video-call window. One learner tile with a moving voice wave on "practice speaking". An orange LIVE badge lands on "live". The window splits into a four-person class on "online courses", then closes in on two outlined tiles on "one-on-one". |
| 4 | Unlock your English with Nova Center. | 12.85 | 15.20 | The speech bubble returns, locked. The lock opens and falls on "Unlock". "English" turns orange and the words burst out of the bubble. "Nova Center" lands on its name and an orange line draws under it. |

## Checked against "Make it look good"

- Each scene is a drawing: a bubble, a job card, a call window, a lock.
- One focus per scene; the bubble from scene 1 comes back, changed, in scene 4.
- Accent only on: "hesitate" and the dots, the tick and strike, LIVE and the voice wave, "English" and the underline.
- Everything sits inside x 80 to 940 and y 220 to 1500.

## Sound

Small effects made in code (`scripts/make-sfx.mjs`), at 22 to 35% volume under the voice: a thud on "hesitate", a
tick on the checkbox, a swish on the strike, a pop on LIVE, a tick on the lock, a rise on "English", a thud on the
wordmark.
