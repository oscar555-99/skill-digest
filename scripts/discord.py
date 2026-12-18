"""디스코드 봇으로 주간 호를 보내고, 카드에 달린 👍/👎 반응을 읽어 옵니다.

환경변수
  DISCORD_BOT_TOKEN   디스코드 봇 토큰. 내 맥에서는 .env에 있음.
                      클라우드 예약 작업에서는 비워 둠: 환경의 "Network secrets"가 discord.com 요청에
                      Authorization: Bot <토큰> 헤더를 붙여 주므로 토큰이 세션 안에 들어오지 않음.
  DISCORD_CHANNEL_ID  알림 채널 ID (기본값: 스킬 알림 서버의 #스킬-소식)
  SITE_URL            추천서 웹페이지 주소 (기본값: https://oscar555-99.github.io/skill-digest/)

사용법
  python3 scripts/discord.py send [--dry-run]   최신 호를 채널에 보냄 (이미 보낸 호는 건너뜀)
  python3 scripts/discord.py reactions          보낸 카드들의 👍/👎를 읽어 data/catalog.json의 owner_feedback에 반영
  python3 scripts/discord.py check              토큰과 채널이 제대로 설정됐는지 확인
"""
import json
import os
import pathlib
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
LOG = ROOT / "data/discord_log.json"
API = "https://discord.com/api/v10"
LIKE, DISLIKE = "👍", "👎"
DEFAULT_CHANNEL = "1583320000414879824"
DEFAULT_SITE = "https://oscar555-99.github.io/skill-digest/"
COLORS = {"top": 0x2563EB, "job": 0xDC2626, "news": 0x0E7490, "gem": 0x6D28D9}


def env(name):
    v = os.environ.get(name, "").strip()
    if not v:
        sys.exit(f"환경변수 {name} 가 없어요.")
    return v


def channel():
    return os.environ.get("DISCORD_CHANNEL_ID", "").strip() or DEFAULT_CHANNEL


def call(method, path, body=None):
    headers = {"Content-Type": "application/json", "User-Agent": "DiscordBot (https://github.com, 1.0)"}
    token = os.environ.get("DISCORD_BOT_TOKEN", "").strip()
    if token:  # 없으면 클라우드 환경의 Network secret이 헤더를 붙여 줌
        headers["Authorization"] = "Bot " + token
    req = urllib.request.Request(API + path, method=method, headers=headers,
                                 data=json.dumps(body).encode() if body is not None else None)
    for _ in range(5):
        try:
            with urllib.request.urlopen(req) as r:
                time.sleep(0.4)
                raw = r.read()
                return json.loads(raw) if raw else None
        except urllib.error.HTTPError as e:
            if e.code == 429:
                time.sleep(float(json.loads(e.read() or b"{}").get("retry_after", 2)) + 0.2)
                continue
            if e.code == 401:
                sys.exit("디스코드가 401(인증 실패)을 돌려줬어요. 맥에서는 .env의 토큰을, 클라우드에서는 환경의 Network secrets(discord.com, Authorization, 접두어 'Bot ')를 확인하세요.")
            sys.exit(f"디스코드 API 오류 {e.code} ({method} {path}): {e.read().decode(errors='replace')[:300]}")
    sys.exit("디스코드가 계속 너무 많은 요청이라고 해요. 잠시 뒤에 다시 실행하세요.")


def load_data():
    data = json.loads((ROOT / "docs/data.js").read_text().split("=", 1)[1].rstrip().rstrip(";"))
    return data


def item_link(site, data, item_id):
    best = None
    for c in data["categories"]:
        for s in c["subs"]:
            for p in s["picks"]:
                if p["item"] == item_id and (best is None or (best[2].get("cross") and not p.get("cross")) or p["score"] > best[2]["score"]):
                    best = (c["id"], s["id"], p)
    # ?me=1: 디스코드는 나만 보는 채널이라, 여기서 링크를 열면 그 브라우저가 자동으로 운영자 모드가 됨
    return f"{site}?me=1#/c/{best[0]}/{best[1]}/{item_id}" if best else site + "?me=1"


