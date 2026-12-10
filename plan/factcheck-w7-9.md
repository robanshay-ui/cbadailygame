# Fact-check log: weeks 7-9 (days 43-62; days 49 and 56 don't exist)

Checked against cbaguide.com on 2026-12-10. 18 lessons checked, 9 fixes in 7 files. All 18 files pass `plan/validate.py`.

Note: edited files were re-saved with `json.dump(indent=2)`, so their whitespace changed. The content changes are only the ones listed below.

## Changes

| # | File | Field | Was | Now | Supporting cbaguide URL |
|---|------|-------|-----|-----|------------------------|
| 1 | day-45.json | chunks[2].body ("What it shuts off") | "Using the TMLE means the team is operating like a First Apron team. For the rest of the Cap Year it can't use..." | "Once a team uses the TMLE, for the rest of the Cap Year it can't use..." | https://cbaguide.com/thresholds/salarycap/ and https://cbaguide.com/thresholds/apron/ (they list the blocked moves but never say "operating like a First Apron team"; TMLE is a Second Apron item) |
| 2 | day-50.json | example | "...had his 3rd-year option declined. He's a UFA a year early" | "...had his 4th-year team option declined. He's a UFA a year early" (if the 3rd-year option is declined he is free two years early, not one) | https://cbaguide.com/transactions/signings/rfa/ ; https://cbaguide.com/thresholds/salarycap/ (Terminated Rookie Scale: "3rd or 4th Team Option") |
| 3 | day-51.json | chunks[1].body (Starter Criteria) | "31-60 and undrafted use the 21st pick's." | "31-60 and undrafted with 2 or 3 YOS use the 21st pick's." | https://cbaguide.com/transactions/signings/rfa/ (footnote: "must have 2 or 3 YOS to apply 21st Pick Salary") |
| 4 | day-51.json | agentAngle | "...signing it gets him back to free agency after one year, with no-trade protection attached..." | "...he can sign it: one fully protected year with built-in no-trade protection..." | https://cbaguide.com/transactions/signings/rfa/ (Writer question 2: the RFA page never says what status a QO signer has after that season, restricted or unrestricted, so I removed the claim. The no-trade part comes from the Cam Thomas example.) |
| 5 | day-54.json | chunks[0].body | "...giving the prior team a better shot at keeping him with Full Bird Rights." | "...giving a prior team that doesn't yet have Full Bird Rights a better shot at keeping him." (The old text said the opposite of the source.) | https://cbaguide.com/transactions/signings/rfa/ ("when the Prior Team doesn't yet have Full Bird Rights to sign the Player over the Salary Cap") |
| 6 | day-54.json | tldr | "...offer sheets start at the NTMLE and can jump in Year 3..." | "For 1-2 YOS RFAs, Year 1 is capped at the NTMLE, Year 3 can jump; room needed equals the four-year average." (The NTMLE is a ceiling for Year 1, not a required start.) | https://cbaguide.com/transactions/signings/rfa/ |
| 7 | day-58.json | interactive.items ("Can extend now") | "Final season of his deal, it's January" | "4-year deal, now in its final season, it's January" (the old item didn't give the contract length, and a 1-2 year deal can never be extended) | https://cbaguide.com/transactions/extensions/ |
| 8 | day-60.json | chunks[1].body, tldr, quiz[4].q/.w, example | Eligibility given only as "7 or 8 YOS at signing"; example said Doncic was traded "in 2024-25, his 7th year" | Chunk says the player must have *completed* 7 or 8 YOS when he signs (use this count to judge if he can sign now). It adds that the max-salary table lists the 35% higher max under "8 or 9 YOS". The tldr and quiz now say "completed at signing". The quiz explanation names both pages. The example now says "during his 7th season". | https://cbaguide.com/transactions/extensions/ ("Completed 7 or 8 YOS at time of signing Extension"; Doncic "traded during his 7th season"); https://cbaguide.com/contractanatomy/terms/contractlimitations/ (7-9 YOS row: "Player has 8 or 9 YOS") |
| 9 | day-62.json | myth[1] | "It can only raise salary. The only cut allowed is up to 40% in the first extended year of a renegotiate-and-extend." | "It can only raise salary. Later pay can drop only through an extension, such as the up-to-40% first-year drop in a renegotiate-and-extend." (cbaguide also names declining an option with lower pay inside an extension as a workaround) | https://cbaguide.com/transactions/renegotiations/ |

## Writer's open questions

1. **Day 60, supermax YOS.** cbaguide gives two counts. The extensions page requires the player to have *completed 7 or 8 YOS at the time of signing* the extension. The contract-limitations max table lists the 35% higher max as "Player has 8 or 9 YOS". cbaguide does not explain how the two connect. My guess is that 8 or 9 is his YOS once the extension starts, one season later, but cbaguide doesn't say that, so the lesson doesn't either. The lesson now uses 7 or 8 completed YOS for whether he can sign, and gives the table's 8-or-9 wording for the 35% tier.
2. **Days 51-52, QO signers going back to free agency.** cbaguide's RFA page doesn't say what happens after a player signs the 1-year QO, and doesn't say whether he is then unrestricted. I removed the claim from day 51's agentAngle. Day 52 never made this claim.

## Verified with no change needed
- Day 43: moratorium times, list of contracts allowed during the moratorium, the public-statement ban, June 29 scheduling contact, $2M tampering fine, 76ers 2022 picks (calendar and circumvention pages).
- Days 44, 46, 47: NTMLE, Room MLE and BAE amounts, percentages, lengths, uses, hard caps; the rule that a team with more room than an exception must use room; the January 10 proration point; cap holds and how renouncing ends Bird Rights. I recomputed all arithmetic: NTMLE 4-year $64,689,200; TMLE 2-year $12,431,200; Room MLE 3-year $29,502,900; BAE 2-year $11,227,850; day 46 calc 45.827.
- Day 48: DPE window, amount, March 10 deadline, no proration; Terminated Rookie Scale and Reinstatement exceptions.
- Days 52-53, 55: Max QO terms; Two-Way QO terms ($102,000 in 2025-26); the 10% offer-sheet signing bonus (paymentarrangements page); offer sheets 2-4 years (contractlimitations); Principal Terms; Paul Reed and Ayton examples; match deadlines and restrictions after a match.
- Day 54: the cbaguide Arenas figures. I recomputed the calc as 32.805, which is within the tolerance of 32.81.
- Day 57: window times, Morant, Young and Doncic, and the Mobley example ($46,394,100 / $3,711,528), which is on the contractlimitations page, not the extensions page.
- Day 59: 140% of EAPS = $21,228,200. The Aaron Gordon figures match cbaguide's table. The 8% raises are non-compounded: $2,558,243 a year, from the 8% of Year 1 rule. Calc 24.192 is correct.
- Day 61: all of the 65-game rule details (conduct page).
- Day 62: renegotiation rules, Isaac figures, calc 16.8.

## Could not verify / notes
- Day 51 example: it assumes a second-rounder's "current-season minimum" is the 2 YOS figure. cbaguide doesn't say which YOS minimum applies, and the lesson already labels this as an assumption.
- Day 55 agentAngle ("the QO keeps his options open") is vague, and I left it. If it is meant to say he goes back to free agency, cbaguide doesn't support that either (see question 2).
- Day 57: "Trae Young made All-NBA *only* in year 4". cbaguide says he made it in year 4 and doesn't mention earlier seasons. I kept it because it doesn't contradict the source.
- cbaguide's RFA page says a declined "First or Second Year Team Option" makes the player a UFA. The salarycap page calls these the "3rd or 4th Team Option". The lessons read both as the rookie-scale team options, which fits both pages.
