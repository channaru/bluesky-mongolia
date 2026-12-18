(function () {
  "use strict";

  var C = window.BST_CONFIG || {};
  var R = window.BST_REGIONS || [];
  var PL = window.BST_PLACES || {};
  var HL = window.BST_HIGHLIGHTS || {};
  var AR = window.BST_AREAS || [];
  var COMBOS = window.BST_AREA_COMBOS || [];
  var ACTS = window.BST_ACTS || [];
  var T = window.BST_TOURS || [];
  var S = window.BST_SEASONS || [];
  var FAQ = window.BST_FAQ || { cats: [], items: [] };
  var PH = window.BST_PHOTOS || [];
  var CR = window.BST_CREDITS || [];
  var RV = window.BST_REVIEWS || [];
  var root = document.documentElement;
  var SOON = { ja: "準備中", en: "Coming soon" };
  var MONTHS_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var OPEN_MONTHS = [2, 3, 4, 5, 6, 7, 8, 9, 10];
  var BANDS = [["3-5", { ja: "3〜5名", en: "3–5 people" }], ["6-10", { ja: "6〜10名", en: "6–10 people" }],
    ["11-20", { ja: "11〜20名", en: "11–20 people" }], ["21-40", { ja: "21〜40名", en: "21–40 people" }]];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function bi(o, tag) {
    tag = tag || "span";
    return "<" + tag + ' lang="ja">' + o.ja + "</" + tag + "><" + tag + ' lang="en">' + o.en + "</" + tag + ">";
  }
  function lang() { return root.getAttribute("data-lang") === "en" ? "en" : "ja"; }
  function hasText(o) { return o && (o.ja || o.en); }
  function orSoon(o) { return hasText(o) ? { ja: esc(o.ja || o.en), en: esc(o.en || o.ja) } : SOON; }
  function monthBi(m) { return { ja: m + "月", en: MONTHS_EN[m - 1] }; }
  function daysBi(n) { return { ja: n + "日間", en: n + " days" }; }
  function byId(list, id) { return list.filter(function (x) { return x.id === id; })[0]; }
  function regionById(id) { return byId(R, id) || { ja: id, en: id }; }
  function tourById(id) { return byId(T, id); }
  function placeName(id) { return PL[id] || { ja: id, en: id }; }
  function seasonOf(m) { return S.filter(function (s) { return s.months.indexOf(+m) >= 0; })[0]; }
  function fmtUSD(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function fmtJPY(n) { return "¥" + (Math.round(n / 1000) * 1000).toLocaleString("ja-JP"); }
  function priceBi(usd, from) {
    if (usd == null || isNaN(usd)) return null;
    var rate = (C.prices && C.prices.jpyPerUsd) || 150;
    return { ja: "約" + fmtJPY(usd * rate) + (from ? "〜" : "") + "（" + fmtUSD(usd) + "）", en: (from ? "From " : "") + fmtUSD(usd) };
  }
  function minPrice(t) {
    if (!t.price) return null;
    var v = Object.keys(t.price).map(function (k) { return t.price[k]; }).filter(function (x) { return x != null; });
    return v.length ? Math.min.apply(null, v) : null;
  }
  function isIndex() { return !!document.getElementById("plan"); }
  function planUrl() { return isIndex() ? "#plan" : "index.html#plan"; }

  function applyLang(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l);
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === l));
    });
    document.querySelectorAll("[data-ja][data-en]").forEach(function (el) {
      var v = el.getAttribute("data-" + l), attr = el.getAttribute("data-i18n-attr");
      if (attr) el.setAttribute(attr, v); else el.textContent = v;
    });
    var t = document.body.getAttribute("data-title-" + l);
    if (t) document.title = t;
    updateSlip();
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (!b) return;
    try { localStorage.setItem("bst-lang2", b.getAttribute("data-set-lang")); } catch (err) { /* 保存できなくても続ける */ }
    applyLang(b.getAttribute("data-set-lang"));
    renderAskMenus();
    renderChannels();
  });

  function mailHref(subject, body) {
    return "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(subject) + (body ? "&body=" + encodeURIComponent(body.replace(/\n/g, "\r\n")) : "");
  }
  function channelList() {
    var ch = C.channels || {};
    var mail = C.contactEmail ? [{ id: "mail", name: bi({ ja: "メール", en: "Email" }), href: mailHref(lang() === "ja" ? "モンゴル旅行の相談" : "Trip to Mongolia"), note: { ja: "日本語・英語でご相談", en: "In Japanese or English" } }] : [];
    return [
      { id: "line", name: "LINE", href: lineHref(), note: { ja: "日本語でご相談", en: "In Japanese" } }
    ].concat(mail, [
      { id: "whatsapp", name: "WhatsApp", href: ch.whatsapp ? "https://wa.me/" + String(ch.whatsapp).replace(/\D/g, "") : "", note: { ja: "英語でご相談", en: "In English" } },
      { id: "facebook", name: "Facebook", href: ch.facebook || "", note: { ja: "Messengerでご相談", en: "Via Messenger" } }
    ]);
  }
  function linkAttrs(href) { return 'href="' + esc(href) + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""); }
  var IN_APP = /Instagram|FBAN|FBAV|FB_IAB|Barcelona|musical_ly|TikTok|Twitter/i.test(navigator.userAgent);
  function lineHref() { var u = (C.channels || {}).line || ""; return u && IN_APP ? "line.html" : u; }
  function renderAskMenus() {
    var html = channelList().map(function (c) {
      return c.href
        ? '<li><a ' + linkAttrs(c.href) + '><span class="ask-name">' + c.name + '</span><span class="ask-note">' + bi(c.note) + "</span></a></li>"
        : '<li class="is-soon"><span class="ask-name">' + c.name + '</span><span class="ask-note">' + bi(SOON) + "</span></li>";
    }).join("") + '<li class="ask-form"><a href="' + planUrl() + '">' + bi({ ja: "フォームで相談する", en: "Use the form" }) + "</a></li>";
    document.querySelectorAll('[data-render="ask-menu"]').forEach(function (ul) { ul.innerHTML = html; });
  }
  function initAsk() {
    var all = Array.prototype.slice.call(document.querySelectorAll("[data-ask]"));
    all.forEach(function (box) {
      var btn = box.querySelector(".ask-btn"), menu = box.querySelector(".ask-menu"), timer = null;
      if (!btn || !menu) return;
      btn.setAttribute("href", planUrl());
      menu.hidden = false;
      function set(open) {
        clearTimeout(timer);
        box.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", String(open));
      }
      box._askSet = set;
      box.addEventListener("mouseenter", function () { set(true); });
      box.addEventListener("mouseleave", function () { timer = setTimeout(function () { set(false); }, 180); });
      box.addEventListener("focusin", function () { set(true); });
      box.addEventListener("focusout", function (e) { if (!box.contains(e.relatedTarget)) set(false); });
      btn.addEventListener("click", function (e) { if (!box.classList.contains("is-open")) { e.preventDefault(); set(true); } });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    });
    document.addEventListener("click", function (e) {
      all.forEach(function (box) { if (box._askSet && !box.contains(e.target)) box._askSet(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      all.forEach(function (box) { if (box._askSet && box.classList.contains("is-open")) { box._askSet(false); } });
    });
  }
  function renderChannels() {
    document.querySelectorAll("[data-mail-text]").forEach(function (el) { el.hidden = !C.contactEmail; });
    var live = channelList().filter(function (c) { return c.href; });
    document.querySelectorAll("[data-channels]").forEach(function (box) {
      var ul = box.querySelector("ul");
      box.hidden = !live.length;
      if (ul) ul.innerHTML = live.map(function (c) {
        return '<li><a ' + linkAttrs(c.href) + ">" + c.name + '</a> <span class="channel-note">' + bi(c.note) + "</span></li>";
      }).join("");
    });
    var ch = C.channels || {}, sns = [];
    if (ch.instagram) sns.push(["Instagram", ch.instagram]);
    if (ch.facebook) sns.push(["Facebook", ch.facebook]);
    if (ch.line) sns.push(["LINE", lineHref()]);
    document.querySelectorAll('[data-render="sns"]').forEach(function (ul) {
      ul.hidden = !sns.length;
      ul.innerHTML = sns.map(function (s) { return "<li><a " + linkAttrs(s[1]) + ">" + s[0] + "</a></li>"; }).join("");
    });
  }

  function fillConfig(scope) {
    scope = scope || document;
    scope.querySelectorAll("[data-guide-name]").forEach(function (el) {
      var g = C.guideName || {};
      el.innerHTML = bi(hasText(g) ? { ja: esc(g.ja || g.en), en: esc(g.en || g.ja) } : { ja: "ガイド", en: "Your guide" });
    });
    scope.querySelectorAll("[data-booking]").forEach(function (el) { el.innerHTML = bi(orSoon(C.booking && C.booking[el.getAttribute("data-booking")])); });
  }

  function youtubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{6,})/);
    return m ? m[1] : "";
  }
  function initVideo() {
    var sec = document.querySelector("[data-video]");
    if (!sec) return;
    var v = C.video || {}, id = youtubeId(v.url);
    if (!id) return;
    sec.hidden = false;
    sec.querySelector("[data-video-title]").innerHTML = bi(v.title || { ja: "動画", en: "Video" });
    sec.querySelector("[data-video-text]").innerHTML = bi(v.text || { ja: "", en: "" });
    var frame = sec.querySelector("[data-video-frame]");
    frame.innerHTML = '<button type="button" class="video-play"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" fill="none" stroke="currentColor" stroke-width="2"/><path d="M19 15v18l15-9z" fill="currentColor"/></svg>' +
      "<span>" + bi({ ja: "動画を再生する", en: "Play the video" }) + "</span></button>";
    frame.querySelector("button").addEventListener("click", function () {
      frame.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + esc((v.title || {})[lang()] || "") +
        '" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    });
  }

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var btn = header.querySelector(".menu-toggle");
    var drawer = document.getElementById("drawer");
    var dropBtn = header.querySelector(".nav-drop-btn");
    var menu = dropBtn ? document.getElementById(dropBtn.getAttribute("aria-controls")) : null;
    function setDrawer(open) {
      header.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    }
    function setDrop(open) {
      if (!dropBtn) return;
      dropBtn.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
    }
    btn.addEventListener("click", function () { setDrawer(drawer.hidden); });
    drawer.addEventListener("click", function (e) { if (e.target.closest("a")) setDrawer(false); });
    if (dropBtn) {
      dropBtn.addEventListener("click", function (e) { e.stopPropagation(); setDrop(menu.hidden); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) setDrop(false); });
      document.addEventListener("click", function (e) { if (!menu.hidden && !e.target.closest(".nav-drop")) setDrop(false); });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (menu && !menu.hidden) { setDrop(false); dropBtn.focus(); }
      if (!drawer.hidden) { setDrawer(false); btn.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 980 && !drawer.hidden) setDrawer(false); });
  }
  function renderPlanLinks() {
    var html = T.map(function (t) {
      return '<li><a href="tour.html?id=' + encodeURIComponent(t.id) + '">' + bi(t.title) + "</a></li>";
    }).join("") + '<li class="menu-all"><a href="index.html#plans">' + bi({ ja: "モデルプラン一覧", en: "All sample itineraries" }) + "</a></li>";
    document.querySelectorAll('[data-render="plan-links"]').forEach(function (ul) { ul.innerHTML = html; });
  }

  var MAP = "M4.8 64.6 L10.9 59 L20.5 58 L30 51 L36.8 45 L45 42 L55.9 39 L66.8 33 L75 32 L84.6 36 L94.1 37 L98.2 46 L105 49 L115.9 48 L124.1 50 L133.7 53 L141.9 50 L148 41 L145.9 31 L142.5 25 L147.3 19 L153.4 8 L157.5 5.6 L166.4 10 L178.7 13 L189.6 19 L200.5 20 L203.2 28 L202.6 37 L208.7 40 L216.9 44 L226.4 42 L237.3 41 L245.5 39 L255.1 41 L263.9 42 L271.4 49 L280.3 49 L286.4 60 L298.7 62 L313.7 65 L327.4 61 L343.7 58 L350.5 56 L362.8 44 L373.7 44 L383.3 51 L399.7 51 L390.1 69 L384 85 L398.3 91 L409.2 95 L414.7 89 L424.2 88 L432.4 94 L441.3 105 L443.7 114 L431 117 L417.4 114 L409.2 117 L398.3 122 L388.7 134 L369.6 140 L357.4 152 L343.7 150 L334.2 160 L332.8 174 L316.4 190 L298.7 199 L274.2 199 L256.4 207 L240.1 216 L233.2 211 L212.8 203 L195.1 198 L176 195 L165 196 L133.7 192 L122.1 193 L115.9 183 L110.5 169 L99.6 161 L83.2 149 L69.6 148 L57.3 146 L47.7 143 L44.3 138 L49.1 128 L47.7 117 L39.6 108 L36.1 95 L28.6 91 L20.5 86 L10.9 79 L6.8 76 Z";
  function xy(id) { return (PL[id] && PL[id].xy) || PL.ub.xy; }
  function ubMark() { var p = xy("ub"); return '<rect class="mm-ub" x="' + (p[0] - 4.5) + '" y="' + (p[1] - 4.5) + '" width="9" height="9"/>'; }
  function mapSvg(inner, cls, after) {
    return '<svg class="minimap ' + (cls || "") + '" viewBox="0 0 450 222" aria-hidden="true" focusable="false"><path class="mm-land" d="' + MAP + '"/>' + inner + ubMark() + (after || "") + "</svg>";
  }
  function pathOf(route) { return "M" + route.map(xy).map(function (p) { return p[0] + " " + p[1]; }).join(" L"); }
  function uniqueStops(route) {
    var out = [];
    route.forEach(function (id) { if (id !== "ub" && out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  function numberedDays(t) {
    var n = 0;
    return t.days_.map(function (d) { var from = n + 1; n += d.span || 1; return { day: d, from: from, to: n }; });
  }
  function nightsOf(t) {
    var res = [];
    numberedDays(t).forEach(function (x) {
      var d = x.day;
      if (!d.stay) return;
      for (var n = x.from; n <= x.to; n++) {
        var p = d.sleep || d.place, last = res[res.length - 1];
        if (last && last.place === p && last.stay.ja === d.stay.ja && last.nights[last.nights.length - 1] === n - 1) last.nights.push(n);
        else res.push({ place: p, nights: [n], stay: d.stay, amen: d.amen });
      }
    });
    return res;
  }
  function nightsBi(ns) {
    if (ns.length === 1) return { ja: ns[0] + "泊目", en: "Night " + ns[0] };
    var run = ns[ns.length - 1] - ns[0] === ns.length - 1;
    return run ? { ja: ns[0] + "〜" + ns[ns.length - 1] + "泊目", en: "Nights " + ns[0] + "–" + ns[ns.length - 1] }
      : { ja: ns.join("・") + "泊目", en: "Nights " + ns.join(", ") };
  }
  function stopsOf(t) {
    var seen = {}, out = [];
    nightsOf(t).forEach(function (n) { if (n.place !== "ub" && n.place !== "free" && !seen[n.place]) { seen[n.place] = true; out.push(n.place); } });
    return out;
  }
  function routeMap(t) {
    if (t.free) {
      return mapSvg((t.ways || []).filter(function (w) { return w.route; }).map(function (w) {
        return '<path class="mm-route mm-maybe" d="' + pathOf(w.route) + '"/>' + uniqueStops(w.route).map(function (id) { var p = xy(id); return '<circle class="mm-off" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; }).join("");
      }).join(""));
    }
    var s = '<path class="mm-route" d="' + pathOf(t.route) + '"/>';
    uniqueStops(t.route).forEach(function (id) { var p = xy(id); s += '<circle class="mm-off" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>'; });
    stopsOf(t).forEach(function (id, i) {
      var p = xy(id);
      s += '<circle class="mm-num" cx="' + p[0] + '" cy="' + p[1] + '" r="9"/><text class="mm-num-t" x="' + p[0] + '" y="' + (p[1] + 3.6) + '" text-anchor="middle">' + (i + 1) + "</text>";
    });
    return mapSvg(s);
  }
  function routeText(route) {
    var dedup = route.filter(function (id, i) { return i === 0 || route[i - 1] !== id; });
    return bi({ ja: dedup.map(function (id) { return placeName(id).ja; }).join(" → "), en: dedup.map(function (id) { return placeName(id).en; }).join(" → ") });
  }

  function estimate(areaIds, actIds) {
    if (!areaIds.length) return null;
    var left = areaIds.slice(), days = 2, loops = [];
    COMBOS.forEach(function (c) {
      if (c.ids.every(function (id) { return left.indexOf(id) >= 0; })) {
        days += c.days; loops.push(c.loop);
        left = left.filter(function (id) { return c.ids.indexOf(id) < 0; });
      }
    });
    left.forEach(function (id) { var a = byId(AR, id); if (a) { days += a.days; loops.push(a.loop); } });
    var extra = 0;
    actIds.forEach(function (id) { var a = byId(ACTS, id); if (a && a.add) extra += a.add; });
    return { days: Math.max(4, days + extra), loops: loops, extra: extra };
  }
  function planMap(areaIds, est) {
    var on = {}, s = "", labels = "", l = lang();
    (est ? est.loops : []).forEach(function (loop) { loop.forEach(function (id) { on[id] = true; }); });
    Object.keys(PL).forEach(function (id) {
      if (id === "ub" || on[id]) return;
      var p = xy(id); s += '<circle class="mm-off" cx="' + p[0] + '" cy="' + p[1] + '" r="3"/>';
    });
    (est ? est.loops : []).forEach(function (loop) { s += '<path class="mm-route" d="' + pathOf(loop) + '"/>'; });
    Object.keys(on).forEach(function (id) { if (id === "ub") return; var p = xy(id); s += '<circle class="mm-stop" cx="' + p[0] + '" cy="' + p[1] + '" r="5"/>'; });
    function lab(x, y, text, anchor) { return '<text class="mm-label" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || "start") + '">' + esc(text) + "</text>"; }
    areaIds.forEach(function (id) { var a = byId(AR, id); if (a && a.at) labels += lab(a.at[0], a.at[1], a.label[l], a.at[2]); });
    labels += lab(260, 81, placeName("ub")[l], "end");
    return mapSvg(s, "plan-map", labels);
  }
  function checked(form, name) {
    return Array.prototype.map.call(form.querySelectorAll('input[name="' + name + '"]:checked'), function (i) { return i.value; });
  }
  function selText(sel) { return sel && sel.value ? sel.options[sel.selectedIndex].getAttribute("data-" + lang()) : ""; }
  function updateSlip() {
    var form = document.querySelector("[data-plan-form]");
    if (!form || !form.querySelector('input[name="area"]')) return;
    var l = lang(), areas = checked(form, "area"), acts = checked(form, "act"), est = estimate(areas, acts);
    var monthSel = form.querySelector('[name="month"]'), daysSel = form.querySelector('[name="days"]'), sizeSel = form.querySelector('[name="size"]');
    form.querySelector("[data-slip-map]").innerHTML = planMap(areas, est);

    var num = form.querySelector("[data-slip-days]"), note = form.querySelector("[data-slip-note]");
    num.innerHTML = est ? '<span class="n">' + est.days + '</span><span class="u">' + (l === "ja" ? "日間〜" : "+ days") + "</span>" : '<span class="n is-empty">—</span>';
    var want = daysSel && daysSel.value ? parseInt(daysSel.value, 10) : 0, msg, warn = false;
    if (!est) msg = l === "ja" ? "行きたい場所を選ぶと、必要な日数の目安が表示されます。" : "Choose where you'd like to go to see how many days you'll need.";
    else if (want && want < est.days) {
      warn = true;
      msg = l === "ja" ? "ご希望の" + want + "日間では、移動の時間が長くなります。行き先を減らすか、日数を延ばすことをおすすめします。"
        : want + " days would mean long stretches on the road. We'd suggest fewer places or a longer trip.";
    } else if (want) msg = l === "ja" ? "ご希望の" + want + "日間で回れます。" : want + " days is enough for these places.";
    else msg = l === "ja" ? "実際の日程は、ご相談のうえで決まります。" : "Your actual itinerary is worked out with you.";
    if (est && est.extra) msg += l === "ja" ? "（馬での旅・ボランティアの日数を含みます）" : " (Includes days for the horse trek or volunteering.)";
    note.textContent = msg;
    note.classList.toggle("is-warn", warn);
    var peek = form.querySelector("[data-slip-peek]");
    if (peek) peek.textContent = est ? (l === "ja" ? "日数の目安：" + est.days + "日間〜" : "About " + est.days + "+ days") : (l === "ja" ? "行きたい場所を選んでください" : "Choose where to go");

    var none = l === "ja" ? "未定" : "Not decided", sep = l === "ja" ? "、" : ", ";
    var areaTxt = areas.map(function (id) { var a = byId(AR, id); return a ? a.short[l] : id; }).join(sep);
    var actTxt = acts.map(function (id) { var a = byId(ACTS, id); return a ? a[l] : id; }).join(sep);
    var m = monthSel ? monthSel.value : "", season = m ? seasonOf(m) : null;
    var monthTxt = m ? selText(monthSel) + (season ? (l === "ja" ? "（" + season.name.ja + "・" + season.temp.ja + "）" : " (" + season.name.en + ", " + season.temp.en + ")") : "") : none;
    var rows = [
      [{ ja: "行きたい場所", en: "Places" }, areaTxt || none, !areaTxt],
      [{ ja: "やりたいこと", en: "Activities" }, actTxt || none, !actTxt],
      [{ ja: "時期", en: "When" }, monthTxt, !m],
      [{ ja: "日数", en: "Length" }, want ? selText(daysSel) : none, !want],
      [{ ja: "人数", en: "Group size" }, sizeSel && sizeSel.value ? selText(sizeSel) : none, !(sizeSel && sizeSel.value)]
    ];
    [["style", "undecided", { ja: "参加のかたち", en: "Trip type" }], ["diet", "none", { ja: "お食事", en: "Meals" }],
      ["interpreter", "no", { ja: "日本語通訳", en: "Interpreter" }], ["student", "no", { ja: "学生の方", en: "Students" }]].forEach(function (x) {
      var r = form.querySelector('input[name="' + x[0] + '"]:checked');
      if (r && r.value !== x[1]) { var sp = r.nextElementSibling.querySelector('[lang="' + l + '"]'); rows.push([x[2], sp ? sp.textContent : r.value, false]); }
    });
    form.querySelector("[data-slip-list]").innerHTML = rows.map(function (r) {
      return "<div><dt>" + r[0][l] + "</dt><dd" + (r[2] ? ' class="is-empty"' : "") + ">" + esc(r[1]) + "</dd></div>";
    }).join("");

    var estIn = form.querySelector("[data-slip-estimate]");
    if (estIn) estIn.value = est ? (l === "ja" ? est.days + "日間〜" : est.days + "+ days") : "";
    var exIn = form.querySelector("[data-slip-example]"), t = tourById(form.getAttribute("data-from") || "");
    if (exIn) exIn.value = t ? t.title[l] : "";
    var from = form.querySelector("[data-slip-from]");
    if (from) {
      from.hidden = !t;
      from.innerHTML = t ? bi({ ja: "参考にしたプラン：", en: "Based on: " }) + "<strong>" + bi(t.title) + '</strong> <button type="button" class="link-small" data-clear-from>' + bi({ ja: "取り消す", en: "Remove" }) + "</button>" : "";
    }
  }
  function loadPlan(id, scroll) {
    var form = document.querySelector("[data-plan-form]"), t = tourById(id);
    if (!form || !t) return;
    var p = t.picks || {};
    form.querySelectorAll('input[name="area"]').forEach(function (i) { i.checked = (p.areas || []).indexOf(i.value) >= 0; });
    form.querySelectorAll('input[name="act"]').forEach(function (i) { i.checked = (p.acts || []).indexOf(i.value) >= 0; });
    var d = form.querySelector('[name="days"]');
    if (d && d.querySelector('option[value="' + t.days + '"]')) d.value = String(t.days);
    form.setAttribute("data-from", t.id);
    updateSlip();
    if (scroll) {
      document.getElementById("plan").scrollIntoView({ behavior: "smooth", block: "start" });
      toast({ ja: "「" + t.title.ja + "」の内容を入力しました。行き先や日数は自由に変更できます。", en: "We've filled in “" + t.title.en + "”. Change anything you like." });
    }
  }
  function chipHtml(name, x) {
    var note = x.add ? ' <small class="chip-add">' + bi({ ja: "＋" + x.add + "日", en: "+" + x.add + " days" }) + "</small>" : "";
    return '<label class="chip"><input type="checkbox" name="' + name + '" value="' + x.id + '"><span>' + bi(x) + note + "</span></label>";
  }
  function initPlan() {
    var form = document.querySelector("[data-plan-form]");
    if (!form) return;
    form.querySelector('[data-render="place-chips"]').innerHTML = AR.map(function (a) { return chipHtml("area", a); }).join("");
    form.querySelector('[data-render="act-chips"]').innerHTML = ACTS.map(function (a) { return chipHtml("act", a); }).join("");
    var days = form.querySelector('[data-render="day-options"]');
    if (days) {
      var opts = "";
      for (var n = 4; n <= 21; n++) opts += optionHtml(String(n), { ja: n + "日間", en: n + " days" });
      days.insertAdjacentHTML("beforeend", opts + optionHtml("22", { ja: "22日間以上", en: "22 days or more" }));
    }
    form.addEventListener("change", updateSlip);
    form.addEventListener("reset", function () { form.removeAttribute("data-from"); setTimeout(updateSlip, 0); });
    document.addEventListener("click", function (e) {
      var f = e.target.closest("button[data-from]");
      if (f) { loadPlan(f.getAttribute("data-from"), true); return; }
      if (e.target.closest("[data-clear-from]")) { form.removeAttribute("data-from"); updateSlip(); return; }
      var s = e.target.closest("[data-season-month]");
      if (s) {
        form.querySelector('[name="month"]').value = s.getAttribute("data-season-month");
        updateSlip();
        document.getElementById("plan").scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    updateSlip();
  }

  function tagsHtml(ids) {
    return '<ul class="tags">' + (ids || []).map(function (id) { return "<li>" + bi(HL[id] || { ja: id, en: id }) + "</li>"; }).join("") + "</ul>";
  }
  function planCard(t) {
    var url = "tour.html?id=" + encodeURIComponent(t.id), p = priceBi(minPrice(t), true);
    return '<article class="plan-card' + (t.free ? " is-wide" : "") + '">' +
      '<a class="plan-card-media" href="' + url + '" tabindex="-1" aria-hidden="true">' +
      '<span class="plan-card-map">' + routeMap(t) + "</span>" +
      (t.img ? '<img src="' + t.img + '" alt="" loading="lazy"' + (t.imgPos ? ' style="object-position:' + t.imgPos + '"' : "") + ' onerror="this.remove()">' : "") +
      '<span class="plan-card-days">' + bi(daysBi(t.days)) + "</span></a>" +
      '<div class="plan-card-body">' +
      '<p class="plan-card-meta">' + bi(regionById(t.region)) + "<span>／</span>" + bi(t.season) + "</p>" +
      '<h3 class="plan-card-title"><a href="' + url + '">' + bi(t.title) + "</a></h3>" +
      '<p class="plan-card-lede">' + bi(t.lede) + "</p>" +
      tagsHtml(t.highlights) +
      '<dl class="plan-card-facts">' +
      "<div><dt>" + bi({ ja: "体力の目安", en: "Level" }) + "</dt><dd>" + bi(t.level) + "</dd></div>" +
      "<div><dt>" + bi({ ja: "宿泊", en: "Stays" }) + "</dt><dd>" + bi(t.stays) + "</dd></div>" +
      "<div><dt>" + bi({ ja: "料金", en: "Price" }) + "</dt><dd>" + (p ? bi(p) : bi({ ja: "お見積もり", en: "On request" })) + "</dd></div>" +
      "</dl>" +
      '<div class="plan-card-foot"><a class="btn btn-line btn-sm" href="' + url + '">' + bi({ ja: "日程を見る", en: "See the itinerary" }) + "</a>" +
      '<button type="button" class="btn-text" data-from="' + t.id + '">' + bi({ ja: "このプランをもとに相談する", en: "Use this as a starting point" }) + "</button></div>" +
      "</div></article>";
  }
  function renderPlans() {
    var box = document.querySelector('[data-render="plans"]');
    if (box) box.innerHTML = T.map(planCard).join("");
  }

  function renderSeasons() {
    var box = document.querySelector('[data-render="seasons"]');
    if (!box) return;
    box.innerHTML = S.map(function (s) {
      return '<article class="season season-' + s.id + '">' +
        '<p class="season-months">' + bi(s.label) + "</p>" +
        '<h3 class="display season-name">' + bi(s.name) + "</h3>" +
        '<p class="season-temp">' + bi(s.temp) + "</p>" +
        '<p class="season-text">' + bi(s.text) + "</p>" +
        '<button type="button" class="btn-text" data-season-month="' + s.months[0] + '">' + bi({ ja: "この時期の旅を相談する", en: "Ask about " + s.name.en.toLowerCase() + " trips" }) + "</button>" +
        "</article>";
    }).join("");
  }

  function initFaq() {
    var list = document.querySelector('[data-render="faq-list"]');
    if (!list) return;
    list.innerHTML = FAQ.items.map(function (it) {
      var hay = (it.q.ja + it.q.en + it.a.ja + it.a.en).toLowerCase();
      return '<details data-cat="' + it.c + '" data-hay="' + esc(hay) + '"><summary>' + bi(it.q) + '</summary><div class="answer">' + bi(it.a, "p") + "</div></details>";
    }).join("");
    var tabs = document.querySelector('[data-render="faq-tabs"]');
    var cats = [{ id: "all", ja: "すべて", en: "All" }].concat(FAQ.cats);
    tabs.insertAdjacentHTML("beforeend", cats.map(function (c) {
      var n = c.id === "all" ? FAQ.items.length : FAQ.items.filter(function (i) { return i.c === c.id; }).length;
      return '<input type="radio" name="faq-cat" id="fc-' + c.id + '" value="' + c.id + '"' + (c.id === "all" ? " checked" : "") + ">" +
        '<label for="fc-' + c.id + '">' + bi({ ja: c.ja, en: c.en }) + ' <span class="count">' + n + "</span></label>";
    }).join(""));
    var search = document.querySelector("[data-faq-search]");
    var empty = document.querySelector("[data-faq-empty]");
    function run() {
      var cat = (document.querySelector('input[name="faq-cat"]:checked') || {}).value || "all";
      var q = (search.value || "").trim().toLowerCase(), shown = 0;
      list.querySelectorAll("details").forEach(function (d) {
        var ok = (cat === "all" || d.getAttribute("data-cat") === cat) && (!q || d.getAttribute("data-hay").indexOf(q) >= 0);
        d.hidden = !ok;
        if (ok) shown++;
      });
      if (empty) empty.hidden = shown > 0;
    }
    tabs.addEventListener("change", run);
    search.addEventListener("input", run);
    run();
  }

  function renderReviews() {
    var sec = document.querySelector("[data-reviews-section]"), box = document.querySelector('[data-render="reviews"]');
    if (!sec || !box || !RV.length) return;
    sec.hidden = false;
    box.innerHTML = RV.map(function (r) {
      var t = tourById(r.tour);
      return '<figure class="review"><p class="stars" aria-label="' + r.rating + ' / 5">' + "★★★★★".slice(0, r.rating) + '<span class="off">' + "★★★★★".slice(r.rating) + "</span></p>" +
        "<blockquote>" + bi(r.text, "p") + "</blockquote>" +
        "<figcaption>" + esc(r.name) + (r.from ? " · " + bi(r.from) : "") + (t ? " · " + bi(t.title) : "") + "</figcaption></figure>";
    }).join("");
  }

  function initCredits() {
    var btns = document.querySelectorAll("[data-open-credits]");
    if (!CR.length) { btns.forEach(function (b) { b.hidden = true; }); return; }
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-open-credits]");
      if (!b) return;
      openModal('<h2 class="display modal-title" id="modal-title">' + bi({ ja: "写真のクレジット", en: "Photo credits" }) + "</h2>" +
        "<p>" + bi({ ja: "下の写真は、Wikimedia Commons と Flickr で公開されているものを、各ライセンスに従って使用しています（サイズの変更・切り抜き・一部のぼかしをしています）。そのほかの写真は、Blue Sky Travel が撮影したものです。",
          en: "The photos below are from Wikimedia Commons and Flickr and are used under their licences (resized, cropped and in places blurred). All other photos are our own." }) + "</p>" +
        '<ul class="credits">' + CR.map(function (c) {
          return '<li><a href="' + esc(c.source) + '" target="_blank" rel="noopener">' + esc(c.title) + "</a><br>" + esc(c.author || "") + " ／ " +
            (c.license_url ? '<a href="' + esc(c.license_url) + '" target="_blank" rel="noopener">' + esc(c.license) + "</a>" : esc(c.license)) + "</li>";
        }).join("") + "</ul>", b);
    });
  }

  function renderPhotos() {
    var track = document.querySelector('[data-render="photos"]');
    if (!track) return;
    track.innerHTML = PH.map(function (p) {
      return '<figure class="photo-slide"><img src="' + p.src + '" alt="" loading="lazy" onerror="this.parentNode.remove()"><figcaption>' + bi(p.caption) + "</figcaption></figure>";
    }).join("");
  }
  function initCarousels() {
    document.querySelectorAll("[data-carousel]").forEach(function (el) {
      var track = el.querySelector(".carousel-track"), prev = el.querySelector("[data-prev]"), next = el.querySelector("[data-next]"), count = el.querySelector(".carousel-count");
      function slides() { return Array.prototype.slice.call(track.children); }
      if (!slides().length) return;
      function padL() { return parseFloat(getComputedStyle(track).paddingLeft) || 0; }
      function current() {
        var best = 0, dist = Infinity, p = padL();
        slides().forEach(function (s, i) { var d = Math.abs(s.offsetLeft - p - track.scrollLeft); if (d < dist) { dist = d; best = i; } });
        return best;
      }
      function update() {
        var n = slides().length, atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
        prev.disabled = track.scrollLeft <= 4; next.disabled = atEnd;
        el.classList.toggle("is-static", prev.disabled && next.disabled);
        count.textContent = (atEnd ? n : current() + 1) + " / " + n;
      }
      function go(i) { var s = slides(); track.scrollTo({ left: s[Math.max(0, Math.min(s.length - 1, i))].offsetLeft - padL() }); }
      prev.addEventListener("click", function () { go(current() - 1); });
      next.addEventListener("click", function () { go(current() + 1); });
      track.addEventListener("keydown", function (e) {
        if (e.target !== track) return;
        if (e.key === "ArrowRight") { e.preventDefault(); go(current() + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); go(current() - 1); }
      });
      var ticking = false;
      track.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(function () { update(); ticking = false; }); } });
      window.addEventListener("resize", update);
      window.addEventListener("load", update);
      update();
    });
  }

  function initHeroSlides() {
    var fig = document.querySelector("[data-hero-slides]");
    if (!fig) return;
    var stage = fig.querySelector(".hero-slides"), dots = fig.querySelector(".hero-dots"), cap = fig.querySelector(".hero-caption"), btn = fig.querySelector("[data-hero-pause]");
    var list = (C.heroImages || []).filter(function (i) { return i && i.src; });
    var wait = (C.heroInterval || 5) * 1000;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var results = [], pending = list.length, slides = [], cur = 0, timer = null, held = false;
    if (!pending) return;
    list.forEach(function (item, i) {
      var img = new Image();
      img.className = "hero-slide"; img.alt = "";
      if (item.position) img.style.objectPosition = item.position;
      img.onload = function () { results[i] = { img: img, item: item }; done(); };
      img.onerror = function () { done(); };
      img.src = item.src;
    });
    function done() { if (--pending === 0) start(); }
    function show(i) {
      cur = (i + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.img.classList.toggle("is-active", k === cur); });
      Array.prototype.forEach.call(dots.children, function (d, k) { d.classList.toggle("is-active", k === cur); });
      var c = slides[cur].item.caption;
      if (c && (c.ja || c.en)) { cap.innerHTML = bi({ ja: esc(c.ja || c.en), en: esc(c.en || c.ja) }); cap.hidden = false; } else cap.hidden = true;
    }
    function play() { stop(); timer = setInterval(function () { if (!held) show(cur + 1); }, wait); }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    function start() {
      slides = results.filter(Boolean);
      if (!slides.length) return;
      slides.forEach(function (s) { stage.appendChild(s.img); });
      fig.classList.add("has-photos");
      dots.innerHTML = slides.length > 1 ? slides.map(function () { return "<li></li>"; }).join("") : "";
      show(0);
      if (slides.length < 2) return;
      btn.hidden = false;
      if (reduce) { btn.setAttribute("aria-pressed", "true"); return; }
      play();
    }
    btn.addEventListener("click", function () {
      var paused = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!paused));
      if (paused) play(); else stop();
    });
    fig.addEventListener("mouseenter", function () { held = true; });
    fig.addEventListener("mouseleave", function () { held = false; });
    fig.addEventListener("focusin", function () { held = true; });
    fig.addEventListener("focusout", function () { held = false; });
  }

  function optionHtml(value, o) {
    return '<option value="' + esc(value) + '" data-ja="' + esc(o.ja) + '" data-en="' + esc(o.en) + '">' + esc(o[lang()]) + "</option>";
  }
  function renderOptions(scope) {
    scope = scope || document;
    scope.querySelectorAll('[data-render="month-options"]').forEach(function (sel) {
      sel.insertAdjacentHTML("beforeend", OPEN_MONTHS.map(function (m) { return optionHtml(String(m), monthBi(m)); }).join(""));
    });
  }

  var dlg, dlgBody, lastFocus;
  function initModal() {
    dlg = document.getElementById("modal");
    if (!dlg) return;
    dlgBody = dlg.querySelector(".modal-body");
    dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", function () { if (lastFocus) lastFocus.focus(); });
  }
  function openModal(html, opener) {
    if (!dlg) return;
    lastFocus = opener || document.activeElement;
    dlgBody.innerHTML = html;
    fillConfig(dlgBody);
    applyLang(lang());
    var title = dlgBody.querySelector(".modal-title");
    if (title) dlg.setAttribute("aria-labelledby", "modal-title"); else dlg.removeAttribute("aria-labelledby");
    if (!dlg.open) dlg.showModal();
    if (title) { title.setAttribute("tabindex", "-1"); title.focus(); }
  }

  function toast(o) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.innerHTML = bi(o);
    el.classList.add("is-on");
    clearTimeout(toast.t);
    toast.t = setTimeout(function () { el.classList.remove("is-on"); }, 3600);
  }

  function fieldValue(wrap) {
    var l = lang(), vals = [];
    wrap.querySelectorAll("input, select, textarea").forEach(function (inp) {
      if (inp.type === "radio" || inp.type === "checkbox") {
        if (!inp.checked) return;
        var s = inp.nextElementSibling, t = s && (s.querySelector('[lang="' + l + '"]') || s);
        vals.push(t ? t.textContent.trim() : inp.value);
      } else if (inp.tagName === "SELECT") {
        vals.push(inp.options[inp.selectedIndex].textContent.trim());
      } else if (inp.value.trim()) vals.push(inp.value.trim());
    });
    return vals.join(l === "ja" ? "、" : ", ");
  }
  function summaryRows(form) {
    var l = lang();
    return Array.prototype.map.call(form.querySelectorAll("[data-sum-ja]"), function (w) { return [w.getAttribute("data-sum-" + l), fieldValue(w) || "—"]; });
  }
  function summaryHtml(rows) {
    return '<dl class="summary">' + rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") + "</dl>";
  }
  function sendForm(form, head, okMsg) {
    var rows = summaryRows(form);
    if (C.formEndpoint) {
      fetch(C.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("send failed");
          openModal(head + bi(okMsg, "p") + summaryHtml(rows));
          form.reset();
        })
        .catch(function () {
          openModal(head + '<p class="notice">' + bi({ ja: "送信できませんでした。しばらくしてからもう一度お試しください。", en: "We couldn't send this. Please try again in a little while." }) + "</p>" + summaryHtml(rows));
        });
      return;
    }
    var chat = chatActions(rows);
    if (!chat.main) {
      openModal(head + '<p class="notice">' + bi({ ja: "現在、フォームの送信は準備中です。下の内容は、まだ送信されていません。", en: "The form isn't connected yet. The details below have not been sent." }) + "</p>" + summaryHtml(rows));
      return;
    }
    openModal(head + '<p class="notice">' + bi({ ja: "まだ送信されていません。内容をご確認のうえ、下のボタンからお送りください。", en: "This hasn't been sent yet. Check the details, then send them with the button below." }) + "</p>" +
      summaryHtml(rows) + '<div class="modal-actions">' + chat.main + chat.copy + '</div><p class="hint">' + esc(chat.note) + "</p>");
    dlgBody.querySelectorAll("[data-copy]").forEach(function (el) {
      el.addEventListener("click", function () {
        copyText(chat.text).then(function (ok) {
          var b = dlgBody.querySelector("button[data-copy]");
          if (!ok || !b) return;
          b.textContent = chat.copied;
          clearTimeout(b._t);
          b._t = setTimeout(function () { b.textContent = chat.copyLabel; }, 2600);
        });
      });
    });
  }
  function requestText(rows) {
    var ja = lang() === "ja";
    return [ja ? "【旅のご相談】" : "Trip request"].concat(
      rows.filter(function (r) { return r[1] && r[1] !== "—"; }).map(function (r) { return r[0] + (ja ? "：" : ": ") + r[1]; })
    ).join("\n");
  }
  function chatActions(rows) {
    var ja = lang() === "ja", ch = C.channels || {}, text = requestText(rows), enc = encodeURIComponent(text);
    var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    var ig = /instagram\.com\/([^\/?#]+)/.exec(ch.instagram || "");
    var mail = C.contactEmail ? mailHref(ja ? "モンゴル旅行の相談" : "Trip to Mongolia", text) : "";
    var mailNote = ja ? "「メールで送る」を押すと、上の内容が入ったメールの作成画面が開きます。開かないときは、" + C.contactEmail + " あてに、コピーした内容をお送りください。"
      : "\"Send by email\" opens a new email with these details filled in. If nothing opens, paste the copied details into an email to " + C.contactEmail + ".";
    var out = { text: text, main: "", note: "", copyLabel: ja ? "内容をコピー" : "Copy the details", copied: ja ? "コピーしました" : "Copied" };
    function link(href, label, copyFirst, cls) {
      return '<a class="btn ' + (cls || "btn-door") + '" ' + linkAttrs(href) + (copyFirst ? " data-copy" : "") + ">" + label + "</a>";
    }
    if (ja && ch.line) {
      var deep = mobile && ch.lineId ? "https://line.me/R/oaMessage/" + encodeURIComponent(ch.lineId) + "/?" + enc : "";
      out.main = link(deep || ch.line, "LINEで送る", !deep);
      out.note = deep ? "LINEのトーク画面が、上の内容が入力された状態で開きます。そのまま送信してください。"
        : "ボタンを押すと、上の内容がコピーされ、LINEの友だち追加のページが開きます。トークに貼り付けてお送りください。";
    } else if (ch.whatsapp) {
      out.main = link("https://wa.me/" + String(ch.whatsapp).replace(/\D/g, "") + "?text=" + enc, ja ? "WhatsAppで送る" : "Send on WhatsApp", false);
      out.note = ja ? "WhatsAppが、上の内容が入力された状態で開きます。そのまま送信してください。" : "WhatsApp opens with these details filled in. Just press send.";
    } else if (mail) {
      out.main = link(mail, ja ? "メールで送る" : "Send by email", true);
      out.note = mailNote;
      mail = "";
    } else if (ig) {
      out.main = link("https://ig.me/m/" + ig[1], ja ? "InstagramのDMで送る" : "Send by Instagram DM", true);
      out.note = ja ? "ボタンを押すと、上の内容がコピーされ、Instagramが開きます。メッセージに貼り付けてお送りください。"
        : "The button copies these details and opens Instagram. Paste them into a message to us.";
    }
    if (mail) {
      out.main += link(mail, ja ? "メールで送る" : "Send by email", true, "btn-line");
      out.note += (ja ? "" : " ") + mailNote;
    }
    out.copy = '<button type="button" class="btn-text" data-copy>' + out.copyLabel + "</button>";
    return out;
  }
  function copyText(text) {
    function legacy() {
      var ta = document.createElement("textarea"), ok = false;
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      (dlg && dlg.open ? dlg : document.body).appendChild(ta);
      ta.select();
      try { ok = document.execCommand("copy"); } catch (e) { /* コピーできない環境では何もしない */ }
      ta.remove();
      return ok;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text).then(function () { return true; }, legacy);
    return Promise.resolve(legacy());
  }
  function initForms() {
    var form = document.querySelector("[data-plan-form]");
    if (!form) return;
    var sendHint = form.querySelector("[data-send-hint]");
    if (sendHint && !C.formEndpoint) sendHint.innerHTML = bi({ ja: "次の画面で内容をご確認のうえ、お送りいただけます。ご相談とお見積もりは無料です。", en: "You'll see a summary next, and can send it to us from there. Enquiries and quotes are free." });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      sendForm(form, '<h2 class="display modal-title" id="modal-title">' + bi({ ja: "ご相談の内容", en: "Your request" }) + "</h2>",
        { ja: "送信しました。内容を確認のうえ、メールでご連絡します。", en: "Sent. We'll read it and reply by email." });
    });
    var p = new URLSearchParams(location.search);
    if (p.get("month")) { var m = form.querySelector('[name="month"]'); if (m.querySelector('option[value="' + CSS.escape(p.get("month")) + '"]')) m.value = p.get("month"); }
    if (p.get("from")) loadPlan(p.get("from"), false);
    updateSlip();
    if (p.get("from") || p.get("month")) window.addEventListener("load", function () {
      setTimeout(function () { var c = document.getElementById("plan"); if (c) c.scrollIntoView(); }, 150);
    });
  }

  function initDock() {
    var dock = document.querySelector("[data-dock]");
    if (!dock) return;
    var plan = document.getElementById("plan"), inPlan = false;
    function upd() { dock.classList.toggle("is-on", window.scrollY > 500 && !inPlan); }
    if (plan && "IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { inPlan = en[0].isIntersecting; upd(); }, { rootMargin: "0px 0px -20% 0px" }).observe(plan);
    }
    window.addEventListener("scroll", upd, { passive: true });
    upd();
  }

  function renderTourPage() {
    var box = document.querySelector('[data-render="tour-page"]');
    if (!box) return;
    var t = tourById(new URLSearchParams(location.search).get("id"));
    if (!t) {
      box.innerHTML = '<section class="section"><div class="wrap"><h1 class="display h2">' + bi({ ja: "ページが見つかりません", en: "Page not found" }) + "</h1>" +
        '<p class="lead">' + bi({ ja: "お探しのモデルプランは、変更または削除された可能性があります。", en: "The itinerary you're looking for may have been changed or removed." }) + "</p>" +
        '<p><a class="btn btn-door" href="index.html#plans">' + bi({ ja: "モデルプラン一覧へ", en: "See all sample itineraries" }) + "</a></p></div></section>";
      return;
    }
    document.body.setAttribute("data-title-ja", t.title.ja + "｜モデルプラン｜Blue Sky Travel");
    document.body.setAttribute("data-title-en", t.title.en + " | Sample itinerary | Blue Sky Travel");
    var nights = nightsOf(t), inc = C.included || {};
    var draft = inc.status !== "fixed" ? ' <span class="draft-note">' + bi({ ja: "（予定）", en: "(provisional)" }) + "</span>" : "";
    var ask = "index.html?from=" + encodeURIComponent(t.id) + "#plan";
    function list(arr) { return "<ul>" + (arr || []).map(function (x) { return "<li>" + bi(x) + "</li>"; }).join("") + "</ul>"; }
    function h2(o, extra) { return '<h2 class="display h2">' + bi(o) + (extra || "") + "</h2>"; }

    var head =
      '<section class="page-head tour-head">' +
      '<div class="wrap tour-head-inner"><div class="tour-head-copy">' +
      '<nav class="breadcrumb" aria-label="パンくずリスト" data-ja="パンくずリスト" data-en="Breadcrumb" data-i18n-attr="aria-label"><ol>' +
      '<li><a href="index.html">' + bi({ ja: "ホーム", en: "Home" }) + "</a></li>" +
      '<li><a href="index.html#plans">' + bi({ ja: "モデルプラン", en: "Sample itineraries" }) + "</a></li>" +
      '<li aria-current="page">' + bi(t.title) + "</li></ol></nav>" +
      '<p class="tour-head-meta"><span class="plan-badge">' + bi({ ja: "モデルプラン", en: "Sample itinerary" }) + "</span><span>" + bi(regionById(t.region)) + "</span></p>" +
      '<h1 class="display page-title">' + bi(t.title) + "</h1>" +
      '<p class="page-lead">' + bi(t.lede) + "</p>" +
      '<dl class="tour-facts">' +
      "<div><dt>" + bi({ ja: "日数", en: "Length" }) + "</dt><dd>" + bi(daysBi(t.days)) + "</dd></div>" +
      "<div><dt>" + bi({ ja: "おすすめの時期", en: "Best months" }) + "</dt><dd>" + bi(t.season) + "</dd></div>" +
      "<div><dt>" + bi({ ja: "体力の目安", en: "Level" }) + "</dt><dd>" + bi(t.level) + "</dd></div>" +
      "<div><dt>" + bi({ ja: "宿泊", en: "Stays" }) + "</dt><dd>" + bi(t.stays) + "</dd></div>" +
      "</dl>" +
      '<div class="tour-actions">' +
      '<a class="btn btn-door" href="' + ask + '">' + bi({ ja: "このプランをもとに相談する", en: "Use this as a starting point" }) + "</a>" +
      '<button type="button" class="link-on-sky" data-share>' + bi({ ja: "共有する", en: "Share" }) + "</button>" +
      '<button type="button" class="link-on-sky" data-copy-link>' + bi({ ja: "リンクをコピー", en: "Copy link" }) + "</button>" +
      "</div></div>" +
      '<figure class="tour-photo">' + routeMap(t) + (t.img ? '<img src="' + t.img + '" alt=""' + (t.imgPos ? ' style="object-position:' + t.imgPos + '"' : "") + ' onerror="this.remove()">' : "") + "</figure>" +
      "</div>" + gerSvg() + "</section>";

    var notice = '<div class="sample-notice"><div class="wrap"><p><strong>' + bi({ ja: "このページはモデルプラン（一例）です。", en: "This is a sample itinerary." }) + "</strong> " +
      bi({ ja: "行き先・日数・宿は、ご希望に合わせて変更できます。料金は、内容が決まってからお見積もりします。", en: "Places, length and accommodation can all be changed to suit you. We quote once the plan is settled." }) + "</p></div></div>";

    var tabDefs = [["sights", { ja: "見どころ", en: "Highlights" }], ["itinerary", { ja: "日程表", en: "Itinerary" }], ["route", { ja: "地図と宿泊", en: "Map & stays" }],
      ["guide", { ja: "プランの詳細", en: "Plan details" }], ["price", { ja: "料金", en: "Price" }]];
    var tabs = '<nav class="tour-tabs" aria-label="このページの内容" data-ja="このページの内容" data-en="On this page" data-i18n-attr="aria-label"><div class="wrap">' +
      tabDefs.map(function (x) { return '<a href="#' + x[0] + '">' + bi(x[1]) + "</a>"; }).join("") + "</div></nav>";

    var sights = '<section class="section" id="sights"><div class="wrap">' +
      '<div class="head-split">' + h2({ ja: "見どころ", en: "Highlights" }) + "</div>" +
      '<div class="sights">' + (t.sights || []).map(function (s) {
        return '<article class="sight">' + (s.img ? '<img src="' + s.img + '" alt="" loading="lazy" onerror="this.remove()">' : "") +
          '<div class="sight-body"><h3 class="h3">' + bi(s.title) + "</h3><p>" + bi(s.text) + "</p></div></article>";
      }).join("") + "</div></div></section>";

    var days = '<section class="section band-white" id="itinerary"><div class="wrap">' +
      '<div class="head-split">' + h2({ ja: "日程表", en: "Itinerary" }) +
      '<p class="lead">' + bi(t.daysLead || { ja: t.days + "日間で回る場合の一例です。日数を増やしたり、訪れる順番を変えたりできます。", en: "One way to do it in " + t.days + " days. You can add days or change the order." }) + "</p></div>" +
      '<ol class="days">' + numberedDays(t).map(function (x) {
        var d = x.day, foot = [], many = x.to > x.from;
        if (d.drive) foot.push("<div><dt>" + bi({ ja: "移動", en: "Travel" }) + "</dt><dd>" + bi(d.drive) + "</dd></div>");
        if (d.meals) foot.push("<div><dt>" + bi({ ja: "食事", en: "Meals" }) + "</dt><dd>" + bi(d.meals) + "</dd></div>");
        if (d.stay) foot.push("<div><dt>" + bi({ ja: "宿泊", en: "Stay" }) + "</dt><dd>" + bi(d.stay) + (d.amen ? '<span class="day-amen">（' + bi(d.amen) + "）</span>" : "") + "</dd></div>");
        return '<li class="day" id="day-' + x.from + '"><div class="day-head"><span class="day-no">' + bi(many ? { ja: x.from + "〜" + x.to + "日目", en: "Days " + x.from + "–" + x.to } : { ja: x.from + "日目", en: "Day " + x.from }) + "</span>" +
          '<h3 class="day-title">' + bi(d.title) + "</h3></div>" +
          (d.text ? '<p class="day-text">' + bi(d.text) + "</p>" : "") +
          '<ol class="day-items">' + d.items.map(function (it) { return '<li><span class="day-time">' + esc(it[0]) + "</span><span>" + bi({ ja: esc(it[1]), en: esc(it[2]) }) + "</span></li>"; }).join("") + "</ol>" +
          (foot.length ? '<dl class="day-foot">' + foot.join("") + "</dl>" : "") + "</li>";
      }).join("") + "</ol>" +
      '<p class="m-note">' + bi({ ja: "時刻は目安です。天候や道路の状況により、予定が前後することがあります。", en: "Times are approximate and may shift with weather and road conditions." }) + "</p>" +
      (t.alt && t.alt.length ? '<details class="more-box"><summary>' + bi({ ja: "逆回りのルート", en: "The same route in the opposite direction" }) + "</summary>" +
        t.alt.map(function (a) { return '<p class="alt-route">' + routeText(a) + "</p>"; }).join("") + "</details>" : "") +
      "</div></section>";

    var stops = stopsOf(t);
    var route = '<section class="section band-silk" id="route"><div class="wrap">' +
      '<div class="head-split">' + h2({ ja: "地図と宿泊", en: "Map and stays" }) + "</div>" +
      '<div class="route-grid"><figure class="route-map">' + routeMap(t) + '<figcaption><span class="ub-key">' + bi({ ja: "ウランバートル（集合・解散）", en: "Ulaanbaatar (start and end)" }) + "</span></figcaption></figure>" +
      '<div><p class="route-text">' + (t.free ? bi({ ja: "行き先は決まっていません。地図の点線は、行き先の例です。", en: "There is no fixed route. The dotted lines on the map are examples." }) : routeText(t.route)) + "</p>" +
      (t.free ? '<dl class="ways">' + (t.ways || []).map(function (w) { return "<div><dt>" + bi(w.name) + "</dt><dd>" + bi(w.text) + "</dd></div>"; }).join("") + "</dl></div></div>" :
      '<ol class="stops">' + stops.map(function (id, i) {
        var ns = []; nights.forEach(function (n) { if (n.place === id) ns = ns.concat(n.nights); });
        return '<li><span class="stop-no">' + (i + 1) + '</span><span class="stop-name">' + bi(placeName(id)) + '</span><span class="stop-nights">' + bi({ ja: ns.length + "泊", en: ns.length + (ns.length === 1 ? " night" : " nights") }) + "</span></li>";
      }).join("") + "</ol></div></div>") +
      '<div class="table-wrap"><table class="stay-table"><caption>' + bi({ ja: "宿泊先の一覧", en: "Where you stay" }) + "</caption><thead><tr>" +
      "<th scope=\"col\">" + bi({ ja: "泊", en: "Night" }) + "</th><th scope=\"col\">" + bi({ ja: "場所", en: "Place" }) + "</th><th scope=\"col\">" + bi({ ja: "宿泊先", en: "Stay" }) + "</th><th scope=\"col\">" + bi({ ja: "設備", en: "Facilities" }) + "</th></tr></thead><tbody>" +
      nights.map(function (n) {
        return "<tr><th scope=\"row\">" + bi(nightsBi(n.nights)) + "</th><td>" + bi(placeName(n.place)) + "</td><td>" + bi(n.stay) + "</td><td>" + (n.amen ? bi(n.amen) : "–") + "</td></tr>";
      }).join("") + "</tbody></table></div>" +
      '<p class="m-note">' + bi({ ja: "宿の種類は変更できます。ご希望があればお知らせください。", en: "Accommodation types can be changed. Tell us what you prefer." }) + "</p>" +
      "</div></section>";

    var guide = '<section class="section" id="guide"><div class="wrap">' +
      '<div class="head-split">' + h2({ ja: "プランの詳細", en: "Plan details" }) + "</div>" +
      '<div class="fit-grid">' +
      '<div class="fit"><h3 class="h3">' + bi({ ja: "おすすめの方", en: "Good for" }) + "</h3>" + list(t.forWhom) + "</div>" +
      '<div class="fit"><h3 class="h3">' + bi({ ja: "体力の目安", en: "How demanding it is" }) + '</h3><p class="fit-level">' + bi(t.level) + "</p><p>" + bi(t.levelNote || { ja: "", en: "" }) + "</p></div>" +
      '<div class="fit"><h3 class="h3">' + bi({ ja: "持ち物の目安", en: "What to bring" }) + "</h3>" + list(t.pack) + "</div>" +
      "</div>" +
      (t.notes && t.notes.length ? '<div class="plan-notes"><h3 class="h3">' + bi({ ja: "このプランの注意点", en: "Good to know" }) + "</h3>" + list(t.notes) + "</div>" : "") +
      '<h3 class="arrange-title">' + bi({ ja: "プランの変更例", en: "Ways to change this plan" }) + "</h3>" +
      '<dl class="arrange">' + (t.arrange || []).map(function (a) { return "<div><dt>" + bi(a.label) + "</dt><dd>" + bi(a.text) + "</dd></div>"; }).join("") + "</dl>" +
      "</div></section>";

    var hasPrice = t.price && BANDS.some(function (b) { return t.price[b[0]] != null; });
    var priceBlock = hasPrice
      ? '<table class="price-table"><caption>' + bi({ ja: "お一人あたりの料金の目安", en: "Approximate price per person" }) + "</caption><tbody>" +
        BANDS.map(function (b) { var p = priceBi(t.price[b[0]], false); return "<tr><th scope=\"row\">" + bi(b[1]) + "</th><td>" + (p ? bi(p) : bi({ ja: "お見積もり", en: "On request" })) + "</td></tr>"; }).join("") + "</tbody></table>"
      : '<p class="price-text">' + bi({ ja: "料金は、行き先・日数・人数・時期によって変わります。ご希望をうかがったうえで、お見積もりします。人数が多いほどお一人あたりの料金は下がり、大学生・高校生の方には割引があります。",
        en: "Prices depend on the places, length, group size and season, so we quote once we know what you'd like. Larger groups pay less per person, and students travel at a reduced rate." }) + "</p>";
    var price = '<section class="section band-silk" id="price"><div class="wrap">' +
      '<div class="head-split">' + h2({ ja: "料金", en: "Price" }) + "</div>" +
      priceBlock +
      '<h3 class="arrange-title">' + bi({ ja: "料金に含まれるもの", en: "What the price includes" }) + draft + "</h3>" +
      '<div class="incl-grid">' +
      '<div class="incl incl-yes"><h4 class="h3">' + bi({ ja: "含まれるもの", en: "Included" }) + "</h4>" + list(t.included || inc.yes) + "</div>" +
      '<div class="incl incl-no"><h4 class="h3">' + bi({ ja: "含まれないもの", en: "Not included" }) + "</h4>" + list(t.notIncluded || inc.no) + "</div>" +
      '<div class="incl incl-note"><h4 class="h3">' + bi({ ja: "ご注意", en: "Please note" }) + "</h4>" + list(inc.notes) + "</div>" +
      "</div>" +
      '<p class="m-note">' + bi({ ja: "お申し込みとお支払いの方法は、プランが決まりましたらご案内します。", en: "We'll explain how to book and pay once your plan is settled." }) + "</p>" +
      "</div></section>";

    var others = T.filter(function (x) { return x.id !== t.id; }).slice(0, 3);
    var more = others.length ? '<section class="section" id="more-plans"><div class="wrap"><div class="head-split">' + h2({ ja: "ほかのモデルプラン", en: "Other sample itineraries" }) + "</div>" +
      '<div class="plan-grid">' + others.map(planCard).join("") + "</div></div></section>" : "";

    var bar = '<div class="sticky-bar"><div class="wrap sticky-inner"><p><strong>' + bi(t.title) + "</strong> " + '<span class="sticky-sub">' + bi({ ja: "ご相談・お見積もりは無料です", en: "Enquiries and quotes are free" }) + "</span></p>" +
      '<a class="btn btn-door" href="' + ask + '">' + bi({ ja: "このプランをもとに相談する", en: "Ask about this plan" }) + "</a></div></div>";

    box.innerHTML = head + notice + tabs + sights + days + route + guide + price + more + bar;
    document.body.classList.add("has-sticky-bar");

    var links = box.querySelectorAll(".tour-tabs a");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) { a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      tabDefs.forEach(function (x) { var s = document.getElementById(x[0]); if (s) io.observe(s); });
    }
    box.addEventListener("click", function (e) {
      if (e.target.closest("[data-copy-link]")) copyLink();
      if (e.target.closest("[data-share]")) {
        if (navigator.share) navigator.share({ title: document.title, url: location.href }).catch(function () { /* 閉じただけ */ });
        else copyLink();
      }
      var f = e.target.closest("button[data-from]");
      if (f) location.href = "index.html?from=" + encodeURIComponent(f.getAttribute("data-from")) + "#plan";
    });
  }
  function copyLink() {
    var done = function () { toast({ ja: "リンクをコピーしました", en: "Link copied" }); };
    if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(done, done); else done();
  }
  function gerSvg() {
    return '<svg class="ger" viewBox="0 0 48 30" aria-hidden="true" focusable="false"><path d="M3 13 24 4l21 9z" fill="#fff"/><rect x="5.5" y="13" width="37" height="17" fill="#fff"/><rect x="21" y="18" width="6" height="12" fill="#E2582B"/><rect x="21.5" y="2.4" width="5" height="2.6" fill="#fff"/></svg>';
  }

  function initLinePage() {
    var add = document.getElementById("line-add");
    if (!add) return;
    var ch = C.channels || {}, id = ch.lineId || "", ua = navigator.userAgent;
    if (ch.line) add.href = ch.line;
    if (id) {
      document.getElementById("line-id").textContent = id;
      var app = /Android/i.test(ua)
        ? "intent://ti/p/" + id + "#Intent;scheme=line;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;package=jp.naver.line.android;end"
        : /iPhone|iPad|iPod/i.test(ua) ? "line://ti/p/" + id : "";
      if (app) {
        document.getElementById("line-app").href = app;
        document.getElementById("line-app-item").hidden = false;
      }
    }
    document.getElementById("line-id-copy").addEventListener("click", function () {
      copyText(id).then(function (ok) { toast(ok ? { ja: "IDをコピーしました", en: "ID copied" } : { ja: "コピーできませんでした", en: "Could not copy" }); });
    });
    var ig = /instagram\.com\/([^\/?#]+)/.exec(ch.instagram || "");
    if (ig) {
      document.getElementById("line-dm-link").href = "https://ig.me/m/" + ig[1];
      document.getElementById("line-dm").hidden = false;
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initLinePage();
    renderTourPage();
    renderPlanLinks();
    renderPlans();
    renderSeasons();
    renderPhotos();
    renderReviews();
    renderOptions();
    renderAskMenus();
    renderChannels();
    fillConfig();
    initPlan();
    applyLang(lang());
    initHeader();
    initAsk();
    initVideo();
    initHeroSlides();
    initFaq();
    initModal();
    initCredits();
    initCarousels();
    initForms();
    initDock();
  });
})();
