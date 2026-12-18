"""catalog.json에 있는 모든 저장소의 깃허브 스타, 포크, 최근 업데이트 날짜를 가져와 data/stats.json에 저장합니다.
GITHUB_TOKEN 환경변수가 있으면 사용합니다(없으면 시간당 60회 제한)."""
import json, os, urllib.request, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
cat = json.loads((root / "data/catalog.json").read_text())
path = root / "data/stats.json"
stats = json.loads(path.read_text()) if path.exists() else {}
headers = {"User-Agent": "skill-digest"}
if os.environ.get("GITHUB_TOKEN"):
    headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
for item in cat["items"].values():
    repo = item.get("repo")
    if not repo:
        continue
    try:
        d = json.load(urllib.request.urlopen(urllib.request.Request("https://api.github.com/repos/" + repo, headers=headers)))
        stats[repo] = dict(stars=d["stargazers_count"], forks=d["forks_count"], pushed=d["pushed_at"][:10],
                           created=d["created_at"][:10], desc=d["description"],
                           lic=(d.get("license") or {}).get("spdx_id"), archived=d["archived"], full=d["full_name"])
        print("ok", repo, stats[repo]["stars"])
    except Exception as e:
        print("실패", repo, e)
path.write_text(json.dumps(stats, ensure_ascii=False, indent=1))
