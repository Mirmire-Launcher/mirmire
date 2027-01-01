#!/usr/bin/env python3
"""Builds docs/catalog.html, the site's plugin catalog, from the mirmire-plugins repository.

    python3 tools/plugin-catalog.py ../mirmire-plugins ../special-theme-plugins

The second one holds Mirmire's own plugins whose sources aren't public: they're listed the same, without links to files.
Each plugin's name, category, what it does and what it can do come from that repository's README (its catalog tables
and each plugin's section), its icon from its plugin.json and its screenshots from the section. Icons and
screenshots are copied to docs/images/plugins/<id>/. The page borrows the landing page's look: its <style>, icons,
navigation bar and footer are taken from docs/index.html, so the two stay alike. Run it again after a plugin changes.
"""
import html
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
SOURCES = [os.path.abspath(a) for a in sys.argv[1:]] or [os.path.join(os.path.dirname(ROOT), r) for r in ("mirmire-plugins", "special-theme-plugins")]
REPO = "https://github.com/Mirmire-Launcher/mirmire-plugins"
# The first Mirmire release with each plugin API, newest first.
NEEDS = [(15, "1.6.30"), (14, "1.6.28"), (13, "1.6.27"), (11, "1.6.24"), (10, "1.6.5"), (9, "1.6.3"), (8, "1.3.9"), (6, "1.3.8")]


def inline(md):
    """The little Markdown the catalog's text uses: links, bold and code."""
    out = html.escape(md, quote=False)
    out = re.sub(r"`([^`]+)`", r"<code>\1</code>", out)
    out = re.sub(r"\*\*([^*]+)\*\*", r"<b>\1</b>", out)
    out = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", lambda m: '<a href="%s">%s</a>' % (
        m[2] if re.match(r"https?:", m[2]) else REPO + "#" + m[2][1:] if m[2].startswith("#") else REPO + "/tree/main/" + m[2], m[1]), out)
    return out


def text(md):
    return re.sub(r"<[^>]+>", "", inline(md)).replace("&amp;", "&")


plugins, order = [], []
for SRC, block in [(src, b) for src in SOURCES for b in re.split(r"(?m)^## ", open(os.path.join(src, "README.md")).read())[1:]]:
    cat, body = block.split("\n", 1)
    cat = cat.strip()
    rows = re.findall(r'(?m)^\| <img src="plugins/([a-z0-9-]+)/[^"]+"[^|]*?\*\*\[(.+?)\]\(#([a-z0-9-]+)\)\*\* \| (.+) \| (.+?) \|$', body)
    if not rows:
        continue
    if cat not in order:
        order.append(cat)
    blurb = body.strip().split("\n\n")[0]
    for pid, name, anchor, what, can in rows:
        m = re.search(r'(?ms)^<a id="%s"></a>\n+### [^\n]*\n\n([^\n]*)\n\n(.*?)(?=\n+<sub>\[Back to the top\]|\n+<a id="|\n### |\Z)' % re.escape(anchor), body)
        if not m:
            sys.exit("%s: no section for %s (#%s) in the README" % (SRC, name, anchor))
        section = m[2]
        shots = re.findall(r"!\[([^\]]*)\]\((screenshots/[^)]+)\)", section)
        paras = [p for p in section.split("\n\n") if p.strip() and not p.lstrip().startswith(("!", "|", "<", "-", "#"))]
        manifest = json.load(open(os.path.join(SRC, "plugins", pid, "plugin.json")))
        plugins.append(dict(src=SRC, open=SRC == SOURCES[0], id=pid, name=name, anchor=anchor, cat=cat, blurb=blurb, what=what, can=can, shots=shots,
                            intro=paras[0] if paras else what, api=manifest.get("api", 1), author=manifest.get("author", ""), icon=manifest.get("icon", "icon.png")))

# Nothing is replaced unless every picture is there.
missing = [f for p in plugins for f in [os.path.join(p["src"], "plugins", p["id"], p["icon"])] + [os.path.join(p["src"], path) for _, path in p["shots"]] if not os.path.isfile(f)]
if missing:
    sys.exit("Missing pictures:\n" + "\n".join(missing))

