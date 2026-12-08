// Plugin mode: widget plugins for Mirmire's home page, and Big Picture plugins that draw the whole of Big Picture.
// A plugin is plugin.json + a web page (index.html) + any files it uses.
// The preview runs the page in a sandboxed iframe with a stand-in for the app's window.mirmire API and sample data.

import { SAMPLE_GAMES, SYSTEM } from "./data.js";
import { resolveColors } from "./preview.js";
import { icon } from "./icons.js";

export const SIZES = [
  ["small", "Small", "1 × 1", 1, 1],
  ["wide", "Wide", "2 × 1", 2, 1],
  ["medium", "Medium", "2 × 2", 2, 2],
  ["large", "Large", "4 × 2", 4, 2],
  // Every row of a page of widgets: three in this preview, two on a short screen, more on a tall one.
  ["tall", "Tall", "2 × the page", 2, 3],
  ["full", "Full", "4 × the page", 4, 3],
];

export const PERMISSIONS = [
  ["internet", "Use the internet", "Load images or data from the web, for example weather or news"],
  ["library", "See your games and open them", "mirmire.games.recent(), all(), open(id) and play(id), covers with mirmire.games.art(), and consoles with mirmire.systems.all()"],
  ["achievements", "See RetroAchievements stats", "mirmire.achievements(): points, rank, this week, streak"],
  ["ai", "Ask Mirmire's AI about games", "mirmire.ai.ask() for a tip about a game; mirmire.ai.chat() on a full-screen page"],
  ["system", "See how busy the device is", "mirmire.system.stats(): processor, graphics, memory, storage, temperature and battery; needs plugin API 5"],
];

export const TEMPLATES = [
  { id: "blank", name: "Blank", detail: "A starting point that remembers how often it's selected", sizes: ["wide", "small"], permissions: [] },
  { id: "pixel-pet", name: "Mochi", detail: "A pixel creature to feed: a simple version of Mirmire's Pixel Pal", sizes: ["small", "wide", "medium"], permissions: [] },
  { id: "led-clock", name: "LED clock", detail: "A glowing retro clock", sizes: ["small", "wide", "large"], permissions: [] },
  { id: "game-of-the-day", name: "Game of the day", detail: "Picks a game from your library each day", sizes: ["wide", "medium"], permissions: ["library"] },
  { id: "trophy-meter", name: "Trophy meter", detail: "This week's RetroAchievements points toward a goal", sizes: ["wide"], permissions: ["achievements"] },
  { id: "big-picture", name: "Game Wall", detail: "A whole Big Picture: a wall of covers you move around with the D-pad", kind: "bigpicture", sizes: [], permissions: ["library"] },
  { id: "ledger", name: "Ledger", detail: "A whole Big Picture made of text: plain rows with dotted leaders, and one cover for the game you're on", kind: "bigpicture", sizes: [], permissions: ["library"] },
  { id: "timeline", name: "Timeline", detail: "A whole Big Picture: your games along a line in the order they came out, year by year", kind: "bigpicture", sizes: [], permissions: ["library"] },
  { id: "crossbar", name: "Crossbar", detail: "A whole Big Picture: consoles along a bar, games down a column, over a moving wave, with the weather", kind: "bigpicture", sizes: [], permissions: ["library", "internet"] },
];

/** What a plugin is: a widget on the Home page, or the whole of Big Picture. */
export const KINDS = [
  ["widget", "Widget", "A card on the Home page"],
  ["bigpicture", "Big Picture", "The whole screen, driven by a controller"],
];
/** The first window.mirmire with Big Picture plugins; their plugin.json asks for it, so an older Mirmire says it needs a newer one. */
export const BIG_PICTURE_API = 4;
export const isBigPicture = (P) => P.plugin.kind === "bigpicture";

export function blankPlugin() {
  return { kind: "widget", description: "", sizes: ["wide"], defaultSize: "wide", permissions: [], code: "", template: "", files: {}, previewSize: "wide", previewTheme: "firstlight" };
}

