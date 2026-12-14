/* brscargo.net: everything live on the pages.
   - picks the right download for this computer
   - fills version, date and file sizes from the latest GitHub release
   - live strip: server status, players online, world map, season ladder
     (account.brscargo.net, read-only public endpoints)
   - patch notes from CHANGELOG.md (the same notes the game shows)
   Every part fails quietly: the page still works with none of it. */
(function () {
  "use strict";
  var REL = "https://api.github.com/repos/ZOMGERZ/BRS-CARGO-INSTALLER/releases/latest";
  var ACC = "https://account.brscargo.net";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function setText(sel, t) { $$(sel).forEach(function (el) { el.textContent = t; }); }
  function getJSON(url) {
    return fetch(url, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  var MON = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  function shortDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso || ""); if (!m) return "";
    return parseInt(m[3], 10) + " " + MON[parseInt(m[2], 10) - 1] + " " + m[1];
  }

  // ---- downloads -------------------------------------------------------
  var ua = navigator.userAgent || "";
  var os = /Windows/i.test(ua) ? "win" : (/Linux|X11|CrOS/i.test(ua) && !/Android/i.test(ua)) ? "linux" : null;
  if (os) {
    var rec = $('.dl a[data-os="' + os + '"]');
    if (rec) {
      $$(".dl a.rec").forEach(function (a) { a.classList.remove("rec"); });
      $$('.dl a[data-os="' + os + '"]').forEach(function (a) { a.classList.add("rec"); });
      $$("[data-main-dl]").forEach(function (b) {
        b.href = rec.href;
        var t = b.querySelector("[data-main-dl-text]");
        if (t) t.textContent = os === "win" ? "Download for Windows" : "Download for Linux";
      });
    }
  } else {
    // Phones and Macs: send the big button to the download list instead.
    $$("[data-main-dl]").forEach(function (b) {
      b.href = b.getAttribute("data-fallback") || "/download/";
      var t = b.querySelector("[data-main-dl-text]"); if (t) t.textContent = "Download free";
    });
  }

  var latestTag = null;
  var notesReady = null;
  getJSON(REL).then(function (rel) {
    latestTag = rel.tag_name || null;
    var v = (rel.tag_name || "").replace(/^v/i, "");
    if (v) setText("[data-ver]", v);
    if (rel.published_at) setText("[data-rel-date]", shortDate(rel.published_at));
    var assets = {}, packs = 0;
    (rel.assets || []).forEach(function (a) { assets[a.name] = a; if (/^BRS-CARGO-Data-/.test(a.name)) packs += a.size; });
    $$("[data-file]").forEach(function (el) {
      var a = assets[el.getAttribute("data-file")]; if (!a) return;
      el.href = a.browser_download_url;
      $$("[data-size]", el).forEach(function (s) { s.textContent = Math.round(a.size / 1048576) + " MB"; });
    });
    var setup = assets["BRS-CARGO-Setup.exe"];
    if (setup) setText("[data-setup-size]", Math.round(setup.size / 1048576) + " MB");
    if (packs) setText("[data-packs-size]", (packs / 1073741824).toFixed(1) + " GB");
    if (notesReady) notesReady();
  }).catch(function () {});

  // ---- live: server, players, world map, ladder -----------------------
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }
  function liveDown() {
    // Can't reach the accounts server (down, or an older one that doesn't
    // let this site read it yet). Don't claim anything we can't see.
    $$(".status").forEach(function (s) { s.hidden = true; });
    setText("[data-live-server]", "128 Hz servers");
    setText("[data-live-online]", "—");
    var note = $("[data-map-note]"); if (note) note.textContent = "The live map isn't reachable right now";
    var list = $("[data-ladder]"); if (list && /Loading/.test(list.textContent)) list.innerHTML = '<li class="empty">The ladder isn\'t reachable right now. See it at <a class="link" href="https://account.brscargo.net/ladder">account.brscargo.net/ladder</a>.</li>';
  }
  function liveUp(st) {
    var up = st.server_up !== false;
    $$(".status").forEach(function (s) { s.hidden = false; s.classList.toggle("up", up); s.classList.toggle("down", !up); });
    setText("[data-status-text]", up ? "Server online" : "Server offline");
    $$("[data-live-server]").forEach(function (el) { el.textContent = up ? "Online · 128 Hz" : "Offline"; el.classList.toggle("ok", up); el.classList.toggle("bad", !up); });
    if (typeof st.online === "number") setText("[data-live-online]", plural(st.online, "player", "players"));
  }
  function drawMap(w) {
    var stage = $("[data-world-stage]"); if (!stage || !w) return;
    $$(".pt,.srv", stage).forEach(function (n) { n.remove(); });
    // The game's map: equirectangular, latitude 78 (top) to -56 (bottom).
    function pos(el, lat, lon) {
      el.style.left = ((lon + 180) / 360 * 100) + "%";
      el.style.top = ((78 - lat) / 134 * 100) + "%";
    }
    (w.cells || []).slice(0, 120).forEach(function (c) {
      var d = document.createElement("span");
      d.className = "pt" + (c.match ? "" : " menu");
      d.title = (c.country || "Somewhere") + ": " + plural((c.menu || 0) + (c.match || 0), "player", "players");
      pos(d, c.lat, c.lon); stage.appendChild(d);
    });
    (w.servers || []).forEach(function (s) {
      var d = document.createElement("span"); d.className = "srv"; d.title = "Server: " + s.name;
      pos(d, s.lat, s.lon); stage.appendChild(d);
    });
    var note = $("[data-map-note]");
    if (note) note.textContent = plural(w.online || 0, "player", "players") + " online · " + (w.playing || 0) + " in a match";
  }
  function ladder(l) {
    var list = $("[data-ladder]"); if (!list) return;
    var rows = (l && l.rows) || [];
    if (l && l.season && l.season.name) setText("[data-season]", l.season.name);
    if (!l) return;
    if (!rows.length) { list.innerHTML = '<li class="empty">No ladder points yet this season. Be the first.</li>'; return; }
    setText("[data-top-player]", rows[0].username);
    list.innerHTML = rows.slice(0, 10).map(function (r) {
      return '<li><span class="pl">' + esc(r.place) + '</span><span>' + esc(r.username) + '</span><span class="sp">' + esc(r.sp) + " SP</span></li>";
    }).join("");
  }
  function live() {
    getJSON(ACC + "/api/status").then(liveUp).catch(function () {
      // Older accounts server: no /api/status yet. The world map says enough.
      return getJSON(ACC + "/api/world").then(function (w) { liveUp({ online: w.online }); drawMap(w); }).catch(liveDown);
    });
    if ($("[data-world-stage]")) getJSON(ACC + "/api/world").then(drawMap).catch(function () {});
  }
  if ($(".status") || $("[data-live-server]")) {
    live();
    setInterval(function () { if (!document.hidden) live(); }, 30000);
    if ($("[data-ladder]") || $("[data-top-player]")) getJSON(ACC + "/api/ladder?limit=10").then(ladder).catch(function () { ladder(null); });
  }

  // ---- patch notes -----------------------------------------------------
  function vnum(v) { var p = String(v).replace(/^v/i, "").split("."); return [0, 1, 2].map(function (i) { return parseInt(p[i] || "0", 10) || 0; }); }
  function vcmp(a, b) { a = vnum(a); b = vnum(b); for (var i = 0; i < 3; i++) { if (a[i] !== b[i]) return a[i] - b[i]; } return 0; }
  function parseChangelog(text) {
    var out = [], cur = null, sec = null;
    text = text.replace(/<!--[\s\S]*?-->/g, "");
    text.split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim(), m;
      if ((m = /^##\s+v?([0-9][0-9.]*)\s*(?:[·|]\s*(.+))?$/.exec(line))) { cur = { v: m[1], date: (m[2] || "").trim(), hl: "", secs: [] }; sec = null; out.push(cur); return; }
      if (!cur) return;
      if ((m = /^###\s+(.+)$/.exec(line))) { sec = { title: m[1], items: [] }; cur.secs.push(sec); return; }
      if ((m = /^[-*]\s+(.+)$/.exec(line))) { if (!sec) { sec = { title: "Changes", items: [] }; cur.secs.push(sec); } sec.items.push(m[1]); return; }
      if (line && line[0] !== "#") { if (!cur.secs.length) cur.hl += (cur.hl ? " " : "") + line; else if (sec && sec.items.length) sec.items[sec.items.length - 1] += " " + line; }
    });
    return out;
  }
  function kind(t) { t = t.toLowerCase(); return /^(new|added)/.test(t) ? "new" : /^(improv|changed|better)/.test(t) ? "imp" : /^(fix|hotfix)/.test(t) ? "fix" : "oth"; }
  var GLYPH = { "new": "+ ", imp: "▲ ", fix: "✓ ", oth: "" };
  function anchor(v) { return "v" + v.replace(/\./g, "-"); }
  function prettyDate(d) { var s = shortDate(d); return s || ""; }

  var homeNote = $("[data-latest-note]");
  var notesPage = $("[data-notes]");
  if (homeNote || notesPage) {
    fetch("/CHANGELOG.md", { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : null; }).then(function (t) {
      if (!t) return;
      var all = parseChangelog(t);
      function released() { return all.filter(function (e) { return latestTag ? vcmp(e.v, latestTag) <= 0 : !!e.date; }); }
      function render() {
        var list = released(); if (!list.length) return;
        if (homeNote) renderHome(list[0]);
        if (notesPage) renderNotes(list);
      }
      notesReady = render;
      render();
    }).catch(function () {});
  }

  function renderHome(e) {
    var h = '<div class="row"><h2 class="h3">Update ' + esc(e.v) + '</h2><span class="label">' + esc(prettyDate(e.date)) + "</span></div>";
    if (e.hl) h += '<p class="hl">' + esc(e.hl) + "</p>";
    var shown = 0;
    e.secs.forEach(function (s) {
      if (shown >= 4) return;
      var k = kind(s.title), items = s.items.slice(0, 4 - shown); shown += items.length;
      h += '<h3 class="' + k + '">' + GLYPH[k] + esc(s.title) + "</h3><ul>" + items.map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") + "</ul>";
    });
    h += '<a class="link" href="/patch-notes/#' + anchor(e.v) + '">All patch notes →</a>';
    homeNote.innerHTML = h;
  }

  var filter = "all", query = "";
  function renderNotes(list) {
    var vers = $("[data-vers]"), box = $("[data-entries]");
    var q = query.trim().toLowerCase();
    var html = "", vhtml = "", count = 0;
    list.forEach(function (e, i) {
      var secs = e.secs.map(function (s) {
        var k = kind(s.title);
        if (filter !== "all" && k !== filter) return null;
        var items = s.items.filter(function (it) { return !q || it.toLowerCase().indexOf(q) >= 0 || e.v.indexOf(q) === 0; });
        return items.length ? { k: k, title: s.title, items: items } : null;
      }).filter(Boolean);
      var hlHit = !q || e.hl.toLowerCase().indexOf(q) >= 0;
      if (!secs.length && !(filter === "all" && q && hlHit && e.hl)) return;
      count++;
      var id = anchor(e.v);
      function hi(t) { var s = esc(t); if (!q) return s; var i2 = s.toLowerCase().indexOf(esc(q).toLowerCase()); return i2 < 0 ? s : s.slice(0, i2) + "<mark>" + s.slice(i2, i2 + esc(q).length) + "</mark>" + s.slice(i2 + esc(q).length); }
      html += '<article class="entry card" id="' + id + '"><div class="row"><h2 class="h3" style="font-size:40px">Update ' + esc(e.v) + '</h2><span class="label">' + esc(prettyDate(e.date)) +
        ' · <button type="button" class="copy" data-copy="' + id + '">Copy link</button></span></div>' +
        (e.hl ? '<p class="hl">' + hi(e.hl) + "</p>" : "") +
        secs.map(function (s) { return '<h3 class="' + s.k + '">' + GLYPH[s.k] + esc(s.title) + "</h3><ul>" + s.items.map(function (it) { return "<li>" + hi(it) + "</li>"; }).join("") + "</ul>"; }).join("") +
        "</article>";
      vhtml += '<a href="#' + id + '"' + (i === 0 ? ' class="on"' : "") + ">" + esc(e.v) + "<span>" + (i === 0 ? "LATEST" : esc(prettyDate(e.date).replace(/ \d{4}$/, ""))) + "</span></a>";
    });
    box.innerHTML = html || '<p class="body">Nothing matches that. Try another word.</p>';
    vers.innerHTML = vhtml;
    setText("[data-notes-count]", count + (count === 1 ? " update" : " updates"));
    $$(".copy", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var url = location.origin + location.pathname + "#" + b.getAttribute("data-copy");
        (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy link"; }, 1500); }).catch(function () { location.hash = b.getAttribute("data-copy"); });
      });
    });
    if (location.hash && !q && filter === "all") { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  if (notesPage) {
    var input = $("#note-search");
    if (input) input.addEventListener("input", function () { query = input.value; if (notesReady) notesReady(); });
    $$("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.getAttribute("data-filter");
        $$("[data-filter]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        if (notesReady) notesReady();
      });
    });
  }

  // ---- world page: system map tabs ------------------------------------
  var sys = $("[data-sysmap]");
  if (sys) {
    var pick = function (id) {
      $$("[data-world]", sys).forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-world") === id ? "true" : "false"); });
      $$("[data-panel]", sys).forEach(function (p) { p.hidden = p.getAttribute("data-panel") !== id; });
      $$("[data-ring]", sys).forEach(function (g) { g.classList.toggle("on", g.getAttribute("data-ring") === id); });
    };
    $$("[data-world]", sys).forEach(function (b) { b.addEventListener("click", function () { pick(b.getAttribute("data-world")); }); });
    $$("[data-ring]", sys).forEach(function (g) { g.style.cursor = "pointer"; g.addEventListener("click", function () { pick(g.getAttribute("data-ring")); }); });
    pick("haven");
  }
})();
