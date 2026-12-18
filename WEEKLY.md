# 매주 작업 설명서

매주 일요일 저녁 8시(한국 시간)에 실행되는 Claude 예약 작업이 이 문서를 따라 추천서를 갱신하고 디스코드로 보낸다.
독자는 한국 취준생인 저장소 주인 한 명이고, 웹페이지는 친구들도 본다. 모든 글은 한국어, 쉬운 말, "~해요" 체로 쓴다.

## 0. 준비

- 오늘 날짜(한국 시간)를 `TODAY`로 둔다.
- 디스코드 토큰은 환경의 Network secrets가 `discord.com` 요청에 자동으로 붙여 준다. 그래서 환경변수에 토큰이 없어도 정상이다. 먼저 `python3 scripts/discord.py check`로 연결을 확인하고, 실패하면 디스코드 단계만 건너뛴 뒤 끝에 그 사실과 오류를 보고한다.
- `data/discord_log.json`에 `TODAY`로부터 6일 이내 날짜의 호가 이미 있으면, 1단계(반응 읽기)만 하고 커밋·푸시한 뒤 끝낸다. 같은 주에 두 번 보내지 않기 위해서다.

## 1. 지난 반응 읽기

```bash
python3 scripts/discord.py reactions
```

`data/catalog.json`의 `owner_feedback`이 갱신된다. 👍는 "마음에 든다(써 볼 만하다)", 👎는 "별로다"라는 뜻이다.

## 2. 숫자 갱신

```bash
python3 scripts/fetch_stats.py
```

`GITHUB_TOKEN`이 있으면 쓰고, 없으면 시간당 60회 제한 안에서 돈다.

## 3. 이번 주 조사

출처(우선순위 순):
1. `https://raw.githubusercontent.com/hotskillsdev/awesome-agent-skills/HEAD/README.md`: "Rising this week", "New this month"
2. skills.sh의 인기·급상승 목록
3. 웹 검색: 이번 주 새로 나온 AI 에이전트 스킬, 특히 **한국 취준 관련**(자소서, 면접, 채용공고, 인적성, NCS, 포트폴리오) 스킬과 MCP. 한국어 검색어도 꼭 쓴다.
4. 카탈로그에 있는 스킬 중 이번 주에 큰 업데이트(릴리스, CHANGELOG)가 있었던 것

후보마다 GitHub API로 저장소가 실제로 있는지, 스타와 최근 푸시 날짜를 확인한다. **확인 못 한 숫자나 사실은 쓰지 않는다.** README와 `SKILL.md`를 실제로 읽고 평가한다.

## 4. 카탈로그 갱신 (`data/catalog.json`)

새 스킬을 `items`에 넣을 때 필요한 필드: `name`, `repo`, `type`(skill/plugin/mcp), `oneline`, `summary`, `situations`(1~3개, 그 스킬이 필요해지는 순간의 속마음 말투, 예: "다음 주가 면접인데 실전처럼 연습해 볼 상대가 없어"), `example`, `install`, `setup`(쉬움/보통/어려움), `cautions`, `korea`(한국 전용/활용 팁 필요/바로 사용 가능).

알맞은 카테고리의 `picks`에 `{item, fit, reason}`을 추가한다.
- `fit`은 0~100점의 Claude 평가다. 그 용도에 실제로 쓸모 있는지 보고, 취준생 칸에서는 한국 취준에 바로 쓸 수 있는지도 반영한다.
- `reason`은 같은 칸의 다른 스킬과 비교해서 "언제 이게 더 나은지"를 쓴다.
- 미국식 스킬을 취준생 칸에 넣으면 `tip`(한국 취준에 쓰는 요청 문장)을 붙인다.
- 다른 용도로 만든 스킬을 취준생 칸에 넣으면 `cross: true`를 붙인다.

나머지 규칙:
- `hot` 카테고리의 `picks`는 이번 주 급상승 스킬 3~5개로 **교체**한다. 각 항목에는 `growth`(예: "7일 성장률 1위 (+1,200%)")를 붙인다.
- 👎 받은 스킬은 1순위, 취준생 픽, TOP 3에 올리지 않는다. 👍 받은 스킬과 비슷하면서 더 나은 스킬이 있으면 우선 소개한다.
- `updated`를 `TODAY`로 바꾼다.

## 5. 이번 호 쓰기

`issues` 맨 앞에 새 호를 추가한다.

```json
{ "date": "TODAY", "title": "...", "intro": "...",
  "top": ["id1", "id2", "id3"],
  "jobpick": { "item": "id", "why": "한 줄" },
  "news": [{ "item": "id", "text": "🆕/📈/🔄 한 줄" }],
  "gem": { "item": "id", "why": "한 줄" } }
```

- 새 스킬이 없는 주에도 급상승, 업데이트 소식, 아직 소개하지 않은 숨은 명작으로 채운다. 정말 조용하면 제목을 "이번 주는 조용했어요"로 하고 `gem`만 넣어도 된다.
- 취준생 픽은 가능하면 지난 호와 다른 스킬로 고른다.

## 6. 빌드, 커밋, 발송

```bash
python3 scripts/build.py
git add -A && git commit -m "TODAY 주간 호" && git push origin HEAD:main
python3 scripts/discord.py send
git add data/discord_log.json && git commit -m "TODAY 디스코드 발송 기록" && git push origin HEAD:main
```

반드시 `main` 브랜치에 직접 푸시한다(웹페이지가 main에서 배포됨). 다른 브랜치나 PR을 만들지 않는다. 푸시가 끝나야 웹페이지(GitHub Pages)가 1~2분 뒤 갱신된다. 디스코드는 웹페이지 갱신을 기다리지 않아도 된다.

## 7. 보고

마지막에 이렇게 짧게 보고한다: 새로 넣은 스킬, 이번 호 TOP 3와 취준생 픽, 반영한 👍/👎, 실패한 단계와 이유.
