# Illustration prompts for the home page

Generate each image, save it as a **PNG** with the exact file name below, and put it in
`web/public/illustrations/`. The site picks it up on the next build. Until a file exists,
a plain green icon tile is shown in its place.

## Shared style (paste this before every prompt)

> Flat vector illustration, clean and friendly, in the style of a modern Indian ed-tech or
> insurance product page. Colour palette limited to deep green #1f7249, light mint greens
> (#e1efe6, #c3dfce, #94c6a9), warm neutral greys and natural skin tones. Soft, very light mint
> background (#f2f8f4) that fades to the edges, no hard border. Simple rounded shapes, gentle
> shadows, no gradients, no outlines thicker than 2px. Indian people, modern casual clothing.
> No text, no letters, no logos, no watermarks, no UI words anywhere in the image.

## Images

| File name | Size (ratio) | Where it shows |
|---|---|---|
| `hero-learner.png` | 1600 × 1200 (4:3) | Top of the home page, right of the headline |
| `path-daily.png` | 1600 × 900 (16:9) | "Learn with daily lessons" card |
| `path-live.png` | 1600 × 900 (16:9) | "Join live classes" card |
| `who-student.png` | 1000 × 1000 (1:1) | "Students" card |
| `who-jobseeker.png` | 1000 × 1000 (1:1) | "Job seekers" card |
| `who-professional.png` | 1000 × 1000 (1:1) | "Working people" card |
| `who-home.png` | 1000 × 1000 (1:1) | "Anyone starting out" card |

### hero-learner.png (4:3)
A young Indian woman in her early 20s sits at a small desk with a laptop, smiling and speaking
confidently. Two simple empty speech bubbles float above her, one green, one mint. A phone and a
cup of tea on the desk, a small potted plant. Calm, hopeful mood. Character on the right half,
open space on the left.

### path-daily.png (16:9)
An Indian young man relaxing on a sofa in the evening, holding a phone and learning. Floating
around the phone: a simple tick mark in a green circle, a small calendar with one day highlighted,
and a small flame shape for a daily streak. Relaxed, "learn at your own pace" feeling.

### path-live.png (16:9)
A laptop screen showing a video call grid of four friendly faces: one trainer (a woman in her 30s
with glasses) larger than the others and three learners of different ages. One learner is speaking
and has a soft green glow around their tile. Empty speech bubbles, no text. Warm, social, energetic.

### who-student.png (1:1)
A college student, backpack on one shoulder, holding a notebook and raising a hand confidently,
as if answering in class. Small books and a graduation cap shape in the background.

### who-jobseeker.png (1:1)
A young man in a neat shirt sitting upright across a table from an interviewer (shown from
behind), shaking hands. A simple folder on the table. Confident, positive moment.

### who-professional.png (1:1)
A woman in her 30s in smart office wear presenting to two colleagues in front of a simple chart on
a screen (chart with bars only, no numbers or words). Calm and confident.

### who-home.png (1:1)
A woman in her 40s at a kitchen table with a phone propped against a cup, practising speaking with
a light smile. An empty speech bubble near the phone. Homely, encouraging, "never too late" feeling.

## After you generate them
- Keep every file under ~300 KB (export PNG at the sizes above, or run it through tinypng.com).
- All seven should look like one set: same palette, same character style. If one looks off,
  regenerate it with the same shared style paragraph.