export async function loadTemplate(id) {
  const r = await fetch(`assets/plugins/${id}.html`);
  return r.text();
}

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function pluginManifest(P) {
  const p = P.plugin;
  const sizes = SIZES.map((s) => s[0]).filter((s) => p.sizes.includes(s));
  if (isBigPicture(P)) return {
    id: P.id, name: P.name, ...(P.author ? { author: P.author } : {}), version: 1,
    ...(p.description ? { description: p.description } : {}),
    kind: "bigpicture", entry: "index.html", permissions: p.permissions, api: BIG_PICTURE_API,
  };
  return {
    id: P.id, name: P.name, ...(P.author ? { author: P.author } : {}), version: 1,
    ...(p.description ? { description: p.description } : {}),
    entry: "index.html", sizes, defaultSize: sizes.includes(p.defaultSize) ? p.defaultSize : sizes[0], permissions: p.permissions,
  };
}

export function pluginProblems(P) {
  const out = [];
  if (!P.plugin.code.trim()) out.push(["code", "Write the plugin's page, or start from a template."]);
  if (!isBigPicture(P) && !P.plugin.sizes.length) out.push(["options", "Choose at least one size."]);
  return out;
}

// ---------------------------------------------------------------------- Panels

export function codePanel(P) {
  const p = P.plugin;
  return `<h2>Code</h2>
    <p class="lede">A plugin is a small web page. It gets your theme's colors as CSS variables (<code>--primary</code>, <code>--on-surface</code>…) and talks to Mirmire through <code>window.mirmire</code>. The preview updates as you type.${isBigPicture(P) ? " A Big Picture fills the screen and hears the controller as <code>mirmire:button</code> events." : ""}</p>
    <h3>Start from a template</h3>
    <div class="stack">${TEMPLATES.map((t) => `<button class="tplrow ${p.template === t.id ? "on" : ""}" data-ptemplate="${t.id}">
      <b>${esc(t.name)}${t.kind === "bigpicture" ? " · Big Picture" : ""}</b><span>${esc(t.detail)}${t.permissions.length ? ` · needs ${t.permissions.join(", ")}` : ""}</span></button>`).join("")}</div>
    <h3>index.html</h3>
    <textarea class="code" id="pcode" spellcheck="false" autocapitalize="off" autocomplete="off">${esc(p.code)}</textarea>
    <h3>Other files (optional)</h3>
    <div class="stack">${Object.entries(p.files).map(([name, f]) => `<div class="drop"><div class="thumb">${icon("category", 22)}</div>
      <div><b>${esc(name)}</b><small>${Math.round(f.size / 1024)} KB · use it as "${esc(name)}"</small></div>
      <div class="tools"><button class="iconbtn" data-pfile-remove="${esc(name)}">✕</button></div></div>`).join("")}
      <div class="drop"><div class="thumb">${icon("add", 22)}</div><div><b>Add images, fonts or sounds</b><small>Refer to them by name, like src="sprite.png"</small></div>
        <input type="file" multiple data-pfiles></div></div>
    <p class="hint">See <a href="../PLUGINS.html" target="_blank" rel="noopener">the plugins guide</a> for everything <code>window.mirmire</code> offers.</p>`;
}

export function optionsPanel(P, presets) {
  const p = P.plugin;
  const big = isBigPicture(P);
  return `<h2>Options</h2>
    <p class="lede">${big ? "What your Big Picture is allowed to do. Players see the permissions when they install it." : "The sizes your widget supports and what it's allowed to do. Players see the permissions when they install it."}</p>
    <h3>Kind</h3>
    <div class="chips">${KINDS.map(([k, l, d]) => `<button class="chip ${p.kind === k ? "on" : ""}" data-pkind="${k}">${l} <small style="opacity:.7">${d}</small></button>`).join("")}</div>
    ${big ? `<p class="hint">A Big Picture needs Mirmire with plugin API ${BIG_PICTURE_API}. Players choose it in <b>Settings › Layout › Big Picture style</b>. Start always opens Mirmire's own menu, and so does B when your page doesn't use it.</p>` : `<h3>Sizes</h3>
    <div class="chips">${SIZES.map(([k, l, d]) => `<button class="chip ${p.sizes.includes(k) ? "on" : ""}" data-psize="${k}">${l} <small style="opacity:.7">${d}</small></button>`).join("")}</div>
    <p class="hint">The cards here are roomy. On a phone held sideways a row is only about 90 pixels, so a card can be as short as 82: Wide 472 × 82, Medium 472 × 183, Large 962 × 183. Keep text at 11 pixels or more, as in <code>font-size: max(.6em, 11px)</code>, and on a short card show less (fewer rows, no second lines) rather than smaller text.</p>
    <h3>Starts as</h3>
    <div class="chips">${SIZES.filter(([k]) => p.sizes.includes(k)).map(([k, l]) => `<button class="chip ${p.defaultSize === k ? "on" : ""}" data-pdefault="${k}">${l}</button>`).join("")}</div>`}
    <h3>Permissions</h3>
    ${PERMISSIONS.map(([k, l, d]) => `<div class="toggle"><div><b>${l}</b><div class="hint">${d}</div></div><input type="checkbox" class="switch" data-pperm="${k}" ${p.permissions.includes(k) ? "checked" : ""}></div>`).join("")}
    <p class="hint">Every plugin can draw itself, ${big ? "hear the controller" : "react to being selected"} and keep a little data of its own (<code>mirmire.storage</code>).</p>
    <h3>Preview with theme</h3>
    <div class="chips">${presets.map((t) => `<button class="chip ${p.previewTheme === t.id ? "on" : ""}" data-ptheme="${t.id}">${esc(t.name)}</button>`).join("")}</div>`;
}

