#!/usr/bin/env python3
"""Validate lesson JSON files against plan/schema.md. Usage: python3 plan/validate.py content/day-01.json [...]  (or no args = all)"""
import json, sys, glob, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
curr = {c["id"]: c for c in json.load(open(os.path.join(ROOT, "plan", "curriculum.json"))) if c.get("type") == "lesson"}
files = sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT, "content", "day-*.json")))
bad = 0
def words(s): return len(str(s).split())
for f in files:
    errs = []
    try:
        L = json.load(open(f))
    except Exception as e:
        print(f"FAIL {f}: invalid JSON: {e}"); bad += 1; continue
    req = ["id","day","week","unit","title","level","sources","hook","tldr","chunks","analogy","numbers","example","agentAngle","myth","keys","quiz","cloze","flash","interactive","related"]
    for k in req:
        if k not in L: errs.append(f"missing {k}")
    if errs: print(f"FAIL {f}: {errs}"); bad += 1; continue
    c = curr.get(L["id"])
    if not c: errs.append("id not in curriculum")
    elif c["day"] != L["day"]: errs.append(f"day {L['day']} != curriculum {c['day']}")
    if not L["sources"] or not all(str(s).startswith("https://cbaguide.com") for s in L["sources"]): errs.append("sources must be cbaguide.com URLs")
    if L["level"] not in ("refresh","core","advanced","expert"): errs.append("bad level")
    if words(L["tldr"]) > 22: errs.append("tldr too long")
    if words(L["hook"]) > 28: errs.append("hook too long")
    if not (2 <= len(L["chunks"]) <= 4): errs.append("chunks must be 2-4")
    for ch in L["chunks"]:
        if not ch.get("h") or not ch.get("body"): errs.append("chunk needs h/body")
        elif words(ch["body"]) > 70: errs.append(f"chunk too long: {ch['h']}")
    if words(L["example"]) > 95: errs.append("example too long")
    if not (isinstance(L["myth"], list) and len(L["myth"]) == 2): errs.append("myth must be [myth, fact]")
    if len(L["keys"]) != 3: errs.append("keys must be 3")
    if len(L["quiz"]) != 5: errs.append("quiz must be 5")
    idx = []
    for i, q in enumerate(L["quiz"]):
        if q.get("type") not in ("mcq","tf"): errs.append(f"quiz {i} type")
        o = q.get("o", [])
        if q.get("type") == "tf" and o != ["True","False"]: errs.append(f"quiz {i} tf options must be ['True','False']")
        if q.get("type") == "mcq" and len(o) != 4: errs.append(f"quiz {i} mcq needs 4 options")
        if not isinstance(q.get("a"), int) or not (0 <= q["a"] < len(o)): errs.append(f"quiz {i} bad answer index")
        if not q.get("q") or not q.get("w"): errs.append(f"quiz {i} needs q and w")
        if q.get("type") == "mcq": idx.append(q.get("a"))
    if len(idx) >= 3 and len(set(idx)) == 1: errs.append("mcq answers all at the same index")
    cz = L["cloze"]
    if "___" not in cz.get("s",""): errs.append("cloze needs ___")
    if not cz.get("a"): errs.append("cloze needs answers")
    if len(L["flash"]) != 3: errs.append("flash must be 3")
    it = L["interactive"]; k = it.get("kind")
    if k == "sort":
        if not (2 <= len(it.get("buckets",[])) <= 4) or not (4 <= len(it.get("items",[])) <= 8): errs.append("sort sizes")
        if any(not isinstance(x.get("b"), int) or x["b"] >= len(it["buckets"]) for x in it.get("items",[])): errs.append("sort bucket index")
    elif k == "order":
        if not (3 <= len(it.get("steps",[])) <= 7): errs.append("order needs 3-7 steps")
    elif k == "scenario":
        if not it.get("setup") or len(it.get("o",[])) < 3 or not isinstance(it.get("a"), int) or it["a"] >= len(it["o"]): errs.append("scenario fields")
    elif k == "calc":
        if not isinstance(it.get("answer"), (int,float)) or not isinstance(it.get("tolerance"), (int,float)) or not it.get("w"): errs.append("calc fields")
    elif k == "match":
        if not (4 <= len(it.get("pairs",[])) <= 6): errs.append("match needs 4-6 pairs")
    else: errs.append(f"interactive kind {k}")
    if not it.get("prompt") and k in ("sort","order","match"): errs.append("interactive needs prompt")
    if not it.get("q") and k in ("scenario","calc"): errs.append("interactive needs q")
    for n in L["numbers"]:
        if len(n) != 3: errs.append("numbers rows must be [label,value,season]")
    if errs: print(f"FAIL {os.path.basename(f)}: " + "; ".join(errs)); bad += 1
    else: print(f"ok   {os.path.basename(f)}")
print(f"\n{len(files)-bad}/{len(files)} valid")
sys.exit(1 if bad else 0)
