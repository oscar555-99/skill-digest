(function () {
  "use strict";
  var D = window.SKILL_DATA;
  var main = document.getElementById("main");
  var tabsEl = document.getElementById("tabs");
  var qEl = document.getElementById("q");
  var typeFilter = "all";
  var TYPE_LABEL = { skill: "스킬", plugin: "플러그인", mcp: "MCP" };

  /* ---------- 아이콘 (Lucide, MIT) ---------- */
  var P = {
    inbox: '<polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    bulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
    pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    palette: '<circle cx="13.5" cy="6.5" r="1"/><circle cx="17.5" cy="10.5" r="1"/><circle cx="8.5" cy="7.5" r="1"/><circle cx="6.5" cy="12.5" r="1"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
    trend: '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    archive: '<rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
    award: '<circle cx="12" cy="8" r="6"/><path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    external: '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    down: '<polyline points="6 9 12 15 18 9"/>',
    up: '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/>',
    downvote: '<path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    sparkle: '<path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/>',
    gem: '<path d="M6 3h12l4 6-10 13L2 9z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    news: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
  };
  function ic(name, cls) { return '<svg class="icon' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + P[name] + "</svg>"; }
  var CAT_ICON = { hot: "flame", job: "target", think: "bulb", write: "pen", dev: "code", design: "palette", marketing: "trend", prod: "zap" };

  /* ---------- 내 표시 (방문자 브라우저마다 따로 저장) ---------- */
  var STORE = "skillDigest.marks";
  var OWNER = "skillDigest.owner";
  // 운영자 모드 켜기: 주소에 ?me=1 (디스코드 링크에 자동으로 붙음) 또는 #/me
  if (/[?&]me=1\b/.test(location.search)) {
    localStorage.setItem(OWNER, "1");
    history.replaceState(null, "", location.pathname + location.hash);
  }
  if (/^#\/?me\b/.test(location.hash)) { localStorage.setItem(OWNER, "1"); location.replace("#/issue"); }
  var isOwner = localStorage.getItem(OWNER) === "1";
  var local = {};
  try { local = JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { local = {}; }
  function mark(id) {
    var base = {};
    if (isOwner && D.owner) {
      base.installed = D.owner.installed.indexOf(id) >= 0;
      base.vote = D.owner.feedback[id] || null;
    }
    var l = local[id] || {};
    return {
      installed: "installed" in l ? l.installed : !!base.installed,
      vote: "vote" in l ? l.vote : base.vote || null
    };
  }
  function setMark(id, key, val) {
    local[id] = local[id] || {};
    local[id][key] = val;
    localStorage.setItem(STORE, JSON.stringify(local));
  }

  /* ---------- 도우미 ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function md(s) { return esc(s).replace(/`([^`]+)`/g, "<code>$1</code>"); }
  function fmtStars(n) {
    if (n == null) return "";
    if (n >= 10000) return (n / 10000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, "") + "만";
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "천";
    return String(n);
  }
  function fmtDate(iso) { var p = iso.split("-"); return Number(p[1]) + "월 " + Number(p[2]) + "일"; }
  function daysAgo(iso) {
    var d = (new Date(D.updated) - new Date(iso)) / 86400000;
    if (d <= 1) return "최근";
    if (d < 30) return Math.round(d) + "일 전";
    if (d < 365) return Math.round(d / 30) + "개월 전";
    return Math.round(d / 365) + "년 전";
  }
  function catById(id) { return D.categories.filter(function (c) { return c.id === id; })[0]; }
  function findPick(itemId) {
    var best = null;
    D.categories.forEach(function (c) {
      c.subs.forEach(function (s) {
        s.picks.forEach(function (p) {
          if (p.item !== itemId) return;
          if (!best || (best.pick.cross && !p.cross) || (!!best.pick.cross === !!p.cross && p.score > best.pick.score)) best = { cat: c, sub: s, pick: p };
        });
      });
    });
    return best;
  }
  function easyInstall(it) {
    return "https://github.com/" + it.repo + " 의 " + (it.type === "mcp" ? "MCP 서버" : "스킬") + "를 설치해 줘. 설치 전에 SKILL.md와 실행 스크립트를 먼저 읽고 위험한 부분이 있으면 알려 줘.";
  }

  /* ---------- 카드 ---------- */
  function badges(it) {
    var m = mark(it.id);
    var b = ['<span class="badge ' + it.type + '">' + TYPE_LABEL[it.type] + "</span>"];
    if (it.new) b.push('<span class="badge new">' + ic("sparkle") + "신규</span>");
    if (it.rising) b.push('<span class="badge rising">' + ic("trend") + "급상승</span>");
    if (it.korea === "한국 전용") b.push('<span class="badge korea">한국 전용</span>');
    if (m.installed) b.push('<span class="badge mine">' + ic("check") + "설치됨</span>");
    if (m.vote === "like") b.push('<span class="badge mine">' + ic("up") + "좋아요</span>");
    if (m.vote === "dislike") b.push('<span class="badge dislike">' + ic("downvote") + "별로</span>");
    return '<div class="badges">' + b.join("") + "</div>";
  }
  function bar(label, val, note) {
    return '<div class="bar"><span>' + label + (note ? "<br><small>" + esc(note) + "</small>" : "") + '</span><div class="bar-track"><div class="bar-fill" style="width:' + val + '%"></div></div><b>' + val + "</b></div>";
  }
  function copyBlock(text, cls) {
    return '<div class="install"><pre' + (cls ? ' class="' + cls + '"' : "") + ">" + esc(text) + '</pre><button class="copy" data-copy="' + esc(text) + '">' + ic("copy") + "복사</button></div>";
  }
  function markButtons(it) {
    var m = mark(it.id);
    return '<div class="mark" role="group" aria-label="내 표시">' +
      '<button data-mark="installed" data-id="' + it.id + '" aria-pressed="' + m.installed + '">' + ic("check") + "설치함</button>" +
      '<button data-mark="like" data-id="' + it.id + '" aria-pressed="' + (m.vote === "like") + '">' + ic("up") + "좋아요</button>" +
      '<button class="no" data-mark="dislike" data-id="' + it.id + '" aria-pressed="' + (m.vote === "dislike") + '">' + ic("downvote") + "별로</button>" +
      "</div><p class=\"mark-note\">" + (isOwner ? "운영자 모드: 내 컴퓨터 스캔 결과와 디스코드 반응이 함께 반영돼요." : "표시는 지금 쓰는 브라우저에만 저장돼요.") + "</p>";
  }

  function card(it, pick, rank, opts) {
    opts = opts || {};
    var first = opts.first;
    var label, labelIcon;
    if (opts.cross) { label = "이렇게 활용해 보세요"; labelIcon = "bulb"; }
    else if (opts.search) { label = "추천 이유"; labelIcon = "info"; }
    else if (first) { label = "고른 이유"; labelIcon = "award"; }
    else if (opts.isHot) { label = "왜 주목받나"; labelIcon = "trend"; }
    else { label = "이럴 땐 이게 나음"; labelIcon = "info"; }
    var meta = [];
    if (it.stars != null) meta.push(ic("star") + fmtStars(it.stars));
    if (it.pushed) meta.push(ic("clock") + "업데이트 " + daysAgo(it.pushed));
    meta.push(ic("wrench") + "설정 " + esc(it.setup));
    if (pick && pick.growth) meta.push(ic("trend") + esc(pick.growth));
    if (it.buzz) meta.push(ic("chat") + esc(it.buzz));
    var id = "card-" + it.id;
    var rankHtml = first ? ic("award") : opts.cross ? ic("bulb") : esc(rank || "·");
    return '<article class="card' + (first ? " first" : "") + '" id="' + id + '">' +
      '<div class="card-main"><div class="card-top">' +
      '<div class="rank' + (opts.cross ? " tip-rank" : "") + '" aria-hidden="true">' + rankHtml + "</div>" +
      '<div class="title-block">' + (first ? '<span class="first-label">추천 1순위</span>' : "") + '<h2 class="name">' + esc(it.name) + "</h2>" + badges(it) + "</div>" +
      (pick && pick.score != null && !opts.cross ? '<div class="score" aria-label="점수 ' + pick.score + '점"><b>' + pick.score + "</b><span>점</span></div>" : "") +
      "</div>" +
      '<p class="oneline">' + md(it.oneline) + "</p>" +
      (pick && pick.reason ? '<div class="reason"><span class="reason-label">' + ic(labelIcon) + label + "</span>" + md(pick.reason) + "</div>" : "") +
      (pick && pick.tip ? '<div class="tip"><span class="tip-title">한국 취준에 쓰려면 이렇게 요청하세요</span><q>' + esc(pick.tip) + "</q></div>" : "") +
      '<div class="meta">' + meta.map(function (m) { return "<span>" + m + "</span>"; }).join("") + "</div>" +
      "</div>" +
      '<button class="more" aria-expanded="false" aria-controls="' + id + '-d"><span>자세히 보기</span>' + ic("down") + "</button>" +
      '<div class="detail" id="' + id + '-d" hidden>' +
      (it.situations && it.situations.length ? "<h3>" + ic("chat") + '이런 상황이라면 필요해요</h3><ul class="situations">' + it.situations.map(function (t) { return "<li>“" + esc(t) + "”</li>"; }).join("") + "</ul>" : "") +
      "<h3>" + ic("info") + "무엇을 하나요</h3><p>" + md(it.summary) + "</p>" +
      "<h3>" + ic("zap") + "사용 예시</h3><p><code>" + esc(it.example) + "</code></p>" +
      "<h3>" + ic("wrench") + "설치</h3>" +
      (it.repo ? '<p class="install-label">가장 쉬운 방법: Claude Code에 아래 문장을 붙여 넣으세요.</p>' + copyBlock(easyInstall(it), "prompt") + '<p class="install-label">직접 설치하려면:</p>' : "") +
      copyBlock(it.install) +
      (/npx /.test(it.install) ? '<p class="mark-note">npx 명령은 Node.js가 설치되어 있어야 해요.</p>' : "") +
      (it.cautions && it.cautions.length ? "<h3>" + ic("alert") + '알아 둘 점</h3><ul class="cautions">' + it.cautions.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") + "</ul>" : "") +
      "<h3>" + ic("user") + "내 표시</h3>" + markButtons(it) +
      (pick && pick.score != null ? "<h3>" + ic("trend") + '점수 구성</h3><div class="bars">' + bar("Claude 평가", pick.fit) + bar("실사용 신호", it.usage, it.usage_note) + bar("관리 상태", it.maint) + "</div>" : "") +
      '<a class="src" href="' + esc(it.url) + '" target="_blank" rel="noopener">원본 보기' + ic("external") + "</a>" +
      "</div></article>";
  }

  function passType(it) { return typeFilter === "all" || it.type === typeFilter; }
  function filterChips() {
    var opts = [["all", "전체"], ["skill", "스킬"], ["plugin", "플러그인"], ["mcp", "MCP"]];
    return '<div class="filters" role="group" aria-label="유형 필터">' + opts.map(function (o) {
      return '<button class="chip" data-type="' + o[0] + '" aria-pressed="' + (typeFilter === o[0]) + '">' + o[1] + "</button>";
    }).join("") + "</div>";
  }

  /* ---------- 화면 ---------- */
  function renderTabs(active) {
    var t = ['<a class="tab" href="#/issue"' + (active === "issue" ? ' aria-current="page"' : "") + ">" + ic("inbox") + "이번 호</a>"];
    D.categories.forEach(function (c) {
      t.push('<a class="tab' + (c.id === "job" ? " job" : "") + '" href="#/c/' + c.id + '"' + (active === c.id ? ' aria-current="page"' : "") + ">" + ic(CAT_ICON[c.id] || "star") + esc(c.name) + "</a>");
    });
    t.push('<a class="tab" href="#/archive"' + (active === "archive" ? ' aria-current="page"' : "") + ">" + ic("archive") + "지난 호</a>");
    tabsEl.innerHTML = t.join("");
    var cur = tabsEl.querySelector('[aria-current="page"]');
    if (cur) tabsEl.scrollLeft = cur.offsetLeft - tabsEl.clientWidth / 2 + cur.clientWidth / 2;
  }

  function miniLink(itemId, num, text, cls) {
    var it = D.items[itemId];
    var loc = findPick(itemId);
    var href = loc ? "#/c/" + loc.cat.id + "/" + loc.sub.id + "/" + itemId : it.url;
    return '<a class="mini ' + (cls || "") + '" href="' + href + '"><span class="num">' + num + '</span><div class="body"><b>' + esc(it.name) + "</b><span>" + md(text || it.oneline) + "</span></div>" + ic("down", "go") + "</a>";
  }

  function renderIssue(date) {
    renderTabs("issue");
    var iss = date ? D.issues.filter(function (i) { return i.date === date; })[0] : D.issues[0];
    if (!iss) { main.innerHTML = '<p class="empty">해당 호를 찾을 수 없어요.</p>'; return; }
    var h = '<section class="issue-hero"><p class="kicker">' + fmtDate(iss.date) + " 호</p><h1>" + esc(iss.title) + "</h1><p>" + esc(iss.intro) + "</p></section>";
    h += '<h2 class="section-title hot">' + ic("flame") + '이번 주 TOP 3</h2><p class="section-desc">지난 7일 동안 가장 주목받은 스킬이에요.</p>';
    iss.top.forEach(function (id, i) { h += miniLink(id, i + 1); });
    h += '<h2 class="section-title hot">' + ic("target") + "이번 주 취준생 픽</h2>";
    h += miniLink(iss.jobpick.item, ic("award"), iss.jobpick.why, "highlight");
    if (iss.news && iss.news.length) {
      h += '<h2 class="section-title">' + ic("news") + "새 소식</h2>";
      iss.news.forEach(function (n) { h += miniLink(n.item, ic("sparkle"), n.text.replace(/^[^\w가-힣]+/, "")); });
    }
    if (iss.gem) {
      h += '<h2 class="section-title">' + ic("gem") + "숨은 명작</h2>";
      h += miniLink(iss.gem.item, ic("gem"), iss.gem.why);
    }
    h += '<div class="note-box">' + ic("info") + "<span>위쪽 탭에서 카테고리를 고르면 칸마다 1순위와 대안을 볼 수 있어요. 카드의 <b>자세히 보기</b>에서 써 본 스킬을 표시해 두세요.</span></div>";
    main.innerHTML = h;
  }

  function renderArchive() {
    renderTabs("archive");
    var h = '<div class="head"><h1>' + ic("archive") + "지난 호</h1><p>매주 일요일 저녁 8시에 새 호가 나와요.</p></div>";
    D.issues.forEach(function (i) {
      h += '<a class="archive-item" href="#/issue/' + i.date + '"><b>' + fmtDate(i.date) + ' 호</b><span class="muted">' + esc(i.title) + "</span></a>";
    });
    main.innerHTML = h;
  }

  function renderCategory(catId, subId, focusId) {
    var c = catById(catId);
    if (!c) return renderIssue();
    renderTabs(c.id);
    var sub = c.subs.filter(function (s) { return s.id === subId; })[0] || c.subs[0];
    var h = '<div class="head' + (c.id === "job" ? " job" : "") + '"><h1>' + ic(CAT_ICON[c.id] || "star") + esc(c.name) + "</h1><p>" + esc(c.desc) + "</p></div>";
    if (c.subs.length > 1) {
      h += '<nav class="subtabs" aria-label="세부 칸">' + c.subs.map(function (s) {
        return '<a class="subtab" href="#/c/' + c.id + "/" + s.id + '"' + (s.id === sub.id ? ' aria-current="page"' : "") + ">" + esc(s.name) + "</a>";
      }).join("") + "</nav>";
    }
    h += filterChips();
    var ranked = sub.picks.filter(function (p) { return !p.cross && passType(D.items[p.item]); });
    var cross = sub.picks.filter(function (p) { return p.cross && passType(D.items[p.item]); });
    var isHot = c.id === "hot";
    if (!ranked.length && !cross.length) h += '<p class="empty">이 유형의 스킬은 아직 없어요.</p>';
    ranked.forEach(function (p, i) {
      var first = i === 0 && !isHot && typeFilter === "all";
      if (i === 1 && !isHot && typeFilter === "all") h += '<h2 class="section-title">대안들</h2><p class="section-desc">상황에 따라 1순위보다 나을 수 있어요.</p>';
      h += card(D.items[p.item], p, i + 1, { first: first, isHot: isHot });
    });
    if (cross.length) {
      h += '<h2 class="section-title">' + ic("bulb") + '이렇게도 활용해 보세요</h2><p class="section-desc">원래 다른 용도로 만든 스킬이지만 이 목적에도 잘 맞아요. 순위와는 따로 보여 드려요.</p>';
      cross.forEach(function (p) { h += card(D.items[p.item], p, null, { cross: true }); });
    }
    main.innerHTML = h;
    if (focusId) focusCard(focusId);
  }

  function renderSearch(q) {
    renderTabs(null);
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var hits = Object.keys(D.items).map(function (k) { return D.items[k]; }).filter(function (it) {
      if (!passType(it)) return false;
      var loc = findPick(it.id);
      var hay = [it.name, it.oneline, it.summary, it.example, it.repo || "", (it.situations || []).join(" "), loc ? loc.cat.name + " " + loc.sub.name : ""].join(" ").toLowerCase();
      return words.every(function (w) { return hay.indexOf(w) >= 0; });
    });
    function sc(it) { var l = findPick(it.id); return l ? l.pick.score : 0; }
    hits.sort(function (a, b) { return sc(b) - sc(a); });
    var h = '<div class="head"><h1>“' + esc(q) + "” 검색 결과</h1><p>" + hits.length + "개를 찾았어요.</p></div>" + filterChips();
    if (!hits.length) h += '<p class="empty">찾는 스킬이 없어요. 다른 단어로 검색해 보세요.</p>';
    hits.forEach(function (it, i) {
      var loc = findPick(it.id);
      h += card(it, loc && loc.pick, i + 1, { search: true });
    });
    main.innerHTML = h;
  }

  function focusCard(id) {
    var el = document.getElementById("card-" + id);
    if (!el) return;
    toggle(el.querySelector(".more"), true);
    requestAnimationFrame(function () { el.scrollIntoView({ block: "start" }); el.classList.add("flash"); });
  }
  function toggle(btn, force) {
    var d = document.getElementById(btn.getAttribute("aria-controls"));
    var open = force != null ? force : d.hidden;
    d.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector("span").textContent = open ? "접기" : "자세히 보기";
  }

  /* ---------- 라우팅 ---------- */
  function route() {
    var q = qEl.value.trim();
    if (q) return renderSearch(q);
    var parts = location.hash.replace(/^#\/?/, "").split("/");
    if (parts[0] === "c") renderCategory(parts[1], parts[2], parts[3]);
    else if (parts[0] === "archive") renderArchive();
    else if (parts[0] === "issue" && parts[1]) renderIssue(parts[1]);
    else renderIssue();
  }

  main.addEventListener("click", function (e) {
    var more = e.target.closest(".more");
    if (more) return toggle(more);
    var chip = e.target.closest(".chip");
    if (chip) { typeFilter = chip.getAttribute("data-type"); return route(); }
    var mk = e.target.closest("[data-mark]");
    if (mk) {
      var id = mk.getAttribute("data-id"), kind = mk.getAttribute("data-mark"), cur = mark(id);
      if (kind === "installed") setMark(id, "installed", !cur.installed);
      else setMark(id, "vote", cur.vote === kind ? null : kind);
      var cardEl = document.getElementById("card-" + id);
      cardEl.querySelector(".badges").outerHTML = badges(D.items[id]);
      cardEl.querySelector(".mark").parentNode.querySelectorAll("[data-mark]").forEach(function (b) {
        var m = mark(id), k = b.getAttribute("data-mark");
        b.setAttribute("aria-pressed", String(k === "installed" ? m.installed : m.vote === k));
      });
      return;
    }
    var copy = e.target.closest(".copy");
    if (copy && navigator.clipboard) {
      navigator.clipboard.writeText(copy.getAttribute("data-copy")).then(function () {
        copy.lastChild.textContent = "복사됨";
        setTimeout(function () { copy.lastChild.textContent = "복사"; }, 1500);
      }, function () {});
    }
  });
  var timer;
  qEl.addEventListener("input", function () { clearTimeout(timer); timer = setTimeout(route, 150); });
  window.addEventListener("hashchange", function () {
    if (qEl.value) qEl.value = "";
    route();
    if (!/\/c\/[^/]+\/[^/]+\/[^/]+/.test(location.hash)) window.scrollTo(0, 0);
  });

  document.getElementById("updated").textContent = fmtDate(D.updated) + " 업데이트";
  route();
})();