// ---------------------------------------------------------------------- Preview

/** The fake window.mirmire for the preview, mirroring the app's API (see PluginWidget.kt). */
function shim(P, theme, base) {
  const perms = P.plugin.permissions;
  const big = isBigPicture(P);
  // A Big Picture needs a library worth scrolling: the sample games a few times over.
  const sample = big ? [0, 1, 2, 3].flatMap((round) => SAMPLE_GAMES.map((g) => ({ ...g, title: round ? `${g.title} ${["", "II", "III", "IV"][round]}` : g.title }))) : SAMPLE_GAMES;
  const systems = [...new Set(sample.map((g) => g.system))].map((id) => ({ id, name: SYSTEM[id]?.[1] || id, games: sample.filter((g) => g.system === id).length,
    onDevice: sample.filter((g, i) => g.system === id && i % 2 === 0).length, color: SYSTEM[id]?.[3] || "#7C9CFF" }));
  const games = sample.map((g, i) => ({
    id: i + 1, title: g.title, system: g.system, systemName: SYSTEM[g.system]?.[1] || g.system,
    cover: g.box ? new URL(g.box, base).href : "", favorite: i === 1, lastPlayed: i < 3 ? Date.now() - i * 864e5 : 0,
    playTimeMinutes: [200, 45, 12, 0, 300, 0][i] || 0, onDevice: i % 2 === 0,
    added: Date.now() - i * 6048e5, year: g.year || 1989 + (i * 7) % 16, genre: g.genre || "", rating: [4.5, 4, 3.5, 0, 5, 3][i % 6], status: i === 0 ? "playing" : "",
    description: `${g.title}: a sample description, so you can lay out a game's details.`, developer: g.dev || "", publisher: "", released: g.year ? String(g.year) : "",
    players: g.players || "", playCount: i < 3 ? 4 - i : 0, achievements: 24, achievementsEarned: i < 3 ? 9 - i * 3 : 0,
  }));
  // games.all() and recent() return the short form; games.get(id) adds these.
  const DETAILS = ["description", "developer", "publisher", "released", "players", "playCount", "achievements", "achievementsEarned"];
  const ach = { user: "player", points: 2350, rank: 48210, weekUnlocks: 6, weekPoints: 42, streakDays: 3, mastered: 2, beaten: 5 };
  return `<script>
(function () {
  var perms = ${JSON.stringify(perms)}, full = ${JSON.stringify(games)}, systems = ${JSON.stringify(systems)}, ach = ${JSON.stringify(ach)}, store = {};
  var big = ${JSON.stringify(big)}, details = ${JSON.stringify(DETAILS)};
  var games = full.map(function (g) { var s = {}; Object.keys(g).forEach(function (k) { if (details.indexOf(k) < 0) s[k] = g[k]; }); return s; });
  function byId(list, id) { return list.filter(function (g) { return g.id === Number(id); })[0] || null; }
  function say(text) { parent.postMessage({ mirmireSay: text }, '*'); }
  function bigOnly(what) { if (!big) console.warn('window.mirmire: ' + what + ' is for Big Picture plugins (choose Big Picture under Options)'); return big; }
  function allow(p) { if (perms.indexOf(p) < 0) { console.warn('window.mirmire: add "' + p + '" to permissions to use this'); return false; } return true; }
  var t = ${JSON.stringify(theme)};
  var r = document.documentElement.style;
  Object.keys(t.colors).forEach(function (k) { r.setProperty('--' + k.replace(/[A-Z]/g, function (c) { return '-' + c.toLowerCase(); }), t.colors[k]); });
  // The same in every theme: a favorite's heart, gold (ratings, trophies) and "worked / on the device".
  r.setProperty('--favorite', '#FF6B8A'); r.setProperty('--gold', '#FFC23D'); r.setProperty('--success', '#4FD18B');
  r.background = 'transparent';
  window.mirmire = {
    version: ${BIG_PICTURE_API}, size: ${JSON.stringify(big ? "bigpicture" : P.plugin.previewSize)}, rows: ${big ? 0 : (SIZES.find((s) => s[0] === P.plugin.previewSize) || [0, 0, 0, 0, 1])[4]}, host: "mirmire", theme: t,
    storage: { get: function (k) { return k in store ? store[k] : null; }, set: function (k, v) { if (v == null) delete store[k]; else store[k] = String(v); } },
    games: {
      recent: function (n) { return allow('library') ? games.filter(function (g) { return g.lastPlayed; }).slice(0, n || 5) : []; },
      all: function () { return allow('library') ? games : []; },
      open: function (id) { var g = allow('library') && byId(games, id); if (g) say('In Mirmire, this opens "' + g.title + '"'); },
      get: function (id) { return allow('library') ? byId(full, id) : null; },
      play: function (id) { var g = allow('library') && byId(games, id); if (g) say('In Mirmire, this starts "' + g.title + '"'); },
      favorite: function (id, on) {
        if (!allow('library') || !bigOnly('games.favorite()')) return;
        [byId(games, id), byId(full, id)].forEach(function (g) { if (g) g.favorite = on !== false; });
        window.dispatchEvent(new Event('mirmire:library'));
      },
      // In Mirmire this is an address Mirmire answers itself, whatever kind you ask for; here it's the sample cover.
      art: function (id) { var g = byId(games, id); return g ? g.cover : ''; },
      // The sample games have no videos: none says "video": true, and this is an address with nothing behind it.
      video: function () { return ''; },
      // The sample games have no manuals either: none says "manual": true.
      manual: function (id) { var g = allow('library') && byId(games, id); if (g) say('In Mirmire, this opens the manual of "' + g.title + '"'); },
      // In the preview, the first sample game is "being played".
      playing: function () { return allow('library') ? games[0] : null; }
    },
    systems: {
      all: function () { return allow('library') ? systems.map(function (s) { return { id: s.id, name: s.name, games: s.games, onDevice: s.onDevice }; }) : []; },
      // A stand-in picture: the console's short name on its color.
      icon: function (id) {
        var s = systems.filter(function (x) { return x.id === id; })[0] || { color: '#7C9CFF' };
        return 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 120"><rect width="200" height="120" rx="22" fill="' + s.color +
          '"/><text x="100" y="74" font-family="system-ui,sans-serif" font-size="40" font-weight="800" text-anchor="middle" fill="#fff">' + String(id).toUpperCase() + '</text></svg>');
      }
    },
    bigPicture: {
      menu: function () { if (bigOnly('bigPicture.menu()')) say("In Mirmire, this opens Mirmire's own menu: quick settings, Settings and Exit"); },
      settings: function () { if (bigOnly('bigPicture.settings()')) say('In Mirmire, this opens Settings'); },
      search: function () { if (bigOnly('bigPicture.search()')) say("In Mirmire, this opens the quick menu's search"); },
      exit: function () { if (bigOnly('bigPicture.exit()')) say('In Mirmire, this leaves Big Picture'); },
      select: function () {},
      screenEffect: function (name) { if (bigOnly('bigPicture.screenEffect()')) say(name ? 'In Mirmire, games started from here get the "' + name + '" screen effect in RetroArch' : 'In Mirmire, games start with their own screen effect again'); }
    },
    achievements: function () { return allow('achievements') ? ach : null; },
    // Sample readings that move a little each time; in Mirmire they're the device's own (API 5).
    system: {
      stats: function () {
        if (!allow('system')) return null;
        var t = Date.now() / 1000, cpu = Math.round(40 + 25 * Math.sin(t / 3) + 8 * Math.random());
        return {
          cpu: { usage: cpu, speed: Math.round(cpu * 0.8), cores: [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) {
            var max = i < 4 ? 2000 : 3200; return { mhz: Math.round(max * (0.25 + 0.7 * Math.random())), maxMhz: max }; }) },
          gpu: { usage: Math.round(cpu * 0.6) }, ram: { used: 5300, total: 7600 }, disk: { used: 201000, total: 238000 },
          temp: { cpu: 48.3, gpu: 46.1, battery: 31.2, status: 'normal' }, battery: { level: 82, charging: true }
        };
      },
      tools: function () { if (allow('system')) say('In Mirmire, this opens Settings › Tools'); }
    },
    // In Mirmire the request is made by Mirmire itself, so CORS doesn't apply (API 6); the preview has only the browser's
    // fetch(), so a server that doesn't allow this page's origin answers with status 0 here and works on the device.
    http: function (url, o) {
      o = o || {};
      var headers = Object.assign({}, o.headers || {}), body = o.body;
      if (body != null && typeof body !== 'string') { body = JSON.stringify(body); if (!headers['Content-Type']) headers['Content-Type'] = 'application/json'; }
      function done(r) { r.json = function () { try { return JSON.parse(r.body); } catch (e) { return null; } }; return r; }
      if (!allow('internet')) return Promise.resolve(done({ ok: false, status: 0, error: 'Not allowed', headers: {}, body: '' }));
      return fetch(String(url), { method: o.method || 'GET', headers: headers, body: body == null ? undefined : body }).then(function (r) {
        var h = {}; r.headers.forEach(function (v, k) { h[k] = v; });
        var read = o.as === 'dataUrl' ? r.blob().then(function (blob) { return new Promise(function (ok) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.readAsDataURL(blob); }); }) : r.text();
        return read.then(function (text) { return done({ ok: r.ok, status: r.status, headers: h, body: text }); });
      }, function (e) { return done({ ok: false, status: 0, error: String(e && e.message || e) + ' (in the preview, the server must allow this page with CORS)', headers: {}, body: '' }); });
    },
    // A web socket (API 7). In Mirmire it's opened by Mirmire, so ws:// on the player's own network and selfSigned work; the
    // preview has only the browser's WebSocket, which this page can open to wss:// addresses with a trusted certificate.
    socket: function (url) {
      var s = { url: String(url), readyState: 0, onopen: null, onmessage: null, onclose: null, onerror: null,
        send: function (text) { if (s.readyState !== 1) throw new Error('The web socket is not open'); ws.send(String(text)); }, close: function () { s.readyState = 2; if (ws) ws.close(); } }, ws = null;
      function end(d) { if (s.readyState === 3) return; s.readyState = 3; if (d.error && s.onerror) s.onerror(d); if (s.onclose) s.onclose(d); }
      setTimeout(function () {
        if (!allow('internet')) return end({ code: 0, error: 'Not allowed' });
        try { ws = new WebSocket(s.url); } catch (e) { return end({ code: 0, error: String(e && e.message || e) + ' (the preview can only open wss:// addresses)' }); }
        ws.onopen = function () { s.readyState = 1; if (s.onopen) s.onopen({}); };
        ws.onmessage = function (e) { if (typeof e.data === 'string' && s.onmessage) s.onmessage({ data: e.data }); };
        ws.onerror = function () { end({ code: 0, error: "Can't connect (in the preview, only wss:// with a trusted certificate works)" }); };
        ws.onclose = function (e) { end({ code: e.code, reason: e.reason }); };
      }, 0);
      return s;
    },
    certificates: { forget: function () {} },
    // Servers Mirmire is connected to (RomM libraries, Home Assistant; API 6). The preview has none: in Mirmire, list()
    // gives the player's own, and request() is signed in by Mirmire.
    servers: {
      list: function () { if (perms.indexOf('romm') < 0 && perms.indexOf('homeassistant') < 0) { allow('romm'); return []; } console.info('mirmire.servers.list(): in Mirmire this lists the RomM libraries and Home Assistant the player connected; the preview has none'); return []; },
      request: function () { return Promise.resolve({ ok: false, status: 0, error: 'No servers in the preview', headers: {}, body: '', json: function () { return null; } }); }
    },
    // Mirmire draws this above the widget; the preview shows it along the top.
    bubble: function (text, o) {
      o = o || {};
      var b = document.getElementById('__bubble') || document.body.appendChild(Object.assign(document.createElement('div'), { id: '__bubble' }));
      b.style.cssText = 'position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:99;max-width:90%;padding:5px 11px;border-radius:14px;font:600 13px system-ui;' +
        'background:var(--surface-variant,#333);color:var(--on-surface-variant,#eee);border:1.5px solid ' + (o.ai ? 'var(--tertiary,#f8a)' : 'var(--outline,#666)');
      b.textContent = (o.ai ? 'AI · ' : '') + text; b.hidden = false;
      clearTimeout(b.__t); b.__t = setTimeout(function () { b.hidden = true; }, Number(o.ms) || 2600);
    },
    openSettings: function () { console.info('mirmire.openSettings(): in Mirmire this opens your options page'); },
    openPage: function (path) { console.info('mirmire.openPage("' + path + '"): in Mirmire this opens that page full screen'); },
    close: function () {},
    // Sample answers: in Mirmire they come from the AI the player set up in Settings › AI.
    ai: (function () {
      var on = true;
      function later(r) { return new Promise(function (ok) { setTimeout(function () { ok(r); }, 700); }); }
      function title(id) { var g = games.filter(function (x) { return x.id === id; })[0]; return g ? g.title : 'this game'; }
      return {
        status: function () { return allow('ai') ? { enabled: on, ready: true, provider: 'preview', providerLabel: 'Preview (sample answers)' } : null; },
        ask: function (kind, gameId) {
          if (!allow('ai')) return later({ ok: false, error: 'Not allowed' });
          if (!on) return later({ ok: false, error: 'AI is off' });
          return later({ ok: true, text: kind === 'collection' ? 'Sample: try ' + title(2) + ' next, it plays great after ' + title(1) + '!'
            : 'Sample tip for ' + title(gameId) + ': the AI line goes here.' });
        },
        chat: function (messages) {
          if (!allow('ai')) return later({ ok: false, error: 'Not allowed' });
          var last = (messages || []).slice(-1)[0];
          return later({ ok: true, text: 'Sample reply to "' + (last ? last.text : '') + '". In Mirmire, the AI answers here.' });
        },
        test: function () { return later({ ok: true, text: 'Hi friend!' }); },
        configure: function (o) { if (o && typeof o.enabled === 'boolean') on = o.enabled; return this.status(); },
        settings: function () { console.info('mirmire.ai.settings(): in Mirmire this opens Settings › AI'); }
      };
    })()
  };
  // Big Picture: the keyboard stands in for a controller. Arrows, Enter = A, Esc or Backspace = B, X, Y, Q and E = L1 and R1,
  // 1 and 3 = L2 and R2, Tab = Select, M = Start (which is Mirmire's, like B when the page doesn't use it).
  var KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'a', Escape: 'b', Backspace: 'b',
    x: 'x', y: 'y', q: 'l1', e: 'r1', '1': 'l2', '3': 'r2', Tab: 'select', m: 'start' };
  function press(name, repeat) {
    if (name === 'start') return window.mirmire.bigPicture.menu();
    if (name === 'a' && repeat) return;
    var taken = !window.dispatchEvent(new CustomEvent('mirmire:button', { detail: { button: name, repeat: !!repeat }, cancelable: true }));
    if (name === 'b' && !taken) window.mirmire.bigPicture.menu();
  }
  if (big) {
    window.addEventListener('keydown', function (e) {
      var t = e.target, name = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (!name || e.ctrlKey || e.metaKey || e.altKey || (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      e.preventDefault(); press(name, e.repeat);
    });
    // Keys pressed while the preview isn't the focused frame are passed in by Theme Studio.
    window.addEventListener('message', function (e) { if (e.data && e.data.mirmireButton) press(e.data.mirmireButton, !!e.data.repeat); });
  }
  window.addEventListener('error', function (e) { parent.postMessage({ mirmireError: e.message + ' (line ' + e.lineno + ')' }, '*'); });
  var log = console.warn; console.warn = function (m) { parent.postMessage({ mirmireError: String(m) }, '*'); log.apply(console, arguments); };
})();
</script>`;
}