# Pictures, next to the site's own.
out_img = os.path.join(DOCS, "images", "plugins")
shutil.rmtree(out_img, ignore_errors=True)
for p in plugins:
    d = os.path.join(out_img, p["id"])
    os.makedirs(d)
    icon = "icon" + os.path.splitext(p["icon"])[1]
    shutil.copy(os.path.join(p["src"], "plugins", p["id"], p["icon"]), os.path.join(d, icon))
    p["icon"] = icon
    for _, path in p["shots"]:
        shutil.copy(os.path.join(p["src"], path), os.path.join(d, os.path.basename(path)))

# The landing page's look.
index = open(os.path.join(DOCS, "index.html")).read()
style = index[index.index("<style>") + 7:index.index("</style>")]
sprite = index[index.index('<svg class="sprite"'):index.index("</svg>", index.index('<svg class="sprite"')) + 6]
footer = index[index.index("  <footer>"):index.index("  </footer>") + 11]
icon_use = lambda name, solid=False: '<svg class="i%s"><use href="#%s"/></svg>' % (" solid" if solid else "", name)

CAT_ICON = {"Big Picture": "i-tv", "Home server": "i-server", "Play stats": "i-trophy", "Emulators": "i-gamepad", "Device": "i-gauge", "Clock and weather": "i-sun"}
slug = lambda s: re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def card(p):
    shot = p["shots"][0] if p["shots"] else None
    caps = [c.strip() for c in text(p["can"]).split("·")]
    return (
        '<article class="pc-card" data-cat="%s" data-q="%s" data-id="%s">' % (slug(p["cat"]), html.escape((p["name"] + " " + text(p["what"]) + " " + p["cat"]).lower()), p["id"]) +
        '<button class="open" aria-label="%s: more">' % html.escape(p["name"]) +
        ('<div class="thumb"><img src="images/plugins/%s/%s" alt="" loading="lazy"></div>' % (p["id"], os.path.basename(shot[1])) if shot else '<div class="thumb none"></div>') +
        '<div class="body"><div class="title"><img class="logo" src="images/plugins/%s/%s" alt="" width="48" height="48">' % (p["id"], p["icon"]) +
        "<div><h3>%s</h3><span class=\"tag\">%s%s</span></div></div>" % (html.escape(p["name"]), icon_use(CAT_ICON.get(p["cat"], "i-plug")), html.escape(p["cat"])) +
        "<p>%s</p>" % text(p["what"]) +
        '<ul class="caps">%s</ul>' % "".join("<li>%s</li>" % html.escape(c) for c in caps) +
        "</div></button></article>")


def detail(p):
    caps = [c.strip() for c in text(p["can"]).split("·")]
    gallery = "".join('<img src="images/plugins/%s/%s" alt="%s" loading="lazy">' % (p["id"], os.path.basename(path), html.escape(alt)) for alt, path in p["shots"])
    return (
        '<template id="t-%s"><div class="d-head"><img class="logo" src="images/plugins/%s/%s" alt="" width="72" height="72"><div>' % (p["id"], p["id"], p["icon"]) +
        '<h2>%s</h2><p class="d-meta"><span class="tag">%s%s</span>%s<span>%s</span></p></div></div>' % (
            html.escape(p["name"]), icon_use(CAT_ICON.get(p["cat"], "i-plug")), html.escape(p["cat"]),
            '<span class="tag soft">Needs Mirmire %s</span>' % next(v for a, v in NEEDS if p["api"] >= a) if p["api"] >= 6 else "", html.escape(p["author"])) +
        "<p class=\"d-intro\">%s</p>" % inline(p["intro"]) +
        '<ul class="caps">%s</ul>' % "".join("<li>%s%s</li>" % (icon_use("i-check"), html.escape(c)) for c in caps) +
        ('<div class="d-gallery">%s</div>' % gallery if gallery else "") +
        ('<div class="d-actions"><a class="btn primary small" href="%s#%s">%sRead all about it</a><a class="btn ghost small" href="%s/tree/main/plugins/%s">%sIts files</a></div>' % (
            REPO, p["anchor"], icon_use("i-book"), REPO, p["id"], icon_use("i-code")) if p["open"] else "") +
        "</template>")


total = len(plugins)
chips = '<button class="chip on" data-cat="all">All<b>%d</b></button>' % total + "".join(
    '<button class="chip" data-cat="%s">%s%s<b>%d</b></button>' % (slug(c), icon_use(CAT_ICON.get(c, "i-plug")), html.escape(c), sum(p["cat"] == c for p in plugins)) for c in order)
