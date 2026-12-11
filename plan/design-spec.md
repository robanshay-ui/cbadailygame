# CBA Daily v2 — Product Design Spec

**Learner:** one aspiring NBA agent with ADHD (plus friends on a leaderboard). **Span:** 91 days = 13 weeks × (6 lessons + 1 Boss Battle). **Build:** vanilla JS, one lesson JSON per day (`plan/schema.md`), existing Supabase `progress` table.

**Design rule zero:** one thing on screen, one obvious button, under 40 seconds per screen. Every choice below cites the principle behind it in *[brackets]*.

---

## 1. Daily session flow

The curriculum moves forward by **lessons completed, not calendar dates.** Miss three days and you pick up at the next lesson. Nothing is "behind." *[ADHD: no shame or backlog]*

### 1a. Standard session (target 8 min, about 14 screens)

| # | Screen | Schema fields | Why |
|---|---|---|---|
| 1 | **Warm-up** (skipped if nothing is due): up to 4 review items, interleaved | earlier lessons' items | Low-stakes retrieval first gives a quick early win and spaced practice *[testing effect, Roediger & Karpicke 2006; spacing, Cepeda et al. 2006]* |
| 2 | **Hook card**: title, unit, level tag, hook | `title`, `unit`, `level`, `hook` | Relevance up front supports motivation and sets a goal for reading |
| 3 | **Guess first**: `quiz[0]` labeled "Warm guess, doesn't count." Reveal the correct answer, keep the `w` text short | `quiz[0]` | A failed guess before study improves later learning *[pretesting, Kornell, Hays & Bjork 2009]* |
| 4 | **The rule**: tldr in big type | `tldr` | Gives the frame before the details *[advance organizer; segmenting, Mayer]* |
| 5–6 | **Chunks**: one `chunks[i]` per screen; chunks 3–4 get their own screens if present | `chunks` | One idea per screen keeps working-memory load low *[segmenting principle, Mayer]* |
| 7 | **Pop check**: `quiz[1]`, placed right after chunk 2 | `quiz[1]` | Short tests between segments cut mind-wandering and raise retention *[interpolated testing, Szpunar et al. 2013]* |
| 8 | **Picture it**: analogy plus `numbers` drawn as a mini payroll ladder or bar | `analogy`, `numbers` | Pairing words with a visual gives two memory routes *[dual coding, Paivio; Mayer multimedia]* |
| 9 | **Worked example**: `example` revealed one sentence per tap, math lines highlighted | `example` | Studying a solved case before solving one yourself *[worked-example effect, Sweller]* |
| 10 | **Your turn**: the lesson's interactive | `interactive` | Practice right after the worked example *[example–problem pairs, Renkl]* |
| 11 | **Myth buster**: "True or false?" `myth[0]`, then reveal `myth[1]` with a red "MYTH" stamp | `myth` | Committing to the wrong belief and then having it refuted corrects it better than just reading the fact *[refutation text; generation effect, Slamecka & Graf 1978]* |
| 12 | **Agent's desk**: `agentAngle`, then one optional prompt: "Which client of yours would this matter for?" (one-tap answers: rookie / vet FA / max guy / two-way) | `agentAngle` | Asking why it matters ties the rule to what you already know *[elaborative interrogation, Dunlosky et al. 2013]* |
| 13 | **Lock-in**: `quiz[2]`, `quiz[3]`, `quiz[4]`, then the cloze, each on its own screen | `quiz[2..4]`, `cloze` | Recall from memory with immediate feedback *[testing effect + feedback, Butler & Roediger 2008]*. Typed recall is harder than picking an answer *[desirable difficulty, Bjork 1994]* |
| 14 | **Say it back**: explain-it-back, then check off your `keys`. Finish: the 3 `flash` cards are added to your deck and the concept card drops | `keys`, `flash` | *[self-explanation, Chi 1994]*. Flashcards first come back tomorrow, not today *[spacing]* |

