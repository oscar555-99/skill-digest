"""내 컴퓨터에 실제로 설치된 스킬, 플러그인, MCP를 찾아서 data/installed.json에 저장합니다.

이 스크립트는 내 맥에서 실행해야 합니다(클라우드 예약 작업은 내 컴퓨터를 볼 수 없어서).
찾는 곳:
  - Claude Code 플러그인: ~/.claude/plugins/installed_plugins.json
  - 따로 복사한 스킬 폴더: ~/.claude/skills/, ~/.agents/skills/
  - 사용자 범위 MCP 서버: ~/.claude.json 의 mcpServers
저장하는 것은 카탈로그에 있는 스킬의 id 목록과 날짜뿐입니다(설치 경로 등 개인 정보는 저장하지 않음).
"""
import datetime
import json
import pathlib
import re

root = pathlib.Path(__file__).resolve().parent.parent
home = pathlib.Path.home()
catalog = json.loads((root / "data/catalog.json").read_text())


def load(path):
    try:
        return json.loads(pathlib.Path(path).read_text())
    except (OSError, ValueError):
        return {}


def repo_of(url_or_repo):
    m = re.search(r"github\.com[/:]([^/]+/[^/.]+)", url_or_repo or "")
    return (m.group(1) if m else url_or_repo or "").lower()


found_repos, found_names = set(), set()

# 1. 플러그인: 이름@마켓플레이스 → 마켓플레이스의 marketplace.json에서 원본 저장소를 찾음
plugins = load(home / ".claude/plugins/installed_plugins.json").get("plugins", {})
markets = load(home / ".claude/plugins/known_marketplaces.json")
for key in plugins:
    name, _, market = key.partition("@")
    found_names.add(name.lower())
    mk = markets.get(market, {})
    mk_repo = (mk.get("source") or {}).get("repo", "")
    manifest = load(pathlib.Path(mk.get("installLocation", "/nonexistent")) / ".claude-plugin/marketplace.json")
    entry = next((p for p in manifest.get("plugins", []) if p.get("name") == name), None)
    src = (entry or {}).get("source")
    if isinstance(src, dict):
        found_repos.add(repo_of(src.get("repo") or src.get("url") or mk_repo))
    else:  # "./" 같은 상대 경로면 마켓플레이스 저장소 자체
        found_repos.add(repo_of(mk_repo))

# 2. 스킬 폴더
for d in [home / ".claude/skills", home / ".agents/skills"]:
    if d.is_dir():
        found_names.update(p.name.lower() for p in d.iterdir() if p.is_dir())

# 3. MCP 서버
found_names.update(k.lower() for k in (load(home / ".claude.json").get("mcpServers") or {}))

installed = []
for iid, it in catalog["items"].items():
    keys = {iid.lower(), it["name"].lower()} | {k.lower() for k in it.get("match", [])}
    if it.get("repo"):
        keys.add(it["repo"].split("/")[1].lower())
    if (it.get("repo") or "").lower() in found_repos or keys & found_names:
        installed.append(iid)

out = {"scanned": datetime.date.today().isoformat(), "items": sorted(installed)}
(root / "data/installed.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n")
print("설치된 스킬:", ", ".join(out["items"]) or "(없음)")
