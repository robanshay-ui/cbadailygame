# Fact-check log: weeks 10-13 (days 64-90; no 70/77/84)

Checked against cbaguide.com on 2026-12-10. Each entry: file / field / was / now / supporting URL.

## Changes

1. **day-64.json** / `example` and `interactive.w`
   - Was: fix the Touch Rule by adding "a protected 2029 second" from Team C to Team A.
   - Now: "an unprotected 2029 second" (interactive.w adds "since picks in 3+ team deals must actually convey").
   - Why: in 3+ team trades a qualifying pick must actually convey and can't be extinguished. A protected second could be extinguished, so it might not satisfy the Touch Rule.
   - Source: https://cbaguide.com/transactions/trades/traderules/

2. **day-66.json** / `chunks[2].body`, `example`, `flash[0].front`, `interactive.items[5].t`
   - Was: "A Bird re-signing above 120% of prior salary, not at the minimum" (and the same idea without a cap qualifier in the example, flashcard, and sort item).
   - Now: adds "over the cap", e.g. "A Bird re-signing over the cap, above 120% of prior salary and above the minimum".
   - Why: the January 15 waiting period applies to a "Bird Rights contract over the Cap" (more than 120% of prior salary, above the Minimum).
   - Source: https://cbaguide.com/transactions/trades/traderules/

3. **day-71.json** / `chunks[2].body` and `numbers` row
   - Was: "During the season, prorate this year by regular-season days left out of 174." Numbers row: "Regular-season days used for proration" / "174" / "rule".
   - Now: "...prorate this year by the share of regular-season days left (cbaguide uses 174 days for 2025-26)." Numbers row: "Regular-season days in cbaguide's proration example" / "174" / "2025-26".
   - Why: cbaguide gives 174 as the 2025-26 figure in its example. It isn't a fixed rule for every season.
   - Source: https://cbaguide.com/transactions/trades/tradebonus/

4. **day-72.json** / `chunks[1].body`, `numbers[2]`, `agentAngle`, `keys[1]`, `quiz[3].q`
   - Was: "A player meeting the Higher Max Criteria is still capped at 25% of the cap". The lesson also listed a general "25% salary ceiling" as a sign-and-trade cost, and the true/false question asked whether "A player who meets the Higher Max Criteria" can sign at 30%, with "False" as the answer.
   - Now: limited to **5th-year-eligible** players, e.g. "A 5th-year-eligible player meeting the Higher Max Criteria is still capped at 25%"; numbers row "Ceiling for 5th-year-eligible players (25% of cap)"; quiz "A 5th-year-eligible player (4 YOS) who meets the Higher Max Criteria...".
   - Why: cbaguide puts this rule under "5th-Year Eligible Players". As written, the lesson suggested every sign-and-trade is capped at 25%. That is wrong for 7+ YOS veterans, whose standard max is 30% or 35%. It also made the true/false answer debatable, because 30% is the standard max for a 7-9 YOS player.
   - Source: https://cbaguide.com/transactions/trades/signandtrade/, https://cbaguide.com/contractanatomy/terms/contractlimitations/

5. **day-78.json** / `example`
   - Was: "No bump applied, which helped Boston slide under the tax."
   - Now: "No bump applied, part of how Boston aimed to slide just under the tax."
   - Why: cbaguide says Boston acquired Tonje to help it slide just under the tax. It doesn't report the final tax outcome.
   - Source: https://cbaguide.com/thresholds/apron/

6. **day-83.json** / `quiz[0].q`, `numbers[0][0]`, `interactive.q`
   - Was: "What's the 2026-27 Minimum Team Salary?" (answer $148,465,000). Numbers label "Minimum Team Salary (90% of cap)". The calc question said "A team's Minimum Team Salary is $140,000,000", using the same term for the team's own payroll figure.
   - Now: "Minimum Salary Threshold (the salary floor)" for $148,465,000. The calc question reads "a team's Minimum Team Salary (its adjusted Total Salaries) is $140,000,000".
   - Why: cbaguide uses "Minimum Team Salary" for the team's adjusted salary figure and "Minimum (Salary) Threshold" for the $148,465,000 floor. The lesson used one term for both numbers.
   - Source: https://cbaguide.com/thresholds/minimumsalary/