`sources` sit behind a "Source" link on the Hook and Example screens. `related` powers the Library and extra credit. Only the Lock-in items and the interactive (6 scored items) set the starting review box (section 3). The pretest never counts.

**Progress:** a segmented bar of 14 pips at the top, plus "~3 min left," estimated at 35 s per remaining screen. *[ADHD: visible progress]* **Exit:** "Save & leave" on every screen restores exactly where you were. Partial progress keeps the streak once the 2-minute core is done.

### 1b. Quick 2-minute mode ("Just the rule")

Big secondary button on Home. Screens: Hook → tldr → chunk 1 → analogy → `quiz[1]` → cloze. That earns the streak plus 20 XP, and the concept enters review at box 1. The Home card then reads "Finish today's lesson — 6 min left," resuming at chunk 2 with no repeats. *[low-friction start; behavioral activation]*

### 1c. Extra credit (only after the day's session)

A menu of three tiles, each 2–4 min:
- **Lightning Round**: 10 items from your deck.
- **Extra Reps**: up to 10 more due reviews.
- **Agent Desk**: one scenario or calc interactive from an older lesson.

XP for extra credit is 50%. Nothing here is required or nagged. *[novelty and variety; no grind]*

---

## 2. Interaction catalog

**Shared rules:**
- Answer targets are at least 48 px tall and full-width on mobile.
- Feedback appears in a slide-up panel at the bottom with ✓ or ✕ icon + text (never color alone) and the `w` explanation. A single "Next" button sits in the same thumb spot every time.
- No sounds.
- Correct: the option turns green with a 2-frame `steps()` flash, plus a pixel "+5 XP" chip that floats up.
- Wrong: the chosen option gets a red pixel outline and a 2-frame shake. The correct option is outlined green.
- Copy is neutral: "Not this one —" + `w`. Never "Wrong!"
- **Retry policy for lesson items:** after a miss, the panel shows the explanation, and the item comes back once at the end of the lesson (for the 1 XP retry rate in section 5, worth 2 XP) *[mastery: corrective feedback then retest, Bloom 1984]*. Reviews and Boss items get no retry.
- **Hints:** the "Hint" button appears only after 20 s idle or on cloze. Using a hint halves XP and counts as "correct with help," treated as a miss for scheduling.

| Type | Exact UX |
|---|---|
| **mcq** | Shuffle the 4 options at render, keeping track of the original index for `a`. Tap = submit (no separate confirm). |
| **tf** | Two big buttons side by side: TRUE / FALSE. |
| **cloze** | Sentence with an inline input where `___` is. Auto-focus, Enter submits. Match: lowercase, trim, strip `$ , .` and the word "the," then compare to the `a[]` list. Also accept Levenshtein ≤ 1 for answers of 6 characters or more (typo grace). Hint reveals the first letter and the length ("S _ _ _ _ _"). |
| **flashcard** | The front shows. Tap or Space flips it (4-frame stepped flip; a crossfade under reduced motion). Then four buttons: **Again / Hard / Got it / Easy**. Self-rating is used only as described in section 3. |
| **sort** | Buckets are drop zones laid out horizontally on desktop and stacked on mobile; items sit in a tray. Desktop: pointer-events drag. **Mobile and keyboard: tap an item (it lifts with a highlight), then tap a bucket.** "Check" activates once all items are placed. Right items lock green; wrong ones bounce back to the tray with the reason. Two tries, then the answer is shown. |
| **order** | A vertical list, shuffled (never already in the correct order). Each row has a drag handle plus ↑/↓ buttons. On "Check," correct positions lock; others get a ⇅ badge. Two tries. |
| **scenario** | `setup` in a "case file" card (paper texture, tracked tag CASE FILE), then `q` and options as in mcq. |
| **calc** | Numeric keypad input with the `unit` shown as a suffix. Correct if \|input − answer\| ≤ `tolerance`. Within 3× tolerance: "Close — check your rounding," one more try. The feedback shows `w` as stacked math lines. |
| **match** | Two columns of tiles, the right column shuffled. Tap a left tile, then a right tile. A correct pair fades to a "paired" state; a wrong pair shakes and deselects. Score = first-attempt pairs. |
| **Lightning Round** | 10 mixed tf/mcq items from mastered and learning concepts. A 60 s ring timer is **off by default** (toggle in the round intro, remembered). Without the timer it is just a fast, no-explanation streak; the `w` texts for missed items are listed at the end. |
| **Explain-it-back** | A textarea with the placeholder "Tell your client in 2 sentences…" and a mic button (Web Speech API where available). Then "Check my points" reveals `keys` as checkboxes. You get 10 XP for any honest attempt over 15 characters. Checked keys raise confidence, but **do not** change scheduling. A "Skip" button is always visible. |

