# Fact-check log: Weeks 1-3 (days 1-6, 8-13, 15-20)

Checker: independent pass against cbaguide.com (WebFetch, stored copies retrieved Oct-Dec 2026). 18 lessons checked.

## Changes

| File | Field | Was | Now | Support |
|---|---|---|---|---|
| day-11.json | hook | "One All-NBA selection can move your client's ceiling up a whole tier." | "For the right client, one All-NBA selection can move his ceiling up a whole tier." | https://cbaguide.com/contractanatomy/terms/contractlimitations/ |
| day-11.json | tldr | "...Higher Max Criteria lift a player one tier." | "...Higher Max Criteria lift some players one tier." | same |
| day-11.json | chunks[2] body | Said any 1-6 YOS player meeting the criteria rises to 30% and any 7-9 YOS player to 35% | Gives the honors and the conditions: 30% only at 4 YOS, signing with his prior team, criteria met in his first 4 seasons. 35% only at 8-9 YOS, signing with his first team or one that traded for him in his first 4 years | same (Higher Maximum table) |
| day-11.json | example | 5-YOS All-NBA client jumps from 25% to 30% | 4-YOS client signing with his prior team (5 YOS does not qualify) | same |
| day-11.json | keys[1] | "...lifts one tier." | "...lifts one tier, but only at 4 YOS or 8-9 YOS with the right team." | same |
| day-11.json | interactive (calc) q / w | 5-YOS client; "Higher Max moves 1-6 YOS from 25% to 30%" | 4-YOS client signing with his prior team; same answer, $8,248,050 (recomputed) | same |
| day-16.json | chunks[2] body | "The next season's guarantee rises 20% at each of 41, 51 and 61 games played." | "He can raise the next season's guarantee by reaching benchmarks of 41, 51 and 61 games played." | https://cbaguide.com/contractanatomy/terms/compensationprotection/ (wording is "increase to 20% at each benchmark", which can be read two ways, so the +20%-each claim was removed) |
| day-16.json | numbers[0] value | "41, 51, 61 games (+20% each)" | "41, 51, 61 games played" | same |
| day-16.json | quiz[2] q / w | "...rises 20% at each of which games-played marks?" | "Zion can raise his next-season guarantee by reaching which games-played marks?" Explanation now says the guarantee "increases at each" benchmark | same |
| day-06.json | chunks[1] body | "If it falls short, subtract it." (unclear what is subtracted) | "If it falls short, subtract 60.5% of the difference." | https://cbaguide.com/ (Designated Share, Step 3) |
| day-19.json | chunks[1] body | "(not options or ETOs)" | "(not ETO years; a Team Option year got nothing in cbaguide's example)" | https://cbaguide.com/ (Signing Bonuses: "other than ETO's"; Example 2) |
| day-19.json | keys[1] | "...options/ETOs get none." | "...ETO years get none." | same |
| day-19.json | quiz[4] q / w | "An option year receives no share of the signing bonus allocation." (too broad: cbaguide names only ETOs, and allocation follows guaranteed salary, so a guaranteed Player Option year is not clearly excluded) | Now limited to cbaguide's example: a fully guaranteed 4-year deal with a Year 4 Team Option, where the option year gets $0 | same |

## Checked and confirmed (no change)
- Day 1: all thresholds match amounts.json and /resources/amounts/. MTS is 90% of the Cap and Tax is 121.5%. Apron formula is the 2023-24 amount x (current Cap / 2023-24 Cap), from the master guide's "Setting the Thresholds". All arithmetic gaps recomputed.
- Day 2: exception availability, non-aggregation, proration rules (salarycap page). Example and scenario logic correct.
- Day 3: Team Salary included/excluded lists (teamsalary). MTS and Tax start from Total Salaries. Tax Salary is set at the last regular-season game. Apron Team Salary adds Unlikely Bonuses.
- Day 4: YOS, the three no-credit cases, 396 = 30 x 13.2, EAPS 104.5%, Room, Season (definitions). $15,163,000 / 1.045 = $14,510,048.
- Day 5: definitions, 20% / 15% / 10% (offer sheet) limits, the Regular Salary and Base Compensation use lists (master guide), example arithmetic.
- Day 6: BRI, 50% naming rights, licensed products, 49-51% bounds, 10% withholding, end of escrow, Cap formula, smoothing. $181,457,100 recomputed.
- Day 8: all exhibits, 3rd business day, 6-day notice, 48 hours (upc page).
- Day 9: 8 types, Standard unless Two-Way, Martin timeline (29 days recomputed), Summer/Two-Way excluded from Team Salary, Rest-of-Season signed after the regular season starts.
- Day 10: minimums, 1A bonus limits, 80%/7.5% advance limit, subsidy scope and measures, Nance and Eubanks. $1,427,108 recomputed.
- Day 12: 8%/5% table, flat raises, lengths, Bridges ($2,678,571 raise; years recomputed, total = $150,000,006). Calc $26,400,000 recomputed.
- Day 13: one option year, terms, June 29 / June 25 / Oct 31 deadlines, ETO rules (options page).
- Day 15: five types, $30M death cap, Jan 10 / Jan 7, Prior Injury Exclusion and the Feb 1 rule, Lonzo Ball, conduct exclusions.
- Day 16: four conditions, the rule on rising protection, Poeltl ($7,433,333), Harden 31.4% / July 11, option rules.
- Day 17: criteria, 20% / 15%, In-Season Tournament Finals and Play-In exclusion, no incentives in Two-Way or Minimum deals, extension and renegotiation rules.
- Day 18: Likely test, no-prior-season rule, appeal standards, Expert judges as of signing, pending appeals count fully, Room limit, Dinwiddie, McDaniels, example arithmetic.
- Day 19: 15% / extension / 10% limits, banned contract types, July 1 timing, clawback, 3-step method, $4M examples. Calc $600,000 recomputed.
- Day 20: payment schedule, advances, deferral, loans (paymentarrangements page). Example arithmetic correct.

## Could not verify / notes
- /resources/amounts/ labels its figures 2026-27, but its intro sentence says "set for the 2025-26 season". Lessons follow the plan and label them 2026-27 (already noted in amounts.json).
- The amounts page labels the 25% tier "0-6 YOS". The contractlimitations page says "1 to 6 YOS". Left as "0-6" to match the amounts page.
- Zion Williamson: the exact guarantee step at each benchmark is ambiguous on cbaguide ("increase to 20% at each benchmark"), so the lesson no longer states a percentage.
- Day 6 chunk 3 says withholding is 10% "unless Cap Smoothing applies". cbaguide says the rate can be lowered if Cap Smoothing applies and the teams agree. Close enough, so left as is.
- The apron page (stored copy) does not show the 2023-24 scaling formula. It was confirmed in the master guide's "Setting the Thresholds" table instead.
