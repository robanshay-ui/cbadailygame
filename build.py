#!/usr/bin/env python3
"""Compile plan/curriculum.json + content/day-*.json + plan/amounts.json into data.js"""
import json, glob, os, re
R = os.path.dirname(os.path.abspath(__file__))
curr = json.load(open(f"{R}/plan/curriculum.json"))
am = json.load(open(f"{R}/plan/amounts.json"))
lessons = {}
for f in sorted(glob.glob(f"{R}/content/day-*.json")):
    L = json.load(open(f)); lessons[L["id"]] = L
bracket = 6.064
for o in am.get("otherAmounts", []):
    if "bracket" in o.get("label", "").lower():
        m = re.search(r"[\d,]+", str(o.get("value", "")).replace("$", ""))
        if m: bracket = int(m.group().replace(",", "")) / 1e6
slim = [{k: c.get(k) for k in ("day", "week", "unit", "type", "id", "title", "level", "covers") if k in c} for c in curr]
data = {"curriculum": slim, "lessons": lessons, "amounts": am["amounts"], "taxBracket": bracket, "season": am.get("season")}
js = "window.DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/") + ";\n"
open(f"{R}/data.js", "w").write(js)
print(f"data.js: {len(lessons)} lessons, {len(curr)} days, bracket {bracket}, {len(js)//1024} KB")