---

## 3. Spaced repetition: "Leitner-6"

**Unit:** the concept. Each concept has a pool of 10 items: 5 quiz, cloze, 3 flash, and the interactive.

**Boxes and intervals (days):** 1 → **1**, 2 → **3**, 3 → **7**, 4 → **14**, 5 → **30**, 6 → **60**. After a pass in box 6, the concept is "Hall of Fame" and is checked again every 120 days. *[expanding spacing, Cepeda et al. 2008; Leitner]*

**Starting box after the lesson:** 5–6 of the 6 scored items right on the first try → box 2. Otherwise → box 1. 2-minute mode → box 1.

**A review = 2 items from the concept's pool.** Pick items that weren't used in the last review, with at least one non-flashcard (objective) item. Grading:
- Both objective items right on the first try → **promote one box**.
- One miss, or a hint used → **stay in the same box**, due again in 1 day if the concept is in box ≤ 3, otherwise in half its interval.
- Both missed → **back to box 1**.
- Flashcard self-ratings map to: Again = miss, Hard = miss, Got it = correct, Easy = correct. A flashcard can never be the only basis for a promotion, because the paired item is always objective. *[objective retrieval beats self-judged learning; metacognitive illusions, Bjork, Dunlosky & Kornell 2013]*
- Answering in under 1.5 s on mcq or tf doesn't count as a pass (anti-tap-spam).

**Mastered** = promoted into box 5 (recalled correctly after a 14-day gap). This drives "concepts learned" on the leaderboard, which v1 had as "rated once."

**Daily caps (never balloons):**
- Warm-up: **4 items**.
- Review tab: **20 items per day** total, including the warm-up.
- When more is due, priority = lowest box first, then most days overdue. The rest roll forward silently.
- The UI says "6 ready" and never shows an overdue count.
- **Return-from-break rule:** when you've been gone 3+ days, anything overdue by more than twice its interval stays in its box with its due date reset to today, so it is relearned without a cascade of failures. Overdue items re-enter at most 8 per day.

**Interleaving:**
- The queue is shuffled so no two consecutive items come from the same concept and no more than two in a row share an item type.
- If any are available, at least 1 in 4 items comes from a different week than the newest one.

*[interleaving, Rohrer & Taylor 2007; Dunlosky et al. 2013 rate it moderate utility]*

**Stored per concept in the progress JSON:** `{box, due, reps, lapses, lastItems:[i,j], firstSeen, mastered:bool}`.

---

## 4. Boss Battle (day 7)

It unlocks once that week's 6 lessons are complete. Each boss is named after its unit, e.g. "THE SECOND APRON," with an original pixel-art boss sprite (an object, not a person).

**Format:** **15 questions**, about 8 min, no timer.
- **9 from this week:** each of the 6 concepts at least once, using quiz items not seen in the last 3 days, plus 2 interactives and 1 cloze.
- **6 from earlier weeks:** pulled from the lowest-box concepts. In Week 1, all 15 come from Week 1.

The order is interleaved. *[cumulative mixed review; interleaving]*