groups = "".join(
    '<section class="pc-group" data-cat="%s"><div class="g-head"><h2>%s%s</h2><p>%s</p></div><div class="pc-grid">%s</div></section>' % (
        slug(c), icon_use(CAT_ICON.get(c, "i-plug")), html.escape(c), inline(next(p["blurb"] for p in plugins if p["cat"] == c)),
        "".join(card(p) for p in plugins if p["cat"] == c)) for c in order)
strip = "".join('<img src="images/plugins/%s/%s" alt="" width="56" height="56" style="--n:%d">' % (p["id"], p["icon"], i) for i, p in enumerate(plugins))

page = """<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Plugin catalog · Mirmire</title>
  <meta name="description" content="%(total)d plugins for Mirmire, the retro game launcher for Android: Big Picture styles, and Home page widgets for your home servers, play stats, emulators and more.">
  <meta property="og:title" content="Mirmire plugin catalog">
  <meta property="og:description" content="%(total)d plugins for Mirmire: Big Picture styles and Home page widgets.">
  <meta property="og:image" content="https://mirmire-launcher.github.io/mirmire/images/social-preview.png">
  <meta property="og:type" content="website">
  <script>document.documentElement.classList.add("js"); try { const t = localStorage.getItem("mirmire-site-theme"); if (t) document.documentElement.dataset.theme = t; } catch {}</script>
  <link rel="icon" href="images/mirmire-icon.svg" type="image/svg+xml">
  <style>%(style)s
    /* ---------------------------------------------------------------- The plugin catalog (generated by tools/plugin-catalog.py) */
    .cat-hero { position: relative; overflow: hidden; padding: 64px 0 56px; text-align: center;
      background: radial-gradient(700px 360px at 50%% 115%%, #FF795D38, transparent 65%%), radial-gradient(520px 300px at 50%% 105%%, #FFB84D2a, transparent 65%%), linear-gradient(180deg, var(--hero-top) 0%%, var(--bg) 100%%); }
    .cat-hero h1 { font-size: clamp(38px, 5vw, 60px); line-height: 1.05; margin: 0 0 14px; font-weight: 800; }
    .cat-hero h1 em { font-style: normal; background: linear-gradient(90deg, var(--em-1), var(--em-2)); -webkit-background-clip: text; background-clip: text; color: transparent; }
    .cat-hero p.lead { font-size: 19px; color: var(--ink-2); margin: 0 auto 26px; max-width: 640px; }
    .cat-hero .ctas { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
    .logos { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin: 34px auto 0; max-width: 760px; }
    .logos img { object-fit: contain; width: 56px; height: 56px; border-radius: 15px; box-shadow: 0 10px 24px var(--shadow); animation: pc-rise .6s backwards; animation-delay: calc(var(--n) * 35ms); }
    @keyframes pc-rise { from { opacity: 0; transform: translateY(10px) scale(.92); } }
    @media (prefers-reduced-motion: reduce) { .logos img { animation: none; } }

    .bar { position: sticky; top: 64px; z-index: 5; background: color-mix(in srgb, var(--bg) 88%%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid var(--hair); }
    .bar .wrap { display: flex; align-items: center; gap: 10px; padding: 12px 0; flex-wrap: wrap; }
    .chips { display: flex; gap: 8px; flex-wrap: wrap; flex: 1; min-width: 0; }
    .chip { display: inline-flex; align-items: center; gap: 7px; font: 600 14px system-ui, sans-serif; color: var(--ink-2); background: var(--ghost); border: 1px solid var(--ghost-line);
      border-radius: 999px; padding: 7px 13px; cursor: pointer; }
    .chip b { font-size: 12px; color: var(--ink-3); font-weight: 700; }
    .chip:hover { color: var(--ink); }
    .chip.on { background: linear-gradient(135deg, var(--pale), var(--gold)); color: #241A11; border-color: transparent; }
    .chip.on b { color: #241A11aa; }
    .search { display: flex; align-items: center; gap: 8px; background: var(--ghost); border: 1px solid var(--ghost-line); border-radius: 12px; padding: 0 12px; width: min(280px, 100%%); }
    .search input { flex: 1; min-width: 0; border: 0; background: none; color: var(--ink); font: 15px system-ui, sans-serif; padding: 10px 0; outline: none; }
    .search .i { color: var(--ink-3); }

    .pc-group { padding: 40px 0 8px; }
    .pc-group[hidden] { display: none; }
    .g-head { display: flex; align-items: baseline; gap: 16px; flex-wrap: wrap; margin-bottom: 18px; }
    .g-head h2 { display: flex; align-items: center; gap: 10px; font-size: 28px; margin: 0; }
    .g-head h2 .i { color: var(--accent-text); }
    .g-head p { margin: 0; color: var(--ink-3); font-size: 15px; max-width: 700px; }
    .pc-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(310px, 1fr)); gap: 18px; }
    .pc-card[hidden] { display: none; }
    .pc-card .open { all: unset; box-sizing: border-box; display: flex; flex-direction: column; width: 100%%; height: 100%%; cursor: pointer; border-radius: 20px; overflow: hidden;
      background: var(--panel); border: 1px solid var(--line); transition: transform .18s, box-shadow .18s, border-color .18s; }
    .pc-card .open:hover, .pc-card .open:focus-visible { transform: translateY(-4px); box-shadow: 0 18px 40px var(--shadow); border-color: color-mix(in srgb, var(--gold) 45%%, var(--line)); }
    .pc-card .open:focus-visible { outline: 2px solid var(--accent-text); outline-offset: 3px; }
    .thumb { aspect-ratio: 2 / 1; background: radial-gradient(circle at 50%% 40%%, var(--panel-2), var(--bg-2)); display: grid; place-items: center; padding: 14px; border-bottom: 1px solid var(--hair); }
    .thumb img { max-width: 100%%; max-height: 100%%; object-fit: contain; border-radius: 10px; box-shadow: 0 8px 22px var(--shadow); }
    .pc-card .body { padding: 16px 18px 18px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
    .title { display: flex; align-items: center; gap: 12px; }
    .logo { object-fit: contain; width: 48px; height: 48px; border-radius: 13px; flex: none; box-shadow: 0 6px 16px var(--shadow); }
    .title h3 { margin: 0; font-size: 20px; line-height: 1.15; }
    .tag { display: inline-flex; align-items: center; gap: 5px; font-size: 12px; font-weight: 700; letter-spacing: .3px; color: var(--accent-text); }
    .tag .i { font-size: 13px; }
    .tag.soft { color: var(--ink-3); border: 1px solid var(--ghost-line); border-radius: 999px; padding: 1px 8px; }
    .pc-card p { margin: 0; color: var(--ink-2); font-size: 15px; line-height: 1.5; }
    .caps { list-style: none; margin: auto 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
    .caps li { font-size: 12px; color: var(--ink-3); background: var(--ghost); border: 1px solid var(--hair); border-radius: 999px; padding: 3px 10px; display: inline-flex; align-items: center; gap: 5px; }
    .none-found { text-align: center; color: var(--ink-3); padding: 60px 0; }

    dialog.plugin { width: min(980px, 100%% - 24px); max-height: calc(100%% - 24px); padding: 0; border: 1px solid var(--line); border-radius: 22px; background: var(--panel); color: var(--ink); box-shadow: 0 30px 80px #000b; }
    dialog.plugin::backdrop { background: #050912b8; backdrop-filter: blur(4px); }
    .d-wrap { padding: 26px 28px 28px; position: relative; }
    .d-close { position: absolute; top: 14px; right: 14px; width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--ghost-line); background: var(--ghost); color: var(--ink-2); cursor: pointer; display: grid; place-items: center; font-size: 20px; }
    .d-head { display: flex; align-items: center; gap: 16px; margin-bottom: 14px; padding-right: 48px; }
    .d-head .logo { width: 72px; height: 72px; border-radius: 19px; }
    .d-head h2 { margin: 0 0 6px; font-size: 30px; }
    .d-meta { margin: 0; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13px; color: var(--ink-3); }
    .d-intro { color: var(--ink-2); margin: 0 0 14px; }
    dialog .caps { margin: 0 0 18px; }
    dialog .caps .i { color: var(--accent-text); font-size: 12px; stroke-width: 2.6; }
    .d-gallery { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%%), 1fr)); align-items: start; gap: 12px; margin-bottom: 20px; }
    .d-gallery img { width: 100%%; border-radius: 12px; border: 1px solid var(--hair); background: var(--bg-2); cursor: zoom-in; }
    .d-actions { display: flex; gap: 10px; flex-wrap: wrap; }

    .how { padding: 64px 0 72px; }
    .pc-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 22px; counter-reset: s; }
    .pc-step { background: var(--panel); border: 1px solid var(--line); border-radius: 18px; padding: 20px; counter-increment: s; }
    .pc-step::before { content: counter(s); display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; font: 800 17px Oxanium, sans-serif; color: #241A11; background: linear-gradient(135deg, var(--pale), var(--gold)); margin-bottom: 12px; }
    .pc-step h3 { margin: 0 0 6px; font-size: 19px; }
    .pc-step p { margin: 0; color: var(--ink-2); font-size: 15px; }
    .how h2 { font-size: clamp(28px, 3.4vw, 38px); margin: 0; }
    .how .make { margin-top: 26px; display: flex; gap: 18px; align-items: center; justify-content: space-between; flex-wrap: wrap; background: var(--panel); border: 1px solid var(--line); border-radius: 20px; padding: 22px 24px; }
    .how .make p { margin: 0; color: var(--ink-2); max-width: 620px; }
    .how .make .ctas { display: flex; gap: 10px; flex-wrap: wrap; }
    @media (max-width: 760px) { .chips { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; flex-basis: 100%%; } .chips::-webkit-scrollbar { display: none; } .chip { flex: none; } .search { width: 100%%; } }
    @media (max-width: 640px) { .d-wrap { padding: 20px 16px; } .pc-grid { grid-template-columns: 1fr; } .cat-hero { padding: 44px 0 40px; } .logos img { width: 44px; height: 44px; border-radius: 12px; } }
  </style>
</head>
<body>
  %(sprite)s

  <nav>
    <div class="wrap">
      <a class="brand" href="./"><img src="images/mirmire-icon.svg" alt="" width="64" height="64">Mirmire</a>
      <div class="links">
        <a href="./" class="hide-sm">%(i_home)sHome</a>
        <a href="theme-maker/" class="hide-sm">%(i_palette)sTheme Studio</a>
        <a href="GUIDE.html">%(i_book)sGuide</a>
        <a class="gh" href="%(repo)s" title="The plugin catalog on GitHub" aria-label="The plugin catalog on GitHub">%(i_github)s<span>GitHub</span></a>
        <button class="mode" id="mode" aria-label="Switch light or dark mode" title="Light or dark mode"><svg class="i moon"><use href="#i-moon"/></svg><svg class="i sun"><use href="#i-sun"/></svg></button>
        <a class="btn primary small" href="https://github.com/Mirmire-Launcher/mirmire/releases/latest">%(i_download)sDownload</a>
      </div>
    </div>
  </nav>

  <header class="cat-hero">
    <div class="wrap">
      <h1>Plugins for <em>Mirmire</em></h1>
      <p class="lead">%(total)d plugins to make Mirmire yours: Big Picture styles, and Home page widgets for your home servers, how you play, your emulators and more. Install any of them in a few presses, in Settings › Plugins › Store.</p>
      <div class="ctas">
        <a class="btn primary" href="#browse">%(i_arrow)sBrowse the catalog</a>
        <a class="btn ghost" href="PLUGINS.html">%(i_code)sMake your own</a>
      </div>
      <div class="logos" aria-hidden="true">%(strip)s</div>
    </div>
  </header>

  <div class="bar" id="browse">
    <div class="wrap">
      <div class="chips" role="group" aria-label="Category">%(chips)s</div>
      <label class="search">%(i_filter)s<input id="q" type="search" placeholder="Find a plugin" aria-label="Find a plugin"></label>
    </div>
  </div>

  <main class="wrap">
    %(groups)s
    <p class="none-found" id="none" hidden>No plugin matches that. Try another word, or <a href="#browse" id="reset">show them all</a>.</p>
  </main>

  <section class="how">
    <div class="wrap">
      <h2>Install a plugin</h2>
      <div class="pc-steps">
        <div class="pc-step"><h3>Open Settings › Plugins</h3><p>In Mirmire, the <b>Store</b> lists every plugin here that you don't have yet, under the same categories.</p></div>
        <div class="pc-step"><h3>Press Install</h3><p>Mirmire shows what the plugin can do before it installs, and keeps it up to date with <b>Update all</b> on <b>Your plugins</b>.</p></div>
        <div class="pc-step"><h3>Put it to use</h3><p>A widget goes on Home with <b>Edit › Add widget › Plugins</b>. A Big Picture is picked in <b>Settings › Layout › Big Picture style</b>.</p></div>
      </div>
      <div class="make">
        <p><b>Make one of your own.</b> A plugin is a small web page with a <code>plugin.json</code>. Build it in Theme Studio with a live preview, then add it to the catalog with a pull request.</p>
        <div class="ctas"><a class="btn primary small" href="PLUGINS.html">%(i_book)sMake plugins</a><a class="btn ghost small" href="theme-maker/">%(i_palette)sTheme Studio</a><a class="btn ghost small" href="%(repo)s#add-your-plugin">%(i_github)sAdd to the catalog</a></div>
      </div>
    </div>
  </section>

%(footer)s

  <dialog class="plugin" id="detail" aria-label="Plugin"><div class="d-wrap"><button class="d-close" id="close" aria-label="Close">×</button><div id="dbody"></div></div></dialog>
  <dialog id="zoom" aria-label="Screenshot"><img alt=""></dialog>
  %(templates)s
  <script>
    document.getElementById("mode").addEventListener("click", () => {
      const now = document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
      const next = now === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem("mirmire-site-theme", next); } catch {}
    });

    // Filtering: a category, and words in the name or what it does.
    let cat = "all";
    const q = document.getElementById("q"), none = document.getElementById("none");
    function filter() {
      const words = q.value.trim().toLowerCase().split(/\\s+/).filter(Boolean);
      let shown = 0;
      document.querySelectorAll(".pc-group").forEach((g) => {
        let n = 0;
        g.querySelectorAll(".pc-card").forEach((c) => {
          const ok = (cat === "all" || c.dataset.cat === cat) && words.every((w) => c.dataset.q.includes(w));
          c.hidden = !ok; if (ok) n++;
        });
        g.hidden = !n; shown += n;
      });
      none.hidden = !!shown;
    }
    document.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => {
      cat = b.dataset.cat;
      document.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === b));
      filter();
    }));
    q.addEventListener("input", filter);
    document.getElementById("reset").addEventListener("click", () => { q.value = ""; document.querySelector('.chip[data-cat="all"]').click(); });

    // A plugin's page: opened from its card, and from #plugin-id in the address so it can be linked to.
    const detail = document.getElementById("detail"), dbody = document.getElementById("dbody");
    const zoom = document.getElementById("zoom");
    function open(id, push) {
      const t = document.getElementById("t-" + id);
      if (!t) return;
      dbody.replaceChildren(t.content.cloneNode(true));
      dbody.querySelectorAll(".d-gallery img").forEach((img) => img.addEventListener("click", () => {
        zoom.querySelector("img").src = img.src; zoom.querySelector("img").alt = img.alt; zoom.showModal();
      }));
      if (!detail.open) detail.showModal();
      detail.scrollTop = 0;
      if (push) history.replaceState(null, "", "#" + id);
    }
    document.querySelectorAll(".pc-card").forEach((c) => c.querySelector(".open").addEventListener("click", () => open(c.dataset.id, true)));
    document.getElementById("close").addEventListener("click", () => detail.close());
    detail.addEventListener("click", (e) => { if (e.target === detail) detail.close(); });
    detail.addEventListener("close", () => { if (location.hash.length > 1 && document.getElementById("t-" + location.hash.slice(1))) history.replaceState(null, "", location.pathname); });
    zoom.addEventListener("click", () => zoom.close());
    if (location.hash.length > 1) open(location.hash.slice(1), false);
  </script>
</body>
</html>
""" % dict(
    total=total, style=style, sprite=sprite, footer=footer, chips=chips, groups=groups, strip=strip, repo=REPO,
    templates="\n  ".join(detail(p) for p in plugins),
    i_home=icon_use("i-sparkles"), i_palette=icon_use("i-palette"), i_book=icon_use("i-book"), i_github=icon_use("i-github", True),
    i_download=icon_use("i-download"), i_arrow=icon_use("i-arrow"), i_code=icon_use("i-code"), i_filter=icon_use("i-filter"))

open(os.path.join(DOCS, "catalog.html"), "w").write(page)
print("docs/catalog.html: %d plugins in %d categories, %d screenshots" % (total, len(order), sum(len(p["shots"]) for p in plugins)))
