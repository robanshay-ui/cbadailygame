# CBA Daily v2 — content schema (one JSON file per lesson: content/day-XX.json)

Rhythm: 13 weeks. Days 1-6 of each week = new lesson. Day 7 = "Boss Battle" (mixed review of that week + older material; no new content file needed, but the curriculum lists it).
~78 lesson days total. Each lesson is ONE focused concept, completable in 6-10 minutes (ADHD-friendly).

Every factual claim must be supported by a cbaguide.com page (the north star). Dollar figures use 2026-27 league-year amounts where cbaguide gives them (cbaguide.com/resources/amounts/), otherwise label the season.

```json
{
  "id": "kebab-case-id",
  "day": 1,                       // 1-91
  "week": 1,                      // 1-13
  "unit": "Unit name",
  "title": "Short title (max 6 words)",
  "level": "refresh" | "core" | "advanced" | "expert",
  "sources": ["https://cbaguide.com/..."],          // every page used
  "hook": "One sentence: why an agent cares (max 25 words)",
  "tldr": "The rule in max 20 words",
  "chunks": [ {"h": "Micro-heading", "body": "max 60 words, plain English"} ],   // 2-4 chunks
  "analogy": "One everyday comparison (max 30 words)",
  "numbers": [ ["Label", "Value", "season or 'rule'"] ],                          // 0-5 rows
  "example": "Worked scenario with real arithmetic where possible (max 80 words)",
  "agentAngle": "How an agent uses this in negotiation (max 50 words)",
  "myth": ["Common wrong belief", "The correct fact"],
  "keys": ["3 key points the learner should be able to say back"],
  "quiz": [                                                                         // exactly 5
    {"type": "mcq", "q": "...", "o": ["A","B","C","D"], "a": 0, "w": "why (max 30 words)"},
    {"type": "tf",  "q": "...", "o": ["True","False"], "a": 1, "w": "..."}
  ],
  "cloze": {"s": "Sentence with ___ blank.", "a": ["accepted", "answers"]},
  "flash": [ {"front": "Term or question", "back": "Answer (max 25 words)"} ],        // 3
  "interactive": {                                                                   // exactly ONE of these per lesson, pick what fits
    "kind": "sort",     "prompt": "...", "buckets": ["A","B"], "items": [{"t":"item","b":0}]          // 4-8 items
    // or "kind": "order", "prompt": "...", "steps": ["first","second","third","fourth"]             // correct order
    // or "kind": "scenario", "setup": "case (max 70 words)", "q": "...", "o": ["..."], "a": 0, "w": "..."
    // or "kind": "calc", "q": "numeric question", "answer": 12.5, "tolerance": 0.1, "unit": "$M", "w": "show the math"
    // or "kind": "match", "prompt": "...", "pairs": [["term","definition"]]                          // 4-6 pairs
  },
  "related": ["ids of other lessons"]
}
```
Rules: no invented facts; if cbaguide doesn't cover something, leave it out. Plain English, short sentences, second person ("you", "your client"). Wrong answers must be plausible. Vary which option index is correct.