**Health bar:** the boss has 100 HP. Each correct answer deals damage = 100 ÷ 12 (8.4 HP), so **12 of 15 correct (80%) defeats the boss** *[mastery threshold, Bloom 1984]*. A miss plays a short "boss blocks" animation (a shield flash) and shows the explanation. The player has no health bar, so the battle never ends early.

**Second-chance round:** after Q15, if the boss is not yet at 0, up to 3 missed concepts come back with *different* items, each worth half damage *[corrective feedback then retest]*.

**Win:**
- 150 XP.
- Unit Trophy card (gold-frame collectible).
- Badge progress.
- A streak freeze if you won on the first attempt.

**Not yet:**
- Screen copy: "Boss at 23 HP. These 3 concepts are what's left." Each concept has a "Review now (1 min)" button.
- 50 XP for the attempt.
- The missed concepts drop to box 1.
- **Rematch** with fresh items is available immediately or any later day.
- **Next week's lessons are not locked.** The trophy just waits.
- No lost streak, no "failed" label, no retry cost.

---

## 5. Gamification (exact numbers)

### XP

| Action | XP |
|---|---|
| Lesson completed (full) | 50 |
| 2-minute mode completed | 20 |
| Lesson or boss item correct, first try | 5 |
| Correct on retry / with hint | 2 |
| Review item correct | 3 |
| Review item missed (effort) | 1 |
| Interactive solved (first or second try) | 10 |
| Explain-it-back attempted | 10 |
| Daily quest | 15 each; all 3 = +20 bonus |
| Boss defeated / attempted | 150 / 50 |
| Concept mastered (box 5) | 25 |
| Extra credit | 50% of the normal rate |

**Leaderboard XP is capped at 300 per day**, so grinding can't win the board. Personal XP is uncapped. A typical full day is about 130 XP; the whole program is about 15,000.

### Levels (agent career path)

| Level | Title | XP |
|---|---|---|
| 1 | Intern | 0 |
| 2 | Agency Assistant | 300 |
| 3 | Associate | 800 |
| 4 | Cap Analyst | 1,500 |
| 5 | Recruiting Coordinator | 2,400 |
| 6 | Junior Agent | 3,600 |
| 7 | Agent | 5,000 |
| 8 | Senior Agent | 6,800 |
| 9 | NBPA Candidate | 9,000 |
| 10 | Certified Agent | 12,000 |
| 11 | Agency Partner | 15,000 |
| 12 | Super-Agent | 18,500 |

Finishing the curriculum lands you around Certified Agent. Super-Agent takes mastery reviews and extra credit. A level-up shows a full-screen "LEVEL UP — contract signed" banner for 1.5 s and the avatar gets its new item. Tap to dismiss.

### Streaks and freezes

- **A streak day** = 2-minute mode, a full lesson, a Boss, or 6 or more review items.
- **Freezes:** you start with 2 and can hold at most 3. You earn 1 for every 7-day streak and 1 for a first-try boss win. A freeze is applied automatically when a day is missed, and Home later shows a small note: "Freeze used Tue — streak safe."
- **When the streak breaks:** Home shows "Welcome back. Best streak: 23 — still on your profile." There is no red counter, no "you lost."

### Badges (20)