def embed(site, data, item_id, kind, label, text):
    it = data["items"][item_id]
    fields = []
    if it.get("stars") is not None:
        fields.append({"name": "⭐ 스타", "value": f"{it['stars']:,}", "inline": True})
    fields.append({"name": "유형", "value": {"skill": "스킬", "plugin": "플러그인", "mcp": "MCP"}[it["type"]], "inline": True})
    fields.append({"name": "설정", "value": it["setup"], "inline": True})
    situ = it.get("situations") or []
    desc = f"**{label}**\n{text}"
    if situ:
        desc += f"\n\n💭 _“{situ[0]}”_"
    return {
        "title": it["name"],
        "url": item_link(site, data, item_id),
        "description": desc[:4000],
        "color": COLORS[kind],
        "fields": fields,
        "footer": {"text": "마음에 들거나 써 볼 만하면 👍 · 별로면 👎 (봇이 미리 단 1개는 누르기 쉽게 하려는 것)"},
    }


def build_messages(site, data, issue):
    msgs = [{"content": f"📬 **{issue['date']} 주간 AI 스킬 소식**\n{issue['title']}\n{issue['intro']}\n전체 보기: {site}?me=1", "item": None}]
    for i, iid in enumerate(issue["top"], 1):
        msgs.append({"item": iid, "embeds": [embed(site, data, iid, "top", f"🔥 이번 주 TOP {i}", data["items"][iid]["oneline"])]})
    jp = issue["jobpick"]
    msgs.append({"item": jp["item"], "embeds": [embed(site, data, jp["item"], "job", "🎯 이번 주 취준생 픽", jp["why"])]})
    for n in issue.get("news", []):
        msgs.append({"item": n["item"], "embeds": [embed(site, data, n["item"], "news", "📰 새 소식", n["text"])]})
    if issue.get("gem"):
        g = issue["gem"]
        msgs.append({"item": g["item"], "embeds": [embed(site, data, g["item"], "gem", "💎 숨은 명작", g["why"])]})
    return msgs


def send(dry):
    data = load_data()
    issue = data["issues"][0]
    site = (os.environ.get("SITE_URL", "").strip() or DEFAULT_SITE).rstrip("/") + "/"
    log = json.loads(LOG.read_text()) if LOG.exists() else {}
    if issue["date"] in log and not dry:
        print(f"{issue['date']} 호는 이미 보냈어요. 건너뜁니다.")
        return
    msgs = build_messages(site, data, issue)
    if dry:
        print(json.dumps([{k: v for k, v in m.items() if k != "item"} for m in msgs], ensure_ascii=False, indent=1))
        return
    cid = channel()
    sent = []
    for m in msgs:
        body = {k: v for k, v in m.items() if k != "item"}
        r = call("POST", f"/channels/{cid}/messages", body)
        if m["item"]:
            for e in (LIKE, DISLIKE):
                call("PUT", f"/channels/{cid}/messages/{r['id']}/reactions/{urllib.parse.quote(e)}/@me")
            sent.append({"message_id": r["id"], "item": m["item"]})
    log[issue["date"]] = sent
    LOG.write_text(json.dumps(log, ensure_ascii=False, indent=1) + "\n")
    print(f"{issue['date']} 호를 보냈어요: 카드 {len(sent)}개")


def reactions():
    if not LOG.exists():
        print("아직 보낸 메시지가 없어요.")
        return
    cid = channel()
    me = call("GET", "/users/@me")["id"]
    log = json.loads(LOG.read_text())
    votes = {}
    for date in sorted(log):  # 오래된 호부터 읽어서, 최근 반응이 덮어쓰게 함
        for m in log[date]:
            got = {}
            for e in (LIKE, DISLIKE):
                users = call("GET", f"/channels/{cid}/messages/{m['message_id']}/reactions/{urllib.parse.quote(e)}?limit=100")
                got[e] = any(u["id"] != me for u in users or [])
            if got[LIKE] and not got[DISLIKE]:
                votes[m["item"]] = "like"
            elif got[DISLIKE] and not got[LIKE]:
                votes[m["item"]] = "dislike"
    path = ROOT / "data/catalog.json"
    cat = json.loads(path.read_text())
    cat.setdefault("owner_feedback", {}).update(votes)
    path.write_text(json.dumps(cat, ensure_ascii=False, indent=1) + "\n")
    print("반영한 반응:", votes or "(없음)")


def check():
    me = call("GET", "/users/@me")
    ch = call("GET", f"/channels/{channel()}")
    print(f"봇 '{me['username']}' 연결 확인, 채널 '#{ch.get('name')}' 접근 가능")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "send":
        send("--dry-run" in sys.argv)
    elif cmd == "reactions":
        reactions()
    elif cmd == "check":
        check()
    else:
        print(__doc__)