/** The page as the iframe gets it: the API added first, and extra files swapped for their in-browser addresses. */
export function previewDoc(P, theme, fileUrl) {
  let html = P.plugin.code || "<body></body>";
  for (const name of Object.keys(P.plugin.files)) {
    const u = fileUrl(name);
    const n = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    html = html.replace(new RegExp(`(["'(])\\.?/?${n}(["')])`, "g"), `$1${u}$2`);
  }
  const s = shim(P, theme, location.href);
  const head = html.match(/<head[^>]*>/i);
  return head ? html.replace(head[0], head[0] + s) : s + html;
}

export function themeColors(preset) {
  const c = resolveColors({ dark: preset.dark, colors: preset.colors, style: preset.style });
  return { dark: preset.dark, colors: { primary: c.primary, onPrimary: c.onPrimary, secondary: c.secondary, tertiary: c.tertiary, background: c.background,
    onBackground: c.onBackground, surface: c.surface, onSurface: c.onSurface, surfaceVariant: c.surfaceVariant, onSurfaceVariant: c.onSurfaceVariant,
    outline: c.outline, error: c.error } };
}

/** The keys Theme Studio passes to a Big Picture preview (see the shim's KEYS). */
export const PREVIEW_KEYS = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", Enter: "a", Escape: "b", Backspace: "b",
  x: "x", y: "y", q: "l1", e: "r1", 1: "l2", 3: "r2", Tab: "select", m: "start" };

