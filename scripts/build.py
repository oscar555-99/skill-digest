"""data/catalog.json과 data/stats.json으로 점수를 계산해 docs/data.js를 만듭니다.
점수 = Claude 평가(fit) 50% + 실사용 신호(스타) 30% + 관리 상태(최근 업데이트) 20%
- 한국 전용 스킬의 실사용 신호는 한국 전용 스킬끼리 비교합니다(시장 크기가 달라서).
- cross 표시된 추천(다른 용도 스킬의 활용법)은 순위와 따로 정렬합니다."""
import json, math, pathlib, datetime
root = pathlib.Path(__file__).resolve().parent.parent
cat = json.loads((root / "data/catalog.json").read_text())
stats = json.loads((root / "data/stats.json").read_text())
installed_path = root / "data/installed.json"
installed = set(json.loads(installed_path.read_text())["items"]) if installed_path.exists() else set()
today = datetime.date.fromisoformat(cat["updated"])

def usage_score(stars):
    return min(100, round(math.log10(stars + 1) / math.log10(400000) * 100))

def maint_score(pushed):
    days = (today - datetime.date.fromisoformat(pushed)).days
    if days <= 30: return 100
    if days <= 90: return 70
    if days <= 180: return 40
    return 15

def is_korean(it):
    return it.get("korea") == "한국 전용"

korean_max = max([stats[it["repo"]]["stars"] for it in cat["items"].values()
                  if is_korean(it) and it.get("repo") in stats] or [1])

items = {}
for iid, it in cat["items"].items():
    st = stats.get(it.get("repo") or "", {})
    out = dict(it, id=iid)
    if st and "stars" in st:
        out.update(stars=st["stars"], pushed=st["pushed"], created=st["created"], license=st.get("lic"))
        if is_korean(it):
            out["usage"] = round(math.log10(st["stars"] + 1) / math.log10(korean_max + 1) * 100)
            out["usage_note"] = "한국 전용 스킬끼리 비교"
        else:
            out["usage"] = usage_score(st["stars"])
        out["maint"] = maint_score(st["pushed"])
        out["new"] = (today - datetime.date.fromisoformat(st["created"])).days <= 30
    else:
        out["usage"] = it.get("usage_override", 50)
        out["maint"] = 70
        out["new"] = False
    out["url"] = it.get("url") or "https://github.com/" + it["repo"]
    items[iid] = out

rising = {p["item"] for c in cat["categories"] if c["id"] == "hot" for s in c["subs"] for p in s["picks"]}
for iid in rising:
    items[iid]["rising"] = True

for c in cat["categories"]:
    for s in c["subs"]:
        for p in s["picks"]:
            it = items[p["item"]]
            p["score"] = round(0.5 * p["fit"] + 0.3 * it["usage"] + 0.2 * it["maint"])
        if c["id"] != "hot":
            s["picks"].sort(key=lambda p: (bool(p.get("cross")), -p["score"], -p["fit"]))

# 운영자(나)의 설치 상태와 피드백. 페이지는 운영자 모드로 연 브라우저에서만 이걸 표시한다.
owner = dict(installed=sorted(installed), feedback=cat.get("owner_feedback", {}))
data = dict(updated=cat["updated"], items=items, categories=cat["categories"], issues=cat["issues"], owner=owner)
(root / "docs/data.js").write_text("window.SKILL_DATA = " + json.dumps(data, ensure_ascii=False) + ";\n")
for c in cat["categories"]:
    for s in c["subs"]:
        print(c["name"], "/", s["name"], ":", ", ".join(f'{p["item"]}({p["score"]})' for p in s["picks"]))