1. **First Day on the Job**: complete lesson 1.
2. **Guesser**: miss 10 pretests (celebrates guessing).
3. **Myth Buster**: 25 myths answered correctly.
4. **Cap Sheet**: solve 10 calc interactives.
5. **Closer**: 15 scenarios correct.
6. **Organizer**: 10 sort/order interactives perfect on the first try.
7. **Matchmaker**: 10 match interactives with no misses.
8. **Say It Plain**: 20 explain-it-backs.
9. **Week One Down**: defeat Boss 1.
10. **Giant Killer**: defeat any boss on the first try.
11. **Comeback**: defeat a boss after a "not yet."
12. **Iron Man**: 14-day streak.
13. **Full Season**: 82 streak days (they don't have to be in a row).
14. **Back in the Gym**: return after 5+ days away and finish a session.
15. **Five Minutes Is Enough**: 10 two-minute sessions.
16. **Rookie Class**: 10 concept cards collected.
17. **Starting Five**: 5 concepts mastered.
18. **Rotation**: 25 concepts mastered.
19. **Hall of Famer**: first concept to clear box 6.
20. **Lightning Hands**: perfect timed Lightning Round.
21. **Whole Book**: all 78 lessons complete.
22. **Certified**: all 13 bosses defeated.

### Collectible concept cards

- **Earned** when the lesson is completed, as a **Rookie** version (grayscale portrait plus a "ROOKIE" ribbon). Pixel card design is in section 6.
- **Upgrades to full color** when mastered (box 5).
- **Gets a gold frame and pixel sparkles** at Hall of Fame (box 6 pass).
- **Rarity by `level`:** refresh = Common, core = Rare, advanced = Epic, expert = Legendary.
- Unit Trophies, one per boss, are a separate gold-frame series.
- **Card back:** tldr, the 3 `keys`, and a "Quiz me on this" button that launches a 2-item review. The collection doubles as a retrieval tool.

### Daily quests

Three are drawn each day from a pool. Each takes ≤ 2 extra minutes, and none are shown before the main session is done:
- "Get 3 review items right in a row"
- "Nail the cloze without a hint"
- "Flip and rate today's 3 flashcards early"
- "Do 1 Agent Desk scenario"
- "Explain today's rule in under 30 words"
- "Revisit one Rookie card"

### Weekly leaderboard (friends only)

- **Resets Monday 00:00 local time.**
- **Ranked by weekly XP**, using the daily cap.
- **Columns:** rank, username, level badge, weekly XP, concepts mastered, streak, accuracy.
- **Accuracy is shown, not ranked.** Ranking by it would push people to avoid hard items.
- **All-time tab:** ranked by concepts mastered.
- **No push alerts** about being passed, and no demotion leagues.
- **"Hide me"** toggle in Settings.
- **Supabase:** add columns `xp_week int`, `week_key text`, `mastered int`, `level int` to `progress`. Write them in `pubStats()` alongside the existing `learned/streak/correct/total`.

---

## 6. Visual direction — 8-bit arcade

**Mood:** a retro pixel-art arcade basketball game. Night arena, spotlights, hardwood, "PRESS START." All art is original pixel art drawn in CSS/SVG `<rect>` grids, so there are no sprites from other games, no logos, and no real players. **The game UI is the frame, and the lesson text stays calm and readable.**

**Palette (dark-first "Arena Night")**

| Token | Hex | Use |
|---|---|---|
| `--void` | `#0B0E20` | page background, crowd shadow |
| `--deep` | `#142834` | panels, lesson card background |
| `--crowd` | `#2A1F5C` | crowd band, modal tint |
| `--purple` | `#7C5BC8` | modals, active tab, rare frame |
| `--cream` | `#F6F7EA` | primary text, name plates |
| `--gold` | `#FEE79F` | XP, coins, highlights, legendary |
| `--wood` | `#C98A4B` / `#A86B35` | court planks (2-tone) |
| `--maroon` | `#7A2333` | card frames |
| `--salmon` | `#F2937A` | card portrait panel, accent buttons |
| `--ok` | `#5CE08A` | correct (always with ✓ glyph) |
| `--bad` | `#FF6B6B` | miss (always with ✕ glyph) |
| `--mute` | `#9AA3C7` | secondary text |

**Rarity frames:** Common `#8A94A6` (steel), Rare `#7C5BC8` (purple), Epic `#F2937A`→`#7A2333` (heat), Legendary `#FEE79F` with an animated pixel sparkle. Body text must contrast at least 7:1 against its panel: cream on `--deep` passes.

**Light variant ("Day Game")** follows the same layout with a matinee-arena palette, chosen by `prefers-color-scheme` or the toggle:
- Background `#F6F7EA`, panels `#FFFFFF`, ink `#0B0E20`.
- The crowd band becomes `#C9C2EC` (pale purple), with planks `#E7C08F` / `#D3A26B`.
- `--gold` darkens to `#B8860B` for text use. Card frames keep their colors.
- Scanlines drop to 3% opacity.

**Fonts (Google Fonts)**
- **Pixelify Sans** (600/700) for headings, labels, buttons, numbers, XP, HP, tags, and card names. Uppercase, `letter-spacing: .06em`. Never smaller than 14 px or longer than about 6 words.
- **Press Start 2P** for exactly three moments: the "PRESS START" title, the Boss name splash, and the level-up banner.
- **Atkinson Hyperlegible** for all lesson prose, explanations, options, and flashcard backs: 17–18 px, line height 1.6, max 60ch. Quiz options are prose, so they use Atkinson too. Only the letter badge (A/B/C/D) is pixel.

**Chrome and components**
- **Panels:** square corners and a 4 px "pixel border," done with stacked `box-shadow` steps (no blur). The panel sits on a 4 px offset shadow in `--void`.
- **Buttons:** chunky, with a 4 px bottom "bevel" that collapses to 0 on `:active` (a 1-frame press). The primary button is gold with navy text.
- **Tags:** pixel font in a small purple chip, e.g. `WK 4 · EXCEPTIONS · CORE`.
- **Scanlines:** modals only, as a `repeating-linear-gradient` at 6% opacity. Never behind lesson prose.
- **Image rendering:** set `image-rendering: pixelated` on all SVGs. Pixel art is drawn on an 8 px grid and scaled by whole numbers only.

**Arena backdrop (Home, Boss)**
- An SVG of rects with three bands. The top is a crowd: an indigo tile pattern of 2×3 px "heads" in 3 shades, randomly seeded, plus 2 cone-shaped spotlights (`--cream` at 8% opacity).
- The middle is the court: wood planks with a key, arc, and center circle in cream lines.
- The backdrop is static. Under reduced motion it stays static. Otherwise the crowd shimmers by stepping 2 frames every 600 ms, with `steps()` timing.
- During lessons the backdrop shrinks to a 48 px court strip at the top that carries the pip progress bar (as a ball dribbling across).

**Agent avatar (original)**
- A 32×32 pixel character in a suit, built from layered SVG rects.
- It gains one visible upgrade per level:
  - Intern: lanyard
  - Assistant: clipboard
  - Associate: tie
  - Cap Analyst: calculator
  - Recruiting Coord: whistle
  - Junior Agent: briefcase
  - Agent: blazer
  - Senior: phone headset
  - NBPA Candidate: study book
  - Certified: gold badge
  - Partner: watch
  - Super-Agent: shades plus a gold suit trim
- Users choose skin tone, hair (6 options), and suit color at signup.
- The avatar stands on Home's court and is the player-card portrait on the League board.

**Concept card (pixel trading card)**
- **Shape:** 5:7 ratio with a 6 px maroon frame (the rarity color frames the outside).
- **Portrait panel:** salmon, with an original 24×24 pixel emblem per unit (ladder, scale, handshake, clock, coin stack, contract, whistle…), tinted by the concept id hash.
- **Name plate:** cream, with the title in Pixelify Sans and "NO. 017/078."
- **Stat row:** LVL (refresh/core/adv/expert), BOX 1–6, REPS.
- **States:**
  - Rookie: grayscale portrait plus a "ROOKIE" ribbon.
  - Mastered: full color.
  - Hall of Fame: gold frame plus pixel sparkles stepping at 4 fps.
- **Viewer:** the purple scanline modal with ◀ ▶ arrows (and swipe or arrow keys) to browse. Tap the card to flip it to the back (tldr, keys, "QUIZ ME").

**Boss battle**
- Fighting-game layout: boss sprite top-right with a segmented HP bar of 12 blocks, one per hit needed; the agent avatar bottom-left; the question in a cream Atkinson panel below.
- A hit flashes the boss white for 2 frames, knocks out an HP block, and shows "+8 DMG" in gold.
- A block shows a pixel shield.
- Intro: "PRESS START" blinks at 1 Hz (static under reduced motion).
- Win: "K.O." splash plus coin shower (pixel squares, 1 s).

**Other graphics**
- **Payroll ladder:** a pixel thermometer with 5 colored rungs and a gold arrow marker.
- **Progress:** a daily "power meter" of 3 pixel segments instead of rings, with week meters on the Map.
- **XP bar:** 20 blocks under the avatar.

**Motion:** sprite-like `steps()` timing, 100–250 ms. Celebration effects only for boss K.O., level-up, and card upgrades. Under `prefers-reduced-motion`, no blinking, shimmer, or sparkle steps, and celebrations become a single static frame.

---

## 7. Screens and information architecture (mobile-first)

**Bottom tab bar (5):** Today · Review · Cards · League · More. More holds Map, Tools, and Profile. The header is an arcade scoreboard strip with pixel numerals: STREAK 12 · LV 6 · ❄ 2 freezes · XP bar.

1. **Today (Home)**
   - One giant card with the single next action: "Start Day 23 · 8 min." Below it, a secondary "Just the rule · 2 min."
   - The daily ring.
   - Up to 3 quests (collapsed until the session is done).
   - A small "6 reviews ready" link.
   - Nothing else above the fold.
2. **Lesson**
   - Full-screen, no tab bar, pip bar on top, single primary button bottom-right.
   - "Save & leave" behind an ✕.
3. **Review**
   - Shows the ready count and "~3 min," with a Start button, then runs the interleaved queue in the same lesson shell.
   - The end screen shows items done and promotions ("4 concepts moved up").
4. **Boss**
   - Intro (boss name, pixel sprite, "PRESS START", "15 questions · ~8 min · no timer"), battle, result.
5. **Cards**
   - Grid of earned cards, filterable by unit and rarity. Unearned cards show as outlined silhouettes ("No. 041 — Week 7").
   - Tapping a card flips it to the back (section 5).
6. **League**
   - Weekly / All-time tabs, the friend list, and an "Invite a friend" link.
   - Your own row is pinned.
7. **Map** (Library)
   - A 13-week vertical "season schedule." Each week is a row of 6 lesson dots plus a boss shield, with states: locked-but-browsable, done, mastered.
   - Tapping a lesson opens it in study mode. Study mode doesn't change today's lesson.
   - Search box at the top.
8. **Tools**
   - The payroll ladder from v1: slider, can/can't lists, tax estimate, re-skinned with the thermometer.
   - Lessons whose `numbers` hit cap lines have a "Try it in the ladder" deep link.
9. **Profile and Settings**
   - Level, total XP, best streak, badges grid, theme, Lightning timer default, "Hide me from League," sound-free reminder time (in-app banner only), and export/reset progress.

---

## 8. Do not build

- **Pixel fonts for lesson prose or options, scanlines or crowd animation behind text.** Arcade chrome only.
- **Long scrolling lesson pages or "read all, then quiz."** Rereading is low utility (Dunlosky et al. 2013) and walls of text lose an ADHD reader.
- **Forced timers** on anything except an opt-in Lightning Round.
- **Hearts or lives that end a session**, lesson gating behind a failed boss, or streak loss with no freeze.
- **Visible review debt** ("47 overdue") or uncapped review queues.
- **Push notifications, "your friend passed you" alerts, guilt copy, or a crying mascot.**
- **Ranking the leaderboard by accuracy or raw uncapped XP.**
- **Self-rating as the only scheduling signal**, or "Easy" letting a card skip boxes on its own.
- **Highlighting tools, giant glossaries on the lesson path, or multi-concept lessons.**
- **Sound effects, autoplay video, background music, and coin showers on routine answers.** Reward inflation dulls the reward signal.
- **Loot boxes, random XP multipliers, or anything purchasable.**
