# Fact-check log: weeks 4-6 (days 22-27, 29-34, 36-41)

Checked 18 lessons against cbaguide.com (contracttypes, rosters, playereligibility, draftrules, international, draftpicks, salarycap, teamsalary, contractlimitations/salary, traderules) and plan/amounts.json. All calc answers recomputed in Python (all correct). Validator: 18/18 valid after fixes.

## Changes

| File | Field | Was | Now | Source |
|---|---|---|---|---|
| day-23 | example | "...Mitchell gained a second guaranteed year of NBA salary." | "...Mitchell gained a second contract year." (cbaguide says 2-year deal via Room MLE; says nothing about a guarantee) | https://cbaguide.com/contractanatomy/contracttypes/ |
| day-26 | chunks[1] | "a veteran's Ten-Day is subsidized: in a 2024-25 example..." | "a veteran's Ten-Day can be subsidized: in cbaguide's 2024-25 example..." (cbaguide gives only the Payton example, no general rule) | https://cbaguide.com/contractanatomy/contracttypes/ |
| day-26 | flash[2].back | "A veteran's Ten-Day counts at a subsidized 2-YOS rate..." | "Elfrid Payton's 2024-25 Ten-Day (8 YOS) counted at the subsidized 2-YOS rate..." | https://cbaguide.com/contractanatomy/contracttypes/ |
| day-27 | example | "the Pacers went to 19 and 20 players using hardship Ten-Days" | "the Pacers signed their 19th and 20th players under the hardship exception" (cbaguide does not say they were Ten-Days) | https://cbaguide.com/contractanatomy/contracttypes/ |
| day-29 | chunks[1] | "four years have passed since his U.S. high school graduation (or would-be class) without college" (merged two criteria; the no-college condition applies only to U.S. HS graduates) | "four years have passed since his U.S. high school graduation with no college, or, if he didn't graduate from a U.S. high school, since his would-be class finished" | https://cbaguide.com/eligibility/playereligibility/ |
| day-31 | tldr | "...a year at a time, with no Team Salary cost." | "...extends his team's Draft Rights a year at a time." | https://cbaguide.com/thresholds/teamsalary/ |
| day-31 | chunks[1] | "Meanwhile his deal doesn't count in Team Salary." | "A first-rounder's cap hold drops off while he's overseas but returns each July 1 unless renounced." | https://cbaguide.com/thresholds/teamsalary/ (First-Round Pick Holds: Non-NBA Contract) |
| day-31 | example | "...The rights cost both teams zero Team Salary the whole time." | Sentence removed (not stated by cbaguide for Micic) | https://cbaguide.com/eligibility/draftrules/ |
| day-31 | keys[1] | "...stashed rights cost no Team Salary." | "...a stashed first-rounder's cap hold returns each July 1 unless renounced." | https://cbaguide.com/thresholds/teamsalary/ |
| day-31 | quiz[1] | TF "A stashed player's rights count toward his team's Team Salary." = False (wrong for first-rounders: their hold returns July 1) | TF "A stashed first-round pick's cap hold comes back on July 1, unless renounced, even if he is still overseas." = True, with explanation | https://cbaguide.com/thresholds/teamsalary/ |
| day-32 | chunks[3] | "...he can't sign a Two-Way or Exhibit 10 for one year." | "...that team can't sign him to a Two-Way or Exhibit 10 for one year." (restriction is on the IPPA team only) | https://cbaguide.com/eligibility/international/ |
| day-32 | agentAngle | "once an IPPA is agreed, Two-Way and Exhibit 10 fallbacks are off the table for a year" | "...fallbacks with that team are off the table for a year" | same |
| day-32 | keys[2] | "the player can't sign a Two-Way or Exhibit 10 for one year" | "that team can't sign him to a Two-Way or Exhibit 10 for one year" | same |
| day-32 | quiz[4] q + w | "the player can sign an Exhibit 10 the same summer" (False was ambiguous: he could with another team) | "that same team can sign him to an Exhibit 10 the same summer" (False); w updated | same |
| day-32 | numbers[3] | "Two-Way/Ex.10 ban after IPPA" | "Two-Way/Ex.10 ban with the IPPA team" | same |
| day-39 | chunks[0], numbers[1], keys[0], quiz[0], cloze | "Two-Way contracts do [count]" / quiz "Seasons on a Two-Way contract count toward Bird rights" | "A completed Two-Way contract can" count (cbaguide: "a Player Contract other than a 10-Day Contract (which can include a Two-Way Contract)"); quiz reworded to the completed-contract requirement | https://cbaguide.com/thresholds/salarycap/ |
| day-39 | agentAngle | "Cam Thomas took his $5.9M qualifying offer in 2025 rather than waive it. Waiving it can be traded for more money." (garbled) | "...rather than waive it for a bigger 1-year deal. Waiving it can be worth more money." | https://cbaguide.com/transactions/trades/traderules/ |
| day-39 | flash[1].back | "except a 1-year deal (no option)" | "except a 1-year deal (excluding option years)" | https://cbaguide.com/thresholds/salarycap/ |
| day-39 | flash[2].back | "exercising an option removes it" | "exercising an option can remove it" | https://cbaguide.com/transactions/trades/traderules/ |
| day-40 | myth[1] | "Holds are a multiple of Prior Salary... capped at his max." (Two-Way and minimum-deal holds are not multiples) | "Most UFA holds are a multiple of Prior Salary... kept between his minimum and max." | https://cbaguide.com/thresholds/teamsalary/ |
| day-41 | example | "it must renounce both exceptions" | "it can renounce its exceptions" (cbaguide's wording; renouncing only the BAE would also lift the hold) | https://cbaguide.com/thresholds/teamsalary/ |
| day-41 | agentAngle | "push to sign before July 1 talks get there" (implies a free agent can sign before July 1) | "push for a commitment before the team decides to renounce him" | https://cbaguide.com/thresholds/teamsalary/ |

## Verified with no change
Days 22, 24, 25, 30, 33, 34, 36, 37, 38: every claim matched cbaguide. That includes the Siakam trade/Full Bird max, Dadiet 80% (over $900K saved), Sion James 3 yrs/$9,968,963, Jaden Bradley (NTMLE), Caleb Love, Micic, Traore/$875K, Lonnie Walker (with the 2025-26 team option), the Olivier Sarr $85,300 bonus, the Exhibit 9/10 pairing, and the training-camp contract rule. Minimum-scale figures $2,185,116 and $2,571,895 come from the salarycap 2026-27 table.

## Could not fully verify / notes
- The amounts page itself was not re-fetched. 2026-27 dollar figures were checked against plan/amounts.json.
- The 174-day proration (day 26 calc) uses cbaguide's 2024-25 examples. cbaguide does not state the 2026-27 day count.
- day-34 "out of Team Salary until the end of July": salarycap says July 31 and teamsalary says 7/30. The vague wording is left as is.
- day-40 chunk 1 (why holds exist): cbaguide's teamsalary page does not spell out this purpose for free-agent holds. It gives the parallel rationale for exception holds. Kept, because it is the standard logic and not a factual figure.
- day-22 analogy says "guaranteed shot at the main office". This is a figure of speech, not a rule, so it was left alone.
