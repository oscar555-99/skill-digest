# 주간 AI 스킬 추천서

깃허브의 AI 스킬(스킬, 플러그인, MCP)을 골라 한국어로 소개하는 개인용 추천서. 취준생 칸이 따로 있다.

## 구조

| 경로 | 내용 |
|---|---|
| `data/catalog.json` | 스킬 정보, 카테고리별 추천과 이유, 주간 호. 매주 Claude가 고치는 파일 |
| `data/stats.json` | 깃허브 스타, 최근 업데이트 날짜 (`scripts/fetch_stats.py`가 갱신) |
| `scripts/build.py` | 점수를 계산해 `docs/data.js` 생성 |
| `docs/` | GitHub Pages로 공개되는 웹페이지 |

## 점수

Claude 평가 50% + 실사용 신호(스타, 로그 척도) 30% + 관리 상태(최근 업데이트) 20%.
한국 전용 스킬의 실사용 신호는 한국 전용 스킬끼리 비교한다. 다른 용도 스킬의 활용법(`cross`)은 순위와 따로 보여 준다.

## 갱신

```bash
python3 scripts/fetch_stats.py
python3 scripts/build.py
```

## 설치됨 표시

내 맥에서 실행한다(클라우드 작업은 내 컴퓨터를 못 봄). Claude Code 플러그인, `~/.claude/skills`, 사용자 MCP 서버를 읽어서 카탈로그와 맞는 것만 `data/installed.json`에 적는다.

```bash
python3 scripts/scan_installed.py
python3 scripts/build.py
```

## 디스코드

`scripts/discord.py` 가 봇으로 주간 호를 보내고(`send`), 카드에 달린 👍/👎를 읽어 `owner_feedback`에 반영한다(`reactions`).
필요한 환경변수: `DISCORD_BOT_TOKEN`, `DISCORD_CHANNEL_ID`, `SITE_URL`. 토큰은 저장소에 넣지 않는다.
보낸 메시지 기록은 `data/discord_log.json`.