## Verified with no change needed (highlights)
- All calc answers recomputed in Python: day-67 8.25, day-68 24.096, day-69 17, day-71 9, day-73 18.1956, day-78 208.091658, day-82 51.342 (and the $108,457,000 example), day-83 8.465, day-86 900,000 (and Fernando $1,115,128), day-87 4.2857, day-88 571,118.5, day-89 27.3016 (and the $80,555,556 example).
- Trade rules (qualifying assets, Touch Rule, roster spot, no proration, Bird exception, 7-Year Rule, Stepien and the Suns example, deferral and protections, 2 PM draft cutoff, moratorium, Feb 11 2027 deadline, waiting-period table, reacquisition, cash-in-trade $8,495,000, bonus payers, no-trade clauses, $150,000 fine, trade call steps, Williams, Simons/Holiday, Doc Rivers): match https://cbaguide.com/transactions/trades/traderules/
- TPE tiers ($8,846,000 / $35,384,000 / $9,096,000), Second Apron aggregation judged after the trade, Hayward/Fournier, Bridges (Nets five trades), Schröder Dec 15, Jovic $13,369,083 / $4,445,417: match https://cbaguide.com/transactions/trades/tpe/
- Apron items A-K (no G), hard caps, Kings/Schröder, Magic/Bane, Cavs/Niang $8.5M TPE, Carlson figures, pick freeze/slide/unfreeze: match https://cbaguide.com/thresholds/apron/
- Tax brackets, rates, repeater definition, 2024-25 distribution ($11.5M to 20 teams): match https://cbaguide.com/thresholds/luxurytax/
- Waivers, dead salary, Dozier, stretch, Lillard, Beal, buyouts, Rubio, set-off (including the non-NBA flashcard): match https://cbaguide.com/transactions/waivers/, https://cbaguide.com/thresholds/teamsalary/, https://cbaguide.com/contractanatomy/terms/paymentarrangements/
- Over-38 rule and the "non-starter" line: match https://cbaguide.com/contractanatomy/terms/compensation/salary/
- Circumvention, tampering, collusion, Joe Smith, Clippers 2015, 76ers 2022, own-team talks after the Finals: match /governance/circumvention/, /governance/anticollusion/, /calendar/

## Could not fully verify / notes
- day-69 "Two-Way contracts count $0 both ways": cbaguide lists Two-Ways among contracts that count $0 in Trade Salary and limits only the Minimum Exception $0 to the receiving team. It implies, but doesn't explicitly say, "both ways". Left as is.
- day-87 "$24,744,150" 15% stretch limit: cbaguide gives the 15% rule, and the dollar figure is 15% x $164,961,000. cbaguide doesn't print this figure. Left as is because it is plain arithmetic.
- day-87 Beal: cbaguide's own wording is inconsistent ("takes up 12.5%" vs "right at 15%"). The lesson's claim (a buyout so the stretch fit under the 15% limit) matches the gist.
- day-67 "TPE available only if Apron Salary stays below the applicable apron": this quotes cbaguide, but the same page says the Standard TPE has "no Apron limitation, generally" (time limit only). cbaguide contradicts itself here. The lesson's other chunks describe the Standard TPE correctly.
- day-65 example (pick protected 1-20 turning into the same year's second): cbaguide describes a fallback "contingent pick in a specified future year". A same-year second is common in practice, but cbaguide doesn't show one. Left as is.
- day-90 "contracts voided" in the team penalty list: cbaguide says a contract is voided only when both team and player are found in violation. Not wrong as a list item, so left as is.
