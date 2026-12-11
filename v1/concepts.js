/* CBA Daily — concept content.
   Figures are 2026-27 league-year numbers announced by the NBA (June 30, 2026).
   Rules reflect the 2023 CBA. Verify against the CBA text / NBPA materials before relying on them for a client. */
window.CBA = {
  season: "2026-27",
  lines: { floor: 148.465, cap: 164.961, tax: 200.428, a1: 209.015, a2: 221.686, ntmle: 15.044, tmle: 6.064, room: 9.366 },
  cats: ["The lines", "Re-signing", "Exceptions", "Contracts", "Rookies & fringe", "Free agency", "Trades", "Roster moves", "Agent's desk"],
  concepts: [
{
 id:"salary-cap", t:"The soft salary cap", cat:"The lines", zone:"cap",
 plain:"The salary cap is a spending line, not a wall. Under it, a team can sign anyone up to the amount of room it has. Over it, a team can still add salary, but only through specific exceptions (Bird rights, mid-level, minimums, trade rules).",
 analogy:"Think of the cap as the line between paying cash and paying with coupons. Under it you can buy anything you can afford. Over it you can still shop, but only with the coupons the CBA gives you.",
 nums:[["Salary cap (2026-27)","$164.961M"]],
 agent:"Only teams with real cap room can offer an outside free agent more than an exception allows. Every summer, count the true cap-space teams first. That is the ceiling of your client's open market.",
 ex:"A team at $140M has about $25M of room. It can sign an outside free agent at $25M outright. A team at $180M cannot sign that same player for more than an exception allows, even though its owner spends more.",
 myth:["Teams can't go over the cap.","Most teams are over it. The cap limits how you can add players, not how much you can spend."],
 keys:["It's a soft cap: exceeding it is legal through exceptions","Cap room lets a team sign anyone up to the room it has","Over-cap teams add salary only via exceptions and trade rules"],
 q:[
  {q:"Which best describes the NBA salary cap?",o:["A hard ceiling no team can pass","A soft line teams can exceed using exceptions","A limit only on rookie contracts","A luxury tax trigger"],a:1,w:"It's a soft cap. Bird rights, the mid-level and minimum contracts all let teams go past it."},
  {q:"A team at $150M wants to sign an outside free agent at $25M using only cap room. Can it?",o:["Yes","No"],a:1,w:"$164.961M − $150M ≈ $15M of room. Not enough for $25M without an exception."},
  {q:"True or false: most NBA teams operate over the cap.",o:["True","False"],a:0,w:"In a typical season only a handful of teams have real room."}
 ],
 cloze:{s:"The NBA uses a ___ cap, so teams can exceed it through exceptions.",a:["soft"]}
},
{
 id:"cap-holds", t:"Cap holds", cat:"The lines", zone:"cap",
 plain:"A cap hold is a placeholder charge for a team's own free agents and unsigned draft picks. Without holds, a team could use its cap room on other players and then re-sign its own players over the cap with Bird rights. A team clears a hold by renouncing the player, which also gives up its Bird rights.",
 analogy:"It's a reserved sign on a restaurant table. Until the team cancels the reservation, the seat isn't free for anyone else.",
 nums:[["Hold for a free agent","Based on prior salary and Bird status, often far above it"]],
 agent:"If a team renounces your client, it has given up his Bird rights. That tells you its plan, and it shrinks what the team can pay him later. Watch for 'cap space on paper' that ignores holds.",
 ex:"A team shows $30M of room on a payroll site, but its starting point guard is a free agent with a $25M hold. Real room is about $5M until it renounces him or signs him.",
 myth:["Free agents don't count on the cap until they re-sign.","Their cap holds count until the team signs or renounces them."],
 keys:["Holds stop teams from using room and then using Bird rights","Renouncing a player clears the hold and kills his Bird rights","Unsigned first-round picks carry holds too"],
 q:[
  {q:"What happens when a team renounces its own free agent?",o:["Nothing changes","The hold disappears and the team loses his Bird rights","The player becomes restricted","The team pays a fine"],a:1,w:"Renouncing trades Bird rights for cap room."},
  {q:"Why do cap holds exist?",o:["To fund the tax pool","To stop teams from using room first and then Bird rights","To limit rookie pay","To set the minimum salary"],a:1,w:"They prevent double-dipping: room plus Bird rights."},
  {q:"True or false: unsigned first-round picks can carry cap holds.",o:["True","False"],a:0,w:"Yes. First-round picks hold a spot based on their rookie-scale slot."}
 ],
 cloze:{s:"To clear a cap hold, a team must ___ the player.",a:["renounce"]}
},
{
 id:"min-team-salary", t:"Minimum team salary", cat:"The lines", zone:"under",
 plain:"Every team must spend at least 90% of the cap. A team still below the floor at the end of the season pays the shortfall to the players on its roster.",
 analogy:"A minimum bar tab. Leave without spending enough and the difference goes to the staff anyway.",
 nums:[["Minimum team salary (2026-27)","$148.465M"]],
 agent:"Teams under the floor would rather overpay on short deals than hand the shortfall to their roster. That's leverage for a one-year, above-market deal for your client.",
 ex:"A rebuilding team sits at $140M in February. It takes on a veteran's contract in a trade. That spending would otherwise have gone to the roster as a shortfall payment anyway.",
 myth:["Teams under the floor are fined by the league.","The shortfall is paid to their own players."],
 keys:["Floor is 90% of the cap","Shortfall at season's end goes to the players","Floor teams are motivated to absorb salary"],
 q:[
  {q:"Where does a team's shortfall under the floor go?",o:["The league office","Other teams","Its own players","Charity"],a:2,w:"It is split among the players on its roster."},
  {q:"The minimum team salary is what share of the cap?",o:["75%","85%","90%","100%"],a:2,w:"90% under the 2023 CBA."},
  {q:"True or false: a floor team has a reason to overpay on a one-year deal.",o:["True","False"],a:0,w:"The money gets spent either way, so a short overpay costs it little."}
 ],
 cloze:{s:"The minimum team salary is ___% of the salary cap.",a:["90"]}
},
{
 id:"luxury-tax", t:"The luxury tax", cat:"The lines", zone:"tax",
 plain:"Teams whose payroll is above the tax line at the end of the regular season pay a tax on every dollar over it. The rate climbs in brackets: the first bracket costs $1.50 per $1, and each bracket after that costs more. Tax money is partly shared with the teams that didn't pay tax.",
 analogy:"Income-tax brackets in reverse. The more a team spends past the line, the more each extra dollar costs.",
 nums:[["Tax line (2026-27)","$200.428M"],["Rates (non-repeater)","$1.50, $1.75, $2.50, $3.25, then +$0.50 per bracket"]],
 agent:"For a taxpaying team, a $3M salary can really cost $8M or more. That's why tax teams love minimum deals and why your mid-salary client can be traded purely to save money.",
 ex:"A non-repeater $10M over the line pays roughly $5M × 1.50 + $5M × 1.75 = $16.25M in tax on top of the $10M in salary. (Under the 2023 CBA the brackets grow with the cap each year, so the real bill is a bit lower than this $5M-bracket math.)",
 myth:["The tax is a flat fine.","It's incremental, and it escalates bracket by bracket."],
 keys:["Measured on payroll at the end of the regular season","Rates rise in brackets starting at $1.50 per $1","Part of the money goes to teams that didn't pay tax"],
 q:[
  {q:"What does a non-repeater pay on its first bracket of tax?",o:["$1.00 per $1","$1.50 per $1","$2.50 per $1","A flat $5M"],a:1,w:"$1.50 per dollar, then it rises."},
  {q:"When is tax payroll measured?",o:["Opening night","Trade deadline","End of the regular season","July 1"],a:2,w:"That's why deadline salary dumps matter so much."},
  {q:"True or false: a tax team values a minimum contract more than a non-tax team does.",o:["True","False"],a:0,w:"Every dollar saved also saves the tax on that dollar."}
 ],
 cloze:{s:"The luxury tax is charged at a rate that ___ as payroll goes further past the line.",a:["rises","increases","escalates","climbs"]}
},
{
 id:"repeater-tax", t:"The repeater tax", cat:"The lines", zone:"tax",
 plain:"A team that paid the tax in 3 of the previous 4 seasons is a 'repeater' and pays higher rates. Each bracket costs $1.00 more per dollar than the regular rate, starting at $2.50.",
 analogy:"A repeat-offender surcharge: the same speeding ticket costs more the fourth time.",
 nums:[["Repeater rates","$2.50, $2.75, $3.50, $4.25, then +$0.50 per bracket"],["Trigger","Paid tax in 3 of the previous 4 seasons"]],
 agent:"Teams close to repeater status work hard to duck under the line one season to reset the clock. That's when mid-salary clients get moved at the deadline.",
 ex:"The same $10M over the line costs a repeater about $5M × 2.50 + $5M × 2.75 = $26.25M, $10M more than a non-repeater.",
 myth:["Paying tax once makes you a repeater.","It takes tax bills in 3 of the previous 4 seasons."],
 keys:["Trigger: taxpayer in 3 of the previous 4 seasons","Each bracket is $1.00 more per $1 than normal","Ducking the tax for a season resets the clock"],
 q:[
  {q:"What makes a team a repeater?",o:["Paying tax last season","Paying tax in 3 of the previous 4 seasons","Being over the second apron","Paying tax twice ever"],a:1,w:"3 of the previous 4 seasons."},
  {q:"Repeater rates start at:",o:["$1.50","$2.00","$2.50","$3.00"],a:2,w:"$1.00 more than the $1.50 regular first bracket."},
  {q:"True or false: getting under the tax for one season can help reset repeater status.",o:["True","False"],a:0,w:"It breaks the 3-of-4 pattern."}
 ],
 cloze:{s:"A repeater has paid the tax in ___ of the previous four seasons.",a:["3","three"]}
},
{
 id:"first-apron", t:"The first apron", cat:"The lines", zone:"a1",
 plain:"The first apron is a payroll line above the tax. A team above it after a transaction loses tools: no non-taxpayer mid-level (only the smaller taxpayer version), no bi-annual exception, no acquiring players in sign-and-trades, no taking back more salary than it sends out in a trade, and no signing buyout players whose salary was above the non-taxpayer mid-level.",
 analogy:"The tax costs money. The aprons take away tools. Past the first apron, the toolbox starts shrinking.",
 nums:[["First apron (2026-27)","$209.015M"],["Trade take-back limit","100% of outgoing salary"]],
 agent:"Know which teams sit near the first apron. Their offers to your client will come from the taxpayer mid-level or minimums. And if your client is bought out at a big salary, first-apron teams can't sign him.",
 ex:"A contender at $212M wants a $14M free agent. It can't use the non-taxpayer mid-level. Its best offer is the taxpayer mid-level at about $6M.",
 myth:["The first apron is just a higher tax rate.","It's about losing team-building tools, not paying more tax."],
 keys:["Lose the non-taxpayer mid-level and the bi-annual exception","Can't acquire players in sign-and-trades","No taking back more salary than sent out; buyout market limited"],
 q:[
  {q:"Which exception can a team above the first apron still use?",o:["Non-taxpayer mid-level","Bi-annual exception","Taxpayer mid-level","Room exception"],a:2,w:"Only the taxpayer mid-level, and only below the second apron."},
  {q:"Above the first apron, a team can take back what share of outgoing salary in a trade?",o:["100%","110%","125%","200%"],a:0,w:"100%. It can’t take in more salary than it sends out. (110% applied only in 2023-24, the CBA’s first year.)"},
  {q:"True or false: a first-apron team can sign a bought-out player whose salary was above the non-taxpayer mid-level.",o:["True","False"],a:1,w:"That buyout route is closed to first-apron teams."}
 ],
 cloze:{s:"Teams above the first apron can only use the ___ mid-level exception.",a:["taxpayer"]}
},
{
 id:"second-apron", t:"The second apron", cat:"The lines", zone:"a2",
 plain:"The second apron is the strictest line. Teams above it lose the taxpayer mid-level entirely, can't combine (aggregate) salaries in trades, can't send cash in trades, and can't use trade exceptions from earlier seasons. Their first-round pick seven years out is frozen (it can't be traded). Finish below the second apron in 3 of the next 4 seasons and it unfreezes; finish above it in 2 of the next 4 and that pick drops to the end of the first round.",
 analogy:"The first apron shrinks the toolbox. The second apron locks it.",
 nums:[["Second apron (2026-27)","$221.686M"],["Trade rules","100% take-back, no aggregation, no cash, no old TPEs"]],
 agent:"Second-apron teams can mostly only re-sign their own players and add minimum deals. If your client is on one, his incumbent team's Bird rights may be its only real way to keep him, and other contenders may be shut out of trading for him.",
 ex:"Several contenders crossed the second apron in recent seasons and had to break up or stop adding to rosters, because they couldn't combine contracts to trade for anyone.",
 myth:["The second apron is a hard cap.","It's not a hard cap by itself, but its penalties work like one for most teams."],
 keys:["No taxpayer mid-level, no salary aggregation, no cash in trades","No trade exceptions from earlier seasons","Seven-years-out first-round pick frozen; repeat years drop it to the end of round one"],
 q:[
  {q:"Which is allowed for a second-apron team?",o:["Aggregating two salaries in a trade","Using the taxpayer mid-level","Re-signing its own player with Bird rights","Sending cash in a trade"],a:2,w:"Bird rights still work. The rest are banned."},
  {q:"What happens to a second-apron team's draft pick seven years out?",o:["Nothing","It's frozen and can't be traded","It's forfeited","It moves up"],a:1,w:"Frozen, and it can drop to the end of round one with repeated violations."},
  {q:"True or false: a second-apron team can use a trade exception it created last season.",o:["True","False"],a:1,w:"Second-apron teams can’t use trade exceptions from earlier seasons."}
 ],
 cloze:{s:"Second-apron teams cannot ___ salaries in a trade.",a:["aggregate","combine"]}
},
{
 id:"hard-cap-triggers", t:"Hard-cap triggers", cat:"The lines", zone:"a1",
 plain:"The NBA has no hard cap by default, but some moves create one for the rest of the season. Using more than the taxpayer portion of the mid-level (in dollars or years), using the bi-annual exception, acquiring a player in a sign-and-trade, taking back more than 100% of outgoing salary in a trade, or signing a bought-out player who earned more than the non-taxpayer mid-level hard-caps a team at the first apron. Using the taxpayer mid-level, aggregating salaries in a trade, sending cash in a trade, or using a trade exception created by a sign-and-trade hard-caps it at the second apron.",
 analogy:"Some doors lock behind you. Walk through one and you can't go back past a certain line for the rest of the year.",
 nums:[["Hard cap at first apron","NTMLE beyond the TMLE amount, BAE, sign-and-trade acquisition, >100% take-back, big buyout signing"],["Hard cap at second apron","TMLE, salary aggregation, cash sent in a trade, sign-and-trade TPE"]],
 agent:"Which exception a team uses to sign your client changes its hard cap. That can decide whether the team can afford him at all.",
 ex:"In the 2026 offseason, Golden State was reported to be weighing moving De'Anthony Melton from the bi-annual exception to the taxpayer mid-level. That would trigger a second-apron hard cap instead of a first-apron one, letting the team go past the first apron.",
 myth:["The NBA never has a hard cap.","Certain moves create one for that season."],
 keys:["Hard caps are created by the moves a team makes","NTMLE beyond TMLE amount, BAE, sign-and-trade, >100% take-back → first apron","TMLE, aggregation, cash in trades → second apron"],
 q:[
  {q:"Using the bi-annual exception hard-caps a team at:",o:["The salary cap","The tax line","The first apron","The second apron"],a:2,w:"First apron."},
  {q:"Using the taxpayer mid-level hard-caps a team at:",o:["The first apron","The second apron","The tax line","Nothing"],a:1,w:"Second apron."},
  {q:"True or false: acquiring a player in a sign-and-trade hard-caps the receiving team at the first apron.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"Acquiring a player via sign-and-trade hard-caps the receiving team at the ___ apron.",a:["first","1st"]}
},
{
 id:"bird-rights", t:"Bird rights", cat:"Re-signing", zone:"all",
 plain:"After three seasons with the same team without being waived or changing teams as a free agent, a player has full Bird rights. His team can re-sign him for any amount up to the max, for up to five years, even if it's over the cap. Being traded keeps the clock running.",
 analogy:"A loyalty card that lets the team ignore the spending limit, but only for its own players.",
 nums:[["Seasons needed","3"],["Max length when re-signing","5 years"],["Annual raises","Up to 8%"]],
 agent:"Bird rights are your client's biggest lever with his current team. It's the only team that can pay him well above its cap room, and the extra fifth year is real money.",
 ex:"A starter finishes his third season with his team. It's $20M over the cap and can still re-sign him at $30M a year for five years.",
 myth:["Being traded resets the Bird clock.","Trades carry the rights to the new team."],
 keys:["Three seasons, no waivers, no changing teams as a free agent","Re-sign up to the max, over the cap","Five years and 8% raises with the incumbent team"],
 q:[
  {q:"How many seasons are needed for full Bird rights?",o:["1","2","3","4"],a:2,w:"Three."},
  {q:"What happens to Bird rights when a player is traded?",o:["They reset","They go with him to the new team","They become Early Bird","They expire"],a:1,w:"The new team inherits them."},
  {q:"True or false: a team can use Bird rights while over the cap.",o:["True","False"],a:0,w:"That's the whole point of the exception."}
 ],
 cloze:{s:"Full Bird rights let a team re-sign its player for up to ___ years.",a:["5","five"]}
},
{
 id:"early-bird", t:"Early Bird rights", cat:"Re-signing", zone:"all",
 plain:"After two seasons, a team has Early Bird rights. It can re-sign the player over the cap for the greater of 175% of his previous salary or 105% of the league's average salary. The contract must be two to four years long, and the second year can't be an option.",
 analogy:"The junior version of the loyalty card: a smaller spending boost, but still over the limit.",
 nums:[["Seasons needed","2"],["Starting salary limit","Greater of 175% of prior salary or 105% of average salary"],["Length","2–4 years"]],
 agent:"Players on two-year deals often hit free agency with Early Bird rights. If your client is underpaid, the 175% cap can stop his team from matching a big outside offer.",
 ex:"A player earning $4M can be re-signed with Early Bird rights at up to $7M (175%), or 105% of the league average if that's higher.",
 myth:["Early Bird allows a one-year deal.","Early Bird contracts must be at least two years."],
 keys:["Two seasons with the team","Limit: 175% of prior salary or 105% of average salary","Two to four years"],
 q:[
  {q:"Early Bird rights require how many seasons?",o:["1","2","3","4"],a:1,w:"Two."},
  {q:"The shortest Early Bird contract is:",o:["1 year","2 years","3 years","No minimum"],a:1,w:"Two years."},
  {q:"True or false: Early Bird's limit is the greater of 175% of prior salary or 105% of the average salary.",o:["True","False"],a:0,w:"Correct."}
 ],
 cloze:{s:"Early Bird lets a team pay up to ___% of the player's previous salary.",a:["175"]}
},
{
 id:"non-bird", t:"Non-Bird rights", cat:"Re-signing", zone:"all",
 plain:"After one season (or less), a team still has Non-Bird rights. It can re-sign the player over the cap at up to 120% of his previous salary or 120% of the minimum, whichever is greater, for up to four years.",
 analogy:"The smallest loyalty card. It helps keep cheap players cheap.",
 nums:[["Limit","Greater of 120% of prior salary or 120% of the minimum"],["Length","Up to 4 years"]],
 agent:"A breakout player on a minimum deal can't get paid much through Non-Bird rights. His team may lose him to a cap-space or mid-level offer unless it uses an exception.",
 ex:"A player earning $2.5M breaks out. His team can only offer about $3M through Non-Bird rights, so to keep him it would need its mid-level.",
 myth:["Any team can re-sign its own players for any amount.","How much depends on which Bird level the team holds."],
 keys:["One season or less","120% of prior salary or 120% of the minimum","Up to four years"],
 q:[
  {q:"Non-Bird rights allow a raise of up to:",o:["105%","120%","175%","Max salary"],a:1,w:"120% of previous salary (or of the minimum)."},
  {q:"A team with Non-Bird rights wants to give a breakout minimum player $12M. What must it use?",o:["Non-Bird rights","Another exception or cap room","A two-way contract","Nothing extra"],a:1,w:"Non-Bird rights can't stretch that far."},
  {q:"True or false: Non-Bird contracts can run four years.",o:["True","False"],a:0,w:"Up to four years."}
 ],
 cloze:{s:"Non-Bird rights let a team pay up to ___% of the player's previous salary.",a:["120"]}
},
{
 id:"ntmle", t:"Non-taxpayer mid-level", cat:"Exceptions", zone:"cap",
 plain:"The main way an over-the-cap team signs outside free agents. Teams below the first apron can use it for one or more players, starting at $15.044M, for up to four years with 5% raises. Using more than the taxpayer amount hard-caps the team at the first apron.",
 analogy:"The standard coupon every over-the-cap team gets, as long as it isn't spending too much.",
 nums:[["Amount (2026-27)","$15.044M"],["Length","Up to 4 years"],["Raises","5%"]],
 agent:"The 'mid-level market' sets the price for most good role players. List which teams still have the full non-taxpayer mid-level each July: that's your client's realistic market if he's not getting room money.",
 ex:"A team over the cap but below the tax signs a starting forward for four years at $15.044M rising 5% a year. It is now hard-capped at the first apron for the season.",
 myth:["Every team has the full mid-level every year.","Teams above the first apron, or that used room, get smaller versions."],
 keys:["$15.044M, up to 4 years, 5% raises","For over-cap teams below the first apron","Using it above the TMLE amount hard-caps at the first apron"],
 q:[
  {q:"Max length of a non-taxpayer mid-level contract?",o:["2 years","3 years","4 years","5 years"],a:2,w:"Four years."},
  {q:"Using the full non-taxpayer mid-level hard-caps a team at:",o:["The cap","The tax","The first apron","The second apron"],a:2,w:"First apron."},
  {q:"True or false: the non-taxpayer mid-level can be split between two players.",o:["True","False"],a:0,w:"Teams can divide it."}
 ],
 cloze:{s:"The 2026-27 non-taxpayer mid-level starts at $___ million.",a:["15.044","15.0","15"]}
},
{
 id:"tmle", t:"Taxpayer mid-level", cat:"Exceptions", zone:"a1",
 plain:"A smaller mid-level for teams above the first apron but below the second. It starts at $6.064M for up to two years. Using it hard-caps the team at the second apron.",
 analogy:"The discount coupon for big spenders, with a hard stop attached.",
 nums:[["Amount (2026-27)","$6.064M"],["Length","Up to 2 years"]],
 agent:"Contenders often pitch your client on 'ring chasing' at the taxpayer mid-level. Compare that against what non-taxpayer mid-level teams can pay. The gap can be $9M a year.",
 ex:"A team at $212M signs a veteran shooter at $6.064M for two years. It's now hard-capped at $221.686M.",
 myth:["Teams over the second apron can use the taxpayer mid-level.","Second-apron teams have no mid-level at all."],
 keys:["$6.064M, up to 2 years","For teams between the aprons","Using it hard-caps at the second apron"],
 q:[
  {q:"The taxpayer mid-level runs for up to:",o:["1 year","2 years","3 years","4 years"],a:1,w:"Two years."},
  {q:"Which team can use it?",o:["Team at $160M","Team at $215M","Team at $225M","Any team"],a:1,w:"It's for teams between the first ($209M) and second ($221.7M) aprons. Teams below the first apron can use the bigger version."},
  {q:"True or false: using the taxpayer mid-level hard-caps a team at the second apron.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"The taxpayer mid-level is worth $___ million in 2026-27.",a:["6.064","6.06","6.1","6"]}
},
{
 id:"room-exception", t:"Room exception", cat:"Exceptions", zone:"under",
 plain:"A team that drops below the cap to use its room loses the bigger mid-levels and gets the room exception instead. It starts at $9.366M for up to three years and can be used after the team's room is spent.",
 analogy:"The bonus coupon you get for shopping with cash first.",
 nums:[["Amount (2026-27)","$9.366M"],["Length","Up to 3 years"]],
 agent:"Late in free agency, cap-space teams that already spent their room can still offer about $9.4M. That's often a backup market for mid-tier clients.",
 ex:"A team with $40M of room signs a player at $40M, going over the cap. It can still sign another player with the $9.366M room exception.",
 myth:["Once a team uses its cap space, it can't add anyone above the minimum.","It keeps the room exception."],
 keys:["For teams that went under the cap to use room","$9.366M, up to 3 years","Used after the room is spent"],
 q:[
  {q:"Who gets the room exception?",o:["Teams above the tax","Teams that used cap room","Every team","Only second-apron teams"],a:1,w:"Teams that operated under the cap."},
  {q:"Max length of a room-exception contract?",o:["2 years","3 years","4 years","5 years"],a:1,w:"Three years."},
  {q:"True or false: a cap-space team also keeps the full non-taxpayer mid-level.",o:["True","False"],a:1,w:"It gets the room exception instead."}
 ],
 cloze:{s:"The room exception is worth $___ million in 2026-27.",a:["9.366","9.37","9.4"]}
},
{
 id:"bae", t:"Bi-annual exception", cat:"Exceptions", zone:"cap",
 plain:"A small exception (roughly a third of the non-taxpayer mid-level) that a team can use only every other year, for contracts of up to two years. Teams above the first apron can't use it, and using it hard-caps a team at the first apron.",
 analogy:"An every-other-year coupon.",
 nums:[["Frequency","Every other year"],["Length","Up to 2 years"]],
 agent:"Check whether a team used its bi-annual exception last season. If it did, it isn't available this summer.",
 ex:"A team used the bi-annual exception in 2025. It can't use it again in the 2026 offseason.",
 myth:["Every over-cap team has the bi-annual every year.","It's every other year, and not for apron teams."],
 keys:["Every other year only","Up to 2 years","Off-limits above the first apron; using it hard-caps at the first apron"],
 q:[
  {q:"How often can a team use the bi-annual exception?",o:["Every year","Every other year","Once per CBA","Twice a year"],a:1,w:"Every other year."},
  {q:"Using it hard-caps a team at:",o:["The cap","The tax","The first apron","The second apron"],a:2,w:"First apron."},
  {q:"True or false: first-apron teams can use the bi-annual exception.",o:["True","False"],a:1,w:"They can't."}
 ],
 cloze:{s:"The bi-annual exception can be used every ___ year.",a:["other","second"]}
},
{
 id:"minimum-contracts", t:"Minimums and the vet-minimum benefit", cat:"Contracts", zone:"all",
 plain:"Every team can sign players to the minimum salary, which rises with years of service, regardless of payroll. For veterans with three or more years of service on one-year minimum deals, the team is charged only the two-year minimum on its cap and tax. The league covers the rest of the salary.",
 analogy:"The house brand everyone can buy. For veterans, the league covers part of the price.",
 nums:[["Minimum scale","Rises by years of service"],["Vet benefit","Team charged the 2-year minimum on a 1-year vet deal"]],
 agent:"A 12-year veteran costs a tax team the same cap and tax as a third-year player. That makes your veteran clients easy to fit on contenders, so their minimum market is wide.",
 ex:"A 10-year veteran signs a one-year minimum. He's paid his full 10-year minimum, but the team is charged only the two-year minimum.",
 myth:["Teams at the second apron can't sign anyone.","They can always sign minimum contracts."],
 keys:["Minimums are always available","Salary scales with years of service","Vets on 1-year minimums cost teams the 2-year amount"],
 q:[
  {q:"A team is at $225M. Can it sign a player to a minimum contract?",o:["Yes","No"],a:0,w:"Minimum contracts are available to every team."},
  {q:"On a one-year vet minimum, the team's cap charge is:",o:["The player's full minimum","The two-year minimum","Zero","Half the minimum"],a:1,w:"The league covers the difference."},
  {q:"True or false: minimum salaries are the same for every player.",o:["True","False"],a:1,w:"They rise with years of service."}
 ],
 cloze:{s:"For a one-year veteran minimum, the team is charged the ___-year minimum.",a:["2","two"]}
},
{
 id:"two-way", t:"Two-way contracts", cat:"Rookies & fringe", zone:"all",
 plain:"Two-way players split time between the NBA team and its G League affiliate. Teams can carry up to three. A two-way player can be active for up to 50 regular-season NBA games and is paid a set amount that's below the minimum. Two-way contracts don't count against the cap, and the team can convert one to a standard deal.",
 analogy:"A probation contract: half in the building, half on the farm team.",
 nums:[["Slots per team","3"],["NBA active-game limit","50"]],
 agent:"Compare a two-way against an Exhibit 10 or a guaranteed overseas deal. A two-way gets your client into NBA practices and some games, but his pay is far lower than a standard contract.",
 ex:"An undrafted guard signs a two-way, plays well in the G League, and is converted to a standard contract at the deadline.",
 myth:["Two-way players can play in every NBA game.","They're limited to 50 active games."],
 keys:["Up to three per team","Up to 50 active NBA games","Don't count on the cap; can convert to standard deals"],
 q:[
  {q:"How many two-way slots does each team have?",o:["1","2","3","5"],a:2,w:"Three under the 2023 CBA."},
  {q:"A two-way player can be active for up to how many NBA games?",o:["25","45","50","82"],a:2,w:"50."},
  {q:"True or false: two-way contracts count against the salary cap.",o:["True","False"],a:1,w:"They don't."}
 ],
 cloze:{s:"Two-way players can be active for up to ___ NBA regular-season games.",a:["50","fifty"]}
},
{
 id:"exhibit-10", t:"Exhibit 10 contracts", cat:"Rookies & fringe", zone:"all",
 plain:"An Exhibit 10 is a one-year, non-guaranteed minimum deal used for training camp. The team can convert it to a two-way before the season. If the player is waived and then joins the team's G League affiliate for long enough, he earns a bonus set by the CBA.",
 analogy:"A camp invite with a parting gift if you stay in the system.",
 nums:[["Contract","1 year, minimum, non-guaranteed"]],
 agent:"Weigh the camp shot plus the Exhibit 10 bonus against a guaranteed overseas offer. The real value of an Exhibit 10 is the path to a two-way and showing up on team scouting reports.",
 ex:"An undrafted big signs an Exhibit 10, is waived before opening night, joins the affiliate, and collects the bonus once he hits the required days there.",
 myth:["An Exhibit 10 guarantees a G League spot.","It's a non-guaranteed camp deal with a bonus if he stays in the system."],
 keys:["Non-guaranteed one-year minimum for camp","Convertible to a two-way","Bonus if waived and he joins the affiliate long enough"],
 q:[
  {q:"An Exhibit 10 contract is:",o:["Fully guaranteed","Non-guaranteed","A two-way","A rookie-scale deal"],a:1,w:"Non-guaranteed."},
  {q:"Before the season, a team can convert an Exhibit 10 into:",o:["A max deal","A two-way","A rookie-scale deal","A sign-and-trade"],a:1,w:"A two-way."},
  {q:"True or false: an Exhibit 10 bonus requires joining the team's G League affiliate.",o:["True","False"],a:0,w:"Yes, for a set period."}
 ],
 cloze:{s:"An Exhibit 10 can be converted to a ___ contract before the season.",a:["two-way","two way","twoway"]}
},
{
 id:"rookie-scale", t:"The rookie scale", cat:"Rookies & fringe", zone:"all",
 plain:"First-round picks sign on a set scale based on draft slot. Teams can pay 80% to 120% of the scale amount. Years 1 and 2 are guaranteed, and years 3 and 4 are team options. After year 4 the team can make him a restricted free agent. Second-round picks aren't on the scale and negotiate freely.",
 analogy:"A pay chart by draft slot, with a little wiggle room.",
 nums:[["Range","80%–120% of scale"],["Structure","2 guaranteed years + 2 team options"]],
 agent:"Nearly every first-rounder signs at 120%, so there's little to negotiate. The real work is in the second round: guarantees, length, and two-way versus standard deals.",
 ex:"The No. 10 pick signs at 120% of his slot's scale. His team picks up his third- and fourth-year options, then extends a qualifying offer.",
 myth:["First-round picks negotiate their salaries like veterans.","They're on a fixed scale with an 80–120% range."],
 keys:["Salary set by draft slot, 80–120%","Two guaranteed years plus two team options","Second-rounders negotiate outside the scale"],
 q:[
  {q:"First-round picks can sign for up to what share of scale?",o:["100%","110%","120%","150%"],a:2,w:"120%."},
  {q:"Years 3 and 4 of a rookie-scale deal are:",o:["Guaranteed","Player options","Team options","Non-existent"],a:2,w:"Team options."},
  {q:"True or false: second-round picks are on the rookie scale.",o:["True","False"],a:1,w:"They negotiate freely."}
 ],
 cloze:{s:"Years three and four of a rookie-scale contract are ___ options.",a:["team"]}
},
{
 id:"rookie-extension", t:"Rookie extensions and the Rose Rule", cat:"Rookies & fringe", zone:"all",
 plain:"After his third season, a first-rounder can sign an extension starting the season after his rookie deal ends. The standard limit is 25% of the cap. Under the 'Rose Rule' it can be up to 30% if he meets award criteria such as All-NBA, MVP or Defensive Player of the Year in the required seasons.",
 analogy:"A raise that unlocks based on awards.",
 nums:[["Standard maximum","25% of cap"],["Rose Rule maximum","30% of cap"]],
 agent:"Write extensions with the 30% tier tied to the criteria, so an All-NBA season automatically raises the deal. Award voting is directly worth money to your client.",
 ex:"A third-year star signs a five-year extension 'up to 30%'. If he makes All-NBA the next season, the deal starts at 30% instead of 25%.",
 myth:["Every star rookie extension is 30%.","30% requires meeting award criteria."],
 keys:["Eligible after the third season","25% standard, 30% with awards","Awards like All-NBA, MVP or DPOY trigger it"],
 q:[
  {q:"The Rose Rule raises the rookie-extension max to:",o:["25%","30%","35%","40%"],a:1,w:"30%."},
  {q:"When can a first-rounder sign a rookie extension?",o:["After year 1","After year 2","After year 3","After year 4"],a:2,w:"After his third season."},
  {q:"True or false: Rose Rule eligibility depends on awards like All-NBA.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"The Rose Rule allows a rookie extension of up to ___% of the cap.",a:["30"]}
},
{
 id:"max-tiers", t:"Max contract tiers", cat:"Contracts", zone:"all",
 plain:"Maximum salary depends on years of service: 25% of the cap for 0–6 years, 30% for 7–9 years, 35% for 10+ years. A player can also get 105% of his previous salary if that's higher.",
 analogy:"A pay ceiling that rises with seniority.",
 nums:[["0–6 years","25% ≈ $41.2M"],["7–9 years","30% ≈ $49.5M"],["10+ years","35% ≈ $57.7M"]],
 agent:"When your client's years of service tick over to 7 or 10, his ceiling jumps. Timing free agency or an extension around that milestone can be worth millions a year.",
 ex:"A player with 6 years of service maxes out at about $41.2M. One more season gets him to the 30% tier, about $49.5M.",
 myth:["There's one max salary for everyone.","There are three tiers by years of service."],
 keys:["25% / 30% / 35% by years of service","Tiers at 0–6, 7–9, 10+","Or 105% of prior salary if higher"],
 q:[
  {q:"Max salary for a player with 8 years of service:",o:["25% of cap","30% of cap","35% of cap","Unlimited"],a:1,w:"7–9 years → 30%."},
  {q:"Max for 10+ years of service:",o:["25%","30%","35%","40%"],a:2,w:"35%."},
  {q:"True or false: a player can get 105% of his previous salary even if it's above his tier.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"Players with 10 or more years of service can earn up to ___% of the cap.",a:["35"]}
},
{
 id:"supermax", t:"The supermax (designated veteran)", cat:"Contracts", zone:"all",
 plain:"A player near the end of his seventh or eighth season can get 35% of the cap, normally reserved for 10-year veterans, if he's with his original team (or was traded while on his rookie deal) and meets award criteria: All-NBA in the prior season or two of the last three, or MVP or DPOY in the required seasons.",
 analogy:"Skipping the seniority line because your trophies speak for you.",
 nums:[["Eligibility","Coming off his 7th or 8th season (the exact service count differs for extensions vs. free agency)"],["Salary","35% of cap"]],
 agent:"Supermax eligibility only exists with the incumbent team, so it's a big reason stars stay. Track your client's award chances every season: one All-NBA selection can be worth $40M+ over the deal.",
 ex:"A seventh-year star makes All-NBA and can re-sign with his team at 35% instead of 30%.",
 myth:["Any team can offer a supermax.","Only the player's own team (with narrow trade exceptions) can."],
 keys:["Coming off a 7th or 8th season","35% of the cap","Award criteria and generally the original team"],
 q:[
  {q:"The supermax pays:",o:["25%","30%","35%","40%"],a:2,w:"35% of the cap."},
  {q:"Which team can offer a supermax?",o:["Any team","Generally only the player's own team","Only cap-space teams","Only tax teams"],a:1,w:"Generally the original team."},
  {q:"True or false: All-NBA selection can qualify a player.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"The supermax pays ___% of the cap.",a:["35"]}
},
{
 id:"65-game-rule", t:"The 65-game rule", cat:"Contracts", zone:"all",
 plain:"Since the 2023 CBA, players must play at least 65 games (generally 20+ minutes each, with limited exceptions) to be eligible for major awards like MVP, All-NBA and DPOY. Those awards drive supermax and Rose Rule money.",
 analogy:"You can't win the race if you don't run enough laps.",
 nums:[["Games required","65"],["Minutes per game counted","Generally 20+"]],
 agent:"Games played is now a contract issue. A client sitting late in the season can lose award eligibility and with it a supermax. Discuss rest plans with the team with that money in mind.",
 ex:"A star plays 63 games and is left off All-NBA. He loses supermax eligibility, a gap worth tens of millions over five years.",
 myth:["Awards only care about how good you were.","Games played now determines eligibility."],
 keys:["65 games for major awards","Games generally need 20+ minutes","Directly affects supermax and Rose Rule eligibility"],
 q:[
  {q:"How many games are required for major award eligibility?",o:["58","62","65","70"],a:2,w:"65."},
  {q:"Why does an agent care about the 65-game rule?",o:["It sets the minimum salary","Awards unlock supermax and Rose Rule money","It decides trade eligibility","It sets the tax"],a:1,w:"Award eligibility is contract money."},
  {q:"True or false: any appearance, even 2 minutes, counts toward the 65 games.",o:["True","False"],a:1,w:"Games generally need 20+ minutes, with limited exceptions."}
 ],
 cloze:{s:"Players need ___ games to qualify for major awards.",a:["65","sixty-five"]}
},
{
 id:"rfa-qo", t:"Restricted free agency and the qualifying offer", cat:"Free agency", zone:"all",
 plain:"When a first-round pick's rookie deal ends (or certain early-career veterans' deals end), his team can make him a restricted free agent by extending a qualifying offer, a one-year offer at a set amount. Other teams can sign him to an offer sheet (at least two seasons), and his team has two days to match it. If he accepts the qualifying offer, he plays one year and becomes an unrestricted free agent.",
 analogy:"His current team holds the right of first refusal.",
 nums:[["Qualifying offer","Set amount, based on draft slot and playing-time criteria"],["Matching window","2 days"]],
 agent:"Accepting the qualifying offer is the bet-on-yourself move: less money now, unrestricted next summer. Offer sheets only work if the other team has room or an exception and can wait out the two-day matching window.",
 ex:"A fourth-year forward gets a qualifying offer. A cap-space team signs him to a four-year offer sheet. His team matches within the window.",
 myth:["Restricted free agents can't talk to other teams.","They can sign offer sheets. The original team can only match."],
 keys:["Qualifying offer makes the player restricted","Other teams sign offer sheets; original team can match","Accepting the QO leads to unrestricted free agency next year"],
 q:[
  {q:"What makes a player a restricted free agent?",o:["His age","His team's qualifying offer","Bird rights","The league office"],a:1,w:"The qualifying offer."},
  {q:"If he signs the qualifying offer, next summer he is:",o:["Restricted again","Unrestricted","Retired","Under team control for 2 years"],a:1,w:"Unrestricted."},
  {q:"True or false: restricted free agents can sign offer sheets with other teams.",o:["True","False"],a:0,w:"Yes. The original team can match."}
 ],
 cloze:{s:"A team makes its player a restricted free agent by extending a ___ offer.",a:["qualifying"]}
},
{
 id:"arenas-provision", t:"The Arenas provision", cat:"Free agency", zone:"all",
 plain:"For restricted free agents with 1 or 2 years of service, an outside offer sheet can't pay more than the non-taxpayer mid-level in its first two years. Year three can jump much higher. A signing team with cap room can carry the deal at its average salary, but an original team that matches without room is stuck with the real, backloaded salaries.",
 analogy:"A protection that limits the first years of an offer, but allows a big jump in year three.",
 nums:[["Applies to","RFAs with 1–2 years of service"],["Years 1–2 limit","Non-taxpayer mid-level amount"]],
 agent:"A big year-three jump in an offer sheet can make matching too expensive for the original team. Use it to pry a young client loose, or to push the incumbent team to pay more now.",
 ex:"A second-year undrafted player gets an offer sheet at the mid-level for two years, then a big jump in year three. If his team matches, it carries that year-three jump on its books and in the luxury tax.",
 myth:["Offer sheets can be any shape.","For 1–2-year players, the first two years are limited."],
 keys:["RFAs with 1–2 years of service","Years 1–2 capped at the non-taxpayer mid-level","Year three can jump"],
 q:[
  {q:"The Arenas provision applies to RFAs with:",o:["0 years","1–2 years","4 years","Any service"],a:1,w:"1–2 years of service."},
  {q:"In years 1–2, an offer sheet under it is limited to:",o:["The minimum","The non-taxpayer mid-level","The max","No limit"],a:1,w:"The non-taxpayer mid-level."},
  {q:"True or false: an offer sheet's third year can be much bigger than the first two.",o:["True","False"],a:0,w:"That's the poison pill."}
 ],
 cloze:{s:"Under the Arenas provision, year ___ of the offer sheet can jump much higher.",a:["3","three"]}
},
{
 id:"extensions", t:"Veteran extensions", cat:"Contracts", zone:"all",
 plain:"A veteran can generally extend his deal two years after signing it (three years for a five-year deal). Under the 2023 CBA, the first new season can be up to 140% of his current salary (or of the estimated average salary). An extension can run up to five years including the current season, or six for a designated (supermax) veteran.",
 analogy:"Renewing a lease early, with a limit on how much rent can jump.",
 nums:[["Earliest","Two years after signing (three for five-year deals)"],["First new season","Up to 140% of current salary"],["Total length","5 years incl. current season (6 designated)"]],
 agent:"Compare the extension limit against what your client could get in free agency. If he's underpaid, the 140% limit may make free agency worth more than an extension.",
 ex:"A player earning $20M is extension-eligible. The first new season can be up to $28M (140%). If his market is $35M, free agency may be better.",
 myth:["Players can extend any time for any amount.","There's a timing rule and a raise limit."],
 keys:["Eligible two years after signing","First new season up to 140%","Up to five total years including this season (six designated)"],
 q:[
  {q:"Under the 2023 CBA, an extension's first new season can be up to:",o:["105%","120%","140%","175%"],a:2,w:"140%."},
  {q:"Earliest a veteran can extend:",o:["Immediately","One year after signing","Two years after signing","Only in the final year"],a:2,w:"Two years."},
  {q:"True or false: an underpaid player may get more in free agency than an extension allows.",o:["True","False"],a:0,w:"The 140% limit can sit below his market."}
 ],
 cloze:{s:"Extensions allow a first-season raise of up to ___% of current salary.",a:["140"]}
},
{
 id:"trade-matching", t:"Trade salary matching", cat:"Trades", zone:"all",
 plain:"A team under the cap can take on salary up to its room. An over-the-cap team must match salaries. Below the first apron, the rules are forgiving: a team can take back more than it sends, on a sliding scale that's most generous for small salaries. Above the first apron it can't take back more than it sends out. Above the second apron, the same 100% limit applies and it also can't combine contracts.",
 analogy:"An exchange counter: the more a team spends, the closer to even every trade has to be.",
 nums:[["Below first apron","Sliding scale, more room on small salaries"],["Above first apron","100%"],["Above second apron","100%, no aggregation"]],
 agent:"Your client's salary size affects how easily he's traded. Mid-size contracts are the easiest matching pieces, so those clients get moved most.",
 ex:"A second-apron team wants a $20M player but has only $12M and $9M contracts. It can't combine them, so the trade won't work.",
 myth:["Trades just need equal talent.","They need legal salary matching."],
 keys:["Under-cap teams absorb into room","Below the first apron: sliding scale","100% above the first apron; add no aggregation above the second"],
 q:[
  {q:"Above the first apron, a team can take back:",o:["100%","110%","125%","200%"],a:0,w:"100%. Taking back more triggers a first-apron hard cap."},
  {q:"A second-apron team wants to combine two salaries to match one player. Allowed?",o:["Yes","No"],a:1,w:"No aggregation above the second apron."},
  {q:"True or false: an under-cap team can absorb salary into its room.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"Above the second apron, teams can take back ___% of outgoing salary.",a:["100"]}
},
{
 id:"tpe", t:"Traded player exceptions", cat:"Trades", zone:"cap",
 plain:"When an over-the-cap team sends out more salary than it takes back, it gets a traded player exception (TPE) roughly equal to the difference. For a year, it can use the TPE to absorb a player without sending salary back. A TPE can't be combined with other salaries.",
 analogy:"Store credit from returning something more expensive than what you bought.",
 nums:[["Lasts","1 year"],["Size","About the salary difference"]],
 agent:"Teams with a big TPE are easy landing spots for a client whose team wants to shed salary. Track who has one.",
 ex:"A team sends a $15M player to a cap-space team for a draft pick. It gets a $15M TPE to absorb a player later.",
 myth:["A TPE is cap space.","It's an exception for absorbing salary; the team stays over the cap."],
 keys:["Created by sending out more salary than coming back","Lasts one year","Can't be combined with other salaries"],
 q:[
  {q:"A TPE is created when a team:",o:["Signs a free agent","Sends out more salary than it takes back","Drafts a player","Waives a player"],a:1,w:"Salary out > salary in."},
  {q:"How long does a TPE last?",o:["Until the deadline","1 year","2 years","Forever"],a:1,w:"One year."},
  {q:"True or false: a TPE can be combined with a player's salary to absorb a bigger contract.",o:["True","False"],a:1,w:"It can't be combined."}
 ],
 cloze:{s:"A traded player exception lasts ___ year.",a:["1","one"]}
},
{
 id:"sign-and-trade", t:"Sign-and-trade", cat:"Trades", zone:"a1",
 plain:"A free agent re-signs with his old team and is immediately traded to a new one. The contract must be three to four years (only the first year has to be fully guaranteed), it has to happen before the regular season starts, and the receiving team is hard-capped at the first apron. It lets a player join a team that has no cap room for him.",
 analogy:"Using the old team's door to get into the new team's building.",
 nums:[["Length","3–4 years"],["Receiving team","Hard-capped at first apron"]],
 agent:"A sign-and-trade gets your client to his preferred team when it has no room. The old team usually wants assets for it, so it takes negotiating on all three sides.",
 ex:"A free agent wants to join a contender with no room. His old team signs him to a four-year deal and trades him for a pick. The contender is now hard-capped at the first apron.",
 myth:["Any team can receive a sign-and-trade.","Receiving teams must stay below the first apron."],
 keys:["Re-sign then trade immediately","3–4 years","Receiving team hard-capped at first apron"],
 q:[
  {q:"A sign-and-trade contract must be:",o:["1 year","2 years","3–4 years","5 years"],a:2,w:"3–4 years."},
  {q:"The receiving team becomes hard-capped at:",o:["The cap","The tax","The first apron","The second apron"],a:2,w:"The first apron."},
  {q:"True or false: a second-apron team can receive a sign-and-trade player.",o:["True","False"],a:1,w:"It would have to stay below the first apron."}
 ],
 cloze:{s:"The team receiving a sign-and-trade is hard-capped at the ___ apron.",a:["first","1st"]}
},
{
 id:"waivers-stretch", t:"Waivers, buyouts and the stretch", cat:"Roster moves", zone:"all",
 plain:"A waived player sits on waivers for 48 hours, and any team can claim him and take on his contract. If no one claims him, the old team still owes the guaranteed money. A buyout is a negotiated waiver where the player gives up some salary. The stretch provision lets a team spread the dead money over twice the remaining years plus one, within a CBA limit.",
 analogy:"Cutting someone but still paying their remaining lease, and in a buyout, negotiating it down.",
 nums:[["Waiver period","48 hours"],["Stretch","2 × remaining years + 1"]],
 agent:"In a buyout, the money your client gives back is often recovered on his next deal. Set-off rules also reduce what the old team owes once he signs elsewhere. Know which contenders can sign him; first-apron teams may not be able to.",
 ex:"A team waives a player with 2 years and $20M left and stretches it. It pays about $4M a year over 5 years on its cap.",
 myth:["A waived player's salary disappears.","Guaranteed money is still owed unless someone claims him."],
 keys:["48 hours on waivers; claiming team takes the contract","Buyout = negotiated waiver","Stretch: 2× remaining years + 1"],
 q:[
  {q:"How long does a player sit on waivers?",o:["24 hours","48 hours","7 days","Until the deadline"],a:1,w:"48 hours."},
  {q:"A player with 2 years left is stretched. Dead money spreads over:",o:["2 years","3 years","4 years","5 years"],a:3,w:"2 × 2 + 1 = 5."},
  {q:"True or false: a team that claims a waived player takes on his contract.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"Stretched salary is spread over twice the remaining years plus ___.",a:["1","one"]}
},
{
 id:"options-kickers", t:"Options and trade kickers", cat:"Contracts", zone:"all",
 plain:"A player option lets the player choose whether to play the final year. A team option lets the team choose. An early termination option lets the player end the deal early. A trade kicker pays the player a bonus (up to 15% of remaining value) if he's traded.",
 analogy:"Exit doors and a moving bonus.",
 nums:[["Trade kicker","Up to 15% of remaining value"]],
 agent:"A player option gives your client control: opt out if his market rises, opt in if it drops. A trade kicker makes him more expensive to trade and pays him if he's moved.",
 ex:"A player with a $25M player option has a great season. He opts out and signs a bigger long-term deal.",
 myth:["Options always favor the team.","Player options favor the player."],
 keys:["Player options belong to the player; team options to the team","ETOs let players end deals early","Trade kickers up to 15%"],
 q:[
  {q:"Who decides a player option?",o:["The team","The player","The league","The agent alone"],a:1,w:"The player."},
  {q:"Trade kickers can be up to:",o:["5%","10%","15%","25%"],a:2,w:"15%."},
  {q:"True or false: a team option gives the team the decision.",o:["True","False"],a:0,w:"Yes."}
 ],
 cloze:{s:"A trade kicker can be up to ___% of remaining value.",a:["15"]}
},
{
 id:"incentives", t:"Likely and unlikely incentives", cat:"Contracts", zone:"all",
 plain:"Contract bonuses are labeled likely or unlikely based mostly on the player's previous season. Likely bonuses count against the cap now. Unlikely ones don't, though earned bonuses count toward tax and apron totals. Incentives are capped at a share of base salary.",
 analogy:"Bonuses the team budgets for versus bonuses it doesn't expect to pay.",
 nums:[["Classification","Based mostly on the prior season"]],
 agent:"Unlikely bonuses let a team pay your client more without the full cap charge. Write them around stats he's likely to beat.",
 ex:"A player who played 40 games gets a bonus for 65 games. It's unlikely, so it doesn't count against the cap now.",
 myth:["All bonuses count on the cap.","Only likely ones do."],
 keys:["Likely vs unlikely based on the prior season","Likely count on the cap","Unlikely don't, though earned ones hit tax totals"],
 q:[
  {q:"Which incentives count against the cap?",o:["Likely","Unlikely","Both","Neither"],a:0,w:"Likely."},
  {q:"Incentives are classified mostly by:",o:["The team's record","The player's prior season","The agent","The league's choice"],a:1,w:"The prior season."},
  {q:"True or false: an earned unlikely bonus counts toward tax totals.",o:["True","False"],a:0,w:"Earned bonuses do."}
 ],
 cloze:{s:"___ incentives count against the cap now.",a:["likely","Likely"]}
},
{
 id:"agent-rules", t:"Agent fees and NBPA certification", cat:"Agent's desk", zone:"all",
 plain:"NBA agents must be certified by the NBPA, which includes passing its written exam and meeting its application requirements. The NBPA caps an agent's fee on playing contracts at 4% of the compensation negotiated, and at 2% when the player signs for the minimum. Marketing and endorsement fees aren't covered by that cap and are often higher.",
 analogy:"A license to practice, with a fee cap on the core job.",
 nums:[["Fee cap on NBA contracts","4%"],["Fee cap on minimum deals","2%"]],
 agent:"Many agents charge under 4% to compete. Your margin often comes from marketing and NIL, so build both sides of the business.",
 ex:"On a 4-year, $100M deal, a 4% fee is $4M. Many agents negotiate lower to win clients.",
 myth:["Agents can charge whatever they want on NBA contracts.","The NBPA caps it at 4%."],
 keys:["NBPA certification and exam required","4% cap on playing-contract fees","Marketing fees are separate"],
 q:[
  {q:"The NBPA cap on agent fees for NBA contracts is:",o:["2%","3%","4%","10%"],a:2,w:"4%."},
  {q:"Who certifies NBA agents?",o:["The NBA","The NBPA","Each team","The NCAA"],a:1,w:"The NBPA."},
  {q:"True or false: the 4% cap applies to marketing deals too.",o:["True","False"],a:1,w:"Marketing fees aren't covered."}
 ],
 cloze:{s:"The NBPA caps agent fees on playing contracts at ___%.",a:["4","four"]}
}
  ]
};