/** Big Picture: the plugin's page over the theme's wallpaper, filling the screen. */
export function bigPictureMock(P, preset, wall) {
  const c = themeColors(preset).colors;
  return `<div class="pm" style="--bg:${c.background};--on:${c.onSurface}">
    <div class="pm-wall" style="background-image:linear-gradient(180deg, ${c.background}99, ${c.background}dd), url(${wall})"></div>
    <iframe id="pluginFrame" class="pm-full" sandbox="allow-scripts" title="Big Picture preview"></iframe>
  </div>`;
}

/** Mirmire's Home tab with the plugin's widget among a few built-in ones. */
export function homeMock(P, preset, wall) {
  const sizes = Object.fromEntries(SIZES.map(([k, , , c, r]) => [k, [c, r]]));
  const [cw, rh] = sizes[P.plugin.previewSize] || [2, 1];
  const t = themeColors(preset);
  const c = t.colors;
  const tab = (ic, label, on) => `<span class="pm-tab ${on ? "on" : ""}">${icon(ic, 18)}${on ? label : ""}</span>`;
  const card = (cols, rows, inner, extra = "") => `<div class="pm-card ${extra}" style="grid-column: span ${cols}; grid-row: span ${rows}">${inner}</div>`;
  const now = new Date();
  return `<div class="pm" style="--p:${c.primary};--op:${c.onPrimary};--bg:${c.background};--sf:${c.surface};--on:${c.onSurface};--mut:${c.onSurfaceVariant};--sv:${c.surfaceVariant};--r:${preset.style.cardRadius || 12}px">
    <div class="pm-wall" style="background-image:linear-gradient(180deg, ${c.background}99, ${c.background}dd), url(${wall})"></div>
    <div class="pm-top">${tab("dashboard", "Home", true)}${tab("gamepad", "", false)}${tab("games", "", false)}${tab("history", "", false)}${tab("heart", "", false)}${tab("sparkle", "", false)}
      <span style="flex:1"></span><span class="pm-round">${icon("search", 18)}</span><span class="pm-round">${icon("settings", 18)}</span></div>
    <div class="pm-grid">
      ${card(cw, rh, `<iframe id="pluginFrame" sandbox="allow-scripts" title="Plugin preview"></iframe>`, "plugin")}
      ${card(2, 1, `<div class="pm-in"><div class="pm-big">${now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</div><div class="pm-mut">${now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}</div></div>`)}
      ${card(1, 1, `<div class="pm-in"><div class="pm-k">Library</div><div class="pm-big" style="font-size:26px">1,284</div><div class="pm-mut">games · 18 consoles</div></div>`)}
      ${card(2, 1, `<div class="pm-in"><div class="pm-k">Recently played</div><div class="pm-strip">${SAMPLE_GAMES.slice(0, 5).map((g) => `<img src="${g.box}" alt="">`).join("")}</div></div>`)}
    </div>
  </div>`;
}
