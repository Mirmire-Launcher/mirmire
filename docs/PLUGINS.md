# Make plugins

A plugin is a small web page that Mirmire runs. There are two kinds:

- A **widget plugin** adds a widget to Mirmire's Home page: a pet, a clock, a quote of the day, a game picker, anything you can draw in a small web page.
- A **Big Picture plugin** is a whole [Big Picture](GUIDE.md#big-picture) of your own: it fills the screen, is driven by a controller, and is chosen in **Settings › Layout › Big Picture style** next to Mirmire's own styles. See [Make a Big Picture](#make-a-big-picture).

Plugins are ZIP files you import like a theme or an icon pack, so you can share them with anyone.

Widget plugins also run in **[Mirmire Dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard)**, Mirmire's Home page as an app of its own, without the games: see [Plugins in Mirmire Dashboard](#plugins-in-mirmire-dashboard).

The easiest way to make one is the **Plugin** mode of **[Theme Studio](https://mirmire-launcher.github.io/mirmire/theme-maker/)**. Pick a template, edit the code, and see it live on a copy of the Home page (or, for a Big Picture, full screen with your keyboard as the controller), with sample games and achievements. Then press **Download ZIP**.

## What's in a plugin

```
my-plugin.zip
├── plugin.json     what it is, its sizes and its permissions
├── index.html      the widget (or the Big Picture) itself
└── ...             any images, fonts, scripts or styles it uses
```

Put `plugin.json` at the top of the ZIP. A ZIP holding one folder with `plugin.json` inside works too.

### plugin.json

```json
{
  "id": "pixel-pet",
  "name": "Pixel Pal",
  "author": "Your name",
  "version": 1,
  "description": "A little pixel creature that lives on your home page.",
  "entry": "index.html",
  "sizes": ["small", "wide", "medium"],
  "defaultSize": "wide",
  "permissions": []
}
```

| Field | Meaning |
|---|---|
| `id` | A unique name of lowercase letters, numbers and dashes. Importing a plugin with the same `id` replaces the old one. |
| `name` | Shown in the widget list. |
| `author`, `description` | Shown when someone installs it. |
| `version` | A whole number. Raise it when you share an update, so Mirmire offers it to players who installed the plugin from the catalog. |
| `entry` | The page to open. Usually `index.html`. |
| `sizes` | The sizes your widget can be: `small` (1×1), `wide` (2×1), `medium` (2×2), `large` (4×2), and `tall` (2 wide) and `full` (4 wide), which take every row of their page. See [Tall and Full](#tall-and-full). |
| `defaultSize` | The size it starts at. One of `sizes`. |
| `permissions` | What else it may do: `internet`, `library`, `achievements`, `ai`, `emulators`, `system`, `romm`, `homeassistant` and `homecontext`. Leave it empty if it needs none. |
| `sounds`, `music`, `soundtrack` | Optional, for a Big Picture: menu sounds and background music of its own. See [Sounds and music](#sounds-and-music). |
| `kind` | Optional. `"widget"` (the default) or `"bigpicture"` for a [Big Picture](#make-a-big-picture). A Big Picture has no `sizes` or `defaultSize`, and needs `"api": 4`. |
| `category` | Optional, for a widget: what it's about in a word or two, such as `"Emulators"`, `"Play stats"`, `"Clock and weather"` or `"Device"`. **Settings › Plugins** lists plugins under these headings; use one that's already there if it fits. Without it, a widget is under **Other widgets**. A Big Picture is always under **Big Picture**. |
| `edgeToEdge` | Optional, for a Big Picture. `true` draws your page under a phone's camera cutout and the system bars too, so its background reaches every edge. See [Phones: the camera cutout and touch](#phones-the-camera-cutout-and-touch). |
| `dialogs` | Optional, for a Big Picture. `"glass"` makes Mirmire's own popups over your page, such as Quick settings, search and a parent's PIN, see-through frosted glass with a bright rim instead of solid, to suit a Big Picture drawn as glass. The glass blurs what's behind it on Android 12 and later; elsewhere, and while Battery Saver turns blur off, it is more solid so text stays readable. An older Mirmire ignores it. |
| `secondScreen` | Optional, for a Big Picture. A page of its own for a handheld's second screen, such as `"companion.html"`. See [A second screen of your own](#a-second-screen-of-your-own). An older Mirmire ignores it. |
| `nowPlaying` | Optional, for a Big Picture. A page of its own for the second screen while a game runs on the other one. It may be the same file as `secondScreen`. See [A page beside the game](#a-page-beside-the-game). An older Mirmire ignores it. |
| `icon` | Optional. A square picture of the plugin, shown beside its name in **Settings › Plugins**: a PNG, JPEG or WebP in the ZIP, 192×192 pixels is plenty. |
| `sites` | Optional. Websites the plugin may open full screen inside Mirmire with `mirmire.openSite()`, as host names: `["example.com"]`. Needs the `internet` permission, and players see each one before they install. |
| `api` | Optional. The `window.mirmire` version the plugin needs. Leave it out unless you use something new: `mirmire.openSite()` needs `2`; a Big Picture, `mirmire.games.art()`, `get()`, `play()` and `mirmire.systems` need `4`; `mirmire.system` needs `5`; `mirmire.http()` and `mirmire.servers` need `6`; `mirmire.socket()` and `selfSigned` need `7`; `mirmire.games.video()` and the `"spine"` and `"back"` artwork need `8`; `mirmire.games.manual()` needs `9`; `mirmire.bigPicture.screenEffect()` needs `10`; `homecontext`, `mirmire.bigPicture.home()` and the `opening` sound need `11`; `soundtrack` needs `12`; `mirmire.bigPicture.sound()` and `pauseMusic()`, and `mirmire.games.download()`, `downloading()` and `cancelDownload()`, need `13`; `secondScreen` and `mirmire.bigPicture.post()` come with `14`, and `nowPlaying` and `mirmire.nowPlaying()` with `15`; these need no `api` when you check for them. An older Mirmire then says the plugin needs a newer one. |
| `settings` | Optional. A page for the widget's own options, such as choosing a pet. Players open it from **Widget options** in the widget's edit menu. |

### Tall and Full

The Home page is cut into pages of widgets, each as many rows tall as fit the screen: two on a short screen, three or more on a taller one. `small` to `large` are one or two rows. `tall` and `full` take every row their page has, so they fill it from top to bottom whatever the screen. On a two-row page they are exactly as tall as `medium` and `large`.

`mirmire.rows` says how many rows your widget got. Lay it out for any number from two up: let a list or a graph take the room (`flex: 1`), and show more of it when there's more.

The quickest way to add both to a widget that already has `medium` and `large` is to draw them as those two, with the extra rows to fill. Every widget in the [catalog](https://github.com/Mirmire-Launcher/mirmire-plugins) starts with the same few lines, first thing in its `<body>`:

```html
<script>
(function () {
  var real = mirmire.size, rows = mirmire.rows || 2;
  if (real !== "tall" && real !== "full") return;
  mirmire.realSize = real;
  mirmire.size = real === "tall" ? "medium" : "large";
  document.documentElement.classList.add(real);
  // Lengths written against the height (vh) stay what they are at the usual two rows.
  if (rows > 2) document.querySelectorAll("style").forEach(function (s) {
    s.textContent = s.textContent.replace(/(\d*\.?\d+)vh\b/g, function (m, n) { return +(n * 2 / rows).toFixed(3) + "vh"; });
  });
})();
</script>
```

After it, the rest of your page sees `medium` or `large`, `html.tall` and `html.full` are there for your CSS, and `mirmire.realSize` keeps the size the player chose. An older Mirmire doesn't know the two names and leaves them out of the sizes it offers, so listing them needs no `api`.

### Permissions

Players see a plugin's permissions before they install it, so ask only for what you use.

| Permission | Allows |
|---|---|
| *(none)* | Drawing itself, reacting to being selected, and keeping up to 64 KB of its own data. |
| `internet` | Loading images and data from the web. Without it, every request outside the plugin's own files is blocked. With it, web requests go through Mirmire: they're cached, so what the plugin loaded once also works offline, and any site can be read with `fetch()`, whatever its CORS settings. From API 6, `mirmire.http()` also sends POSTs, headers and logins to servers such as a RomM or Jellyfin on the player's own network. See [Servers and web services](#servers-and-web-services). |
| `library` | `mirmire.games.recent()`, `all()`, `get(id)`, `open(id)` and `play(id)`, each game's artwork with `mirmire.games.art()`, and the consoles with `mirmire.systems`. A Big Picture can also mark favorites, and read the game being played with `mirmire.nowPlaying()` on [its page beside the game](#a-page-beside-the-game). |
| `achievements` | `mirmire.achievements()`: RetroAchievements points, rank, this week's unlocks and the streak. For a Big Picture's page beside the game, also the achievements of the game being played, in `mirmire.nowPlaying()`. |
| `ai` | `mirmire.ai`: short lines from an AI model the player sets up, about a game or their collection. See [AI](#ai). |
| `romm` | `mirmire.servers`: the RomM libraries the player added in **Settings › Library**, read-only. Mirmire signs each request in; the plugin never sees the password or token. See [Servers Mirmire is connected to](#servers-mirmire-is-connected-to). |
| `homeassistant` | `mirmire.servers`: the Home Assistant the player connected in **Settings › Home Assistant**, to read states and run actions. The plugin never sees the token. |
| `emulators` | `mirmire.emulators.updates()`: the installed emulators that EmuHub lists a newer version of, as `[{ name, package, installed, latest, page, icon }]`. |
| `system` | `mirmire.system.stats()`: how busy the device is (processor, graphics, memory, storage, temperature and battery), and `mirmire.system.tools()` to open **Settings › Tools**. See [The device](#the-device). |
| `homecontext` | For a Big Picture: `mirmire.bigPicture.home()`, the active player's name and picture and the weather from the Home page's Weather widget. The city and its coordinates stay in Mirmire. |

## The `window.mirmire` API

Mirmire adds `window.mirmire` before your own scripts run.

```js
mirmire.version        // 10
mirmire.size           // "small", "wide", "medium", "large", "tall" or "full"; "settings" on the options page; "bigpicture" for a Big Picture
mirmire.rows           // the rows of the board the widget takes: 1, 2, or every row of its page for "tall" and "full"
mirmire.host           // "mirmire", or "dashboard" in Mirmire Dashboard (see Plugins in Mirmire Dashboard)
mirmire.theme          // { dark: true, colors: { primary: "#F5B54A", surface: "#1C1B22", ... } }

mirmire.storage.get("key")          // a string, or null
mirmire.storage.set("key", "value") // pass null to remove it

// With the "library" permission:
mirmire.games.recent(5)  // the last games played, newest first
mirmire.games.playing()  // the game being played right now (launched from Mirmire), or null; on a handheld's second
                         // screen your widget stays visible while it runs
mirmire.games.all()      // every visible game (up to 5,000)
mirmire.games.open(id)   // opens that game's page
mirmire.games.get(id)    // one game with its details (see below), or null
mirmire.games.play(id)   // starts the game, as pressing A on it does; one that isn't on the device opens its page instead
mirmire.games.art(id, "box", 300)
                         // an address for the game's artwork, to use as an <img> src or a CSS background. Kinds: "box",
                         // "box3d", "screenshot", "title", "mix", "cart", "fanart" and "marquee" (its logo). The last
                         // argument is the largest side in pixels (48 to 1920; 480 when left out). Mirmire answers it
                         // from wherever the artwork is kept, so it needs no "internet" permission. Each kind but
                         // "marquee" falls back to another picture of the game. A game with no picture at all gets
                         // a stand-in cover from Mirmire for "box", "box3d", "mix" and "cart" (a plain case with its
                         // console's icon and its title); "screenshot", "title" and "fanart" answer 404
                         // From API 8 also "spine" and "back": scans of the box's spine and back. Like "marquee" they have no
                         // stand-in, so most games answer 404; draw your own when the picture fails to load
mirmire.games.video(id)  // an address for the game's video, to use as a <video> src (API 8). See below
mirmire.games.manual(id) // opens the game's manual in Mirmire's reader, over your page (API 9). See below
mirmire.systems.all()    // consoles that have games: [{ id: "snes", name: "Super Nintendo", games: 42, onDevice: 7 }]
mirmire.systems.icon("snes", 300)   // an address for the console's icon, from the player's theme or icon pack

mirmire.bubble("Hi!", { ms: 3000, ai: false, x: 0.5 })
                       // a speech bubble Mirmire draws just above the widget, so it isn't cut off at the edges;
                       // x is where it points (0 = left, 1 = right), ai: true adds an "AI" tag
mirmire.openSettings() // opens the plugin's options page (needs "settings" in plugin.json)
mirmire.openPage("chat.html") // opens another of the plugin's own pages full screen, like its options page
mirmire.openSite("https://example.com/") // opens a website full screen inside Mirmire. Only https addresses on the hosts
                       // in "sites" (and their subdomains). The site is an ordinary web page: it gets no window.mirmire and
                       // none of your plugin's data. Links to other sites, and downloads, open in the device's browser.
mirmire.http(url, o)   // with "internet": any web request, made by Mirmire. See Servers and web services
mirmire.socket(url, o) // with "internet": a web socket, opened by Mirmire (API 7). See Web sockets
mirmire.servers.list("romm")                    // with "romm" or "homeassistant": servers Mirmire is connected to
mirmire.servers.request(id, "/api/stats", o)    // a request to one of them, signed in by Mirmire
mirmire.close()        // on the options page: closes it

// With the "achievements" permission:
mirmire.achievements()   // { user, points, rank, weekUnlocks, weekPoints, streakDays, mastered, beaten } or null
```

A game looks like this:

```json
{ "id": 42, "title": "Concentration Room", "system": "nes", "systemName": "Nintendo Entertainment System",
  "cover": "https://...", "favorite": false, "lastPlayed": 1731580000000, "playTimeMinutes": 95, "onDevice": true }
```

`cover` is a web address; showing it needs the `internet` permission too. `mirmire.games.art(id)` doesn't, and also works for artwork kept on the player's own storage, so prefer it.

From API 4, games in a list also have `added` (when the game joined the library), `genre`, `rating` (out of 5, to one decimal; 0 when unknown), `year` (the year it came out, 0 when unknown; from Mirmire 1.3.5, so check for it and fall back to `released` from `games.get()`) and `status` (`"want_to_play"`, `"playing"`, `"completed"`, or empty). `mirmire.games.get(id)` adds what's too long for a list: `description`, `developer`, `publisher`, `released`, `players`, `playCount`, and `achievements` and `achievementsEarned` (RetroAchievements).

From API 8, a game also says whether it has a video (`"video": true`), and `mirmire.games.video(id)` is its address. Like artwork, Mirmire answers it from wherever the video is kept (the web, the device's storage or a NAS), so it needs no `internet` permission. A plugin that also runs on an older Mirmire checks that `mirmire.games.video` is there before using it.

```html
<video muted loop autoplay playsinline></video>
<script>if (game.video && mirmire.games.video) document.querySelector("video").src = mirmire.games.video(game.id);</script>
```

- **Play it muted.** A page can't start sound by itself, and Mirmire's own music keeps playing behind your page.
- **Most videos are MP4.** A few libraries keep an animated GIF or WebP where the video goes; a `<video>` can't play those, so on its `error` event show the same address in an `<img>`.
- **One at a time.** Give `src` to the video the player is looking at, and take the element away when they move on.

An app with no cover of its own (an Android game, a port, or a streaming app such as Moonlight) has only its icon as artwork: small and square. From Mirmire 1.6.7 such a game has `"appIcon": true`; on an older Mirmire, its `cover` has `/stream-icons/` in it. Show the icon whole, in the middle of a card with the game's name, rather than stretched over a box-shaped tile, and leave it out of anything drawn full screen:

```js
function appIcon(g) { return g.appIcon === true || /\/stream-icons\//.test(g.cover || ""); }
```

From API 9, a game says whether it has a manual (`"manual": true`), and `mirmire.games.manual(id)` opens it in Mirmire's own reader over your page: pages turn with the D-pad or a swipe, **A** zooms and **B** closes it. Your page stays as it was underneath and gets a `mirmire:manualclosed` event when the player comes back. A plugin that also runs on an older Mirmire checks that `mirmire.games.manual` is there first.

```js
if (game.manual && mirmire.games.manual) button.onclick = () => mirmire.games.manual(game.id);
```

### The device

With the `system` permission (and `"api": 5`), a plugin can read how busy the device is, for a performance monitor.

```js
mirmire.system.stats()
// { cpu:     { usage: 37, speed: 54, cores: [{ mhz: 1400, maxMhz: 2800 }, ...] },
//   gpu:     { usage: 21 },
//   ram:     { used: 5300, total: 7600 },      megabytes
//   disk:    { used: 201000, total: 238000 },  megabytes, the device's own storage
//   temp:    { cpu: 48.3, gpu: 46.1, battery: 31.2, status: "normal" },   degrees Celsius
//   battery: { level: 82, charging: true } }
mirmire.system.tools()   // opens Settings › Tools: the same readings, closing background apps and clearing caches
```

- **Some values are `null`.** Android only shows `cpu.usage`, `gpu.usage`, `temp.cpu` and `temp.gpu` to apps with shell access, which the player sets up once in Mirmire (**Settings › Tools** explains how); some devices don't report them at all. `cpu.speed`, the cores' clock speed as a percent of their fastest, is usually there and is a fair stand-in for `cpu.usage`. A device with no battery has `battery.level: null`.
- **`temp.status`** is how hot Android says the device is: `"normal"`, `"warm"`, `"hot"` or `"critical"` (`null` before Android 10).
- **Ask every second or two, not faster.** Mirmire takes a new reading at most every 0.7 seconds however often you ask, and the first `cpu.usage` arrives with the second reading. Stop while `document.hidden` is true.

[Vitals](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/vitals) in the catalog is a complete example.

### Servers and web services

With the `internet` permission (and `"api": 6`), `mirmire.http()` makes any web request: a POST to sign in, an `Authorization` or `X-Api-Key` header, a PUT or DELETE. Mirmire makes it itself, so it works whatever the server's CORS settings and reaches a server on the player's own network (`http://192.168.1.20:8080`). That's what a dashboard widget for a home server needs: RomM, Jellyfin, Pi-hole, a download client.

```js
const r = await mirmire.http("http://192.168.1.20:8080/api/stats", {
  method: "GET",                                  // or POST, PUT, PATCH, DELETE, HEAD
  headers: { Authorization: "Bearer " + token },
  body: { name: "Mirmire" },                      // a string, or an object sent as JSON
  timeout: 15,                                    // seconds, 1 to 60
  as: "text",                                     // or "dataUrl" for a picture: a data: address for an <img>
  selfSigned: true,                               // API 7: also accept the certificate a server made for itself (see below)
});
// { ok: true, status: 200, headers: { "content-type": "application/json" }, body: "…", json() }
if (r.ok) console.log(r.json().ROMS);
else console.log(r.status ? "The server said " + r.status : "Can't reach it: " + r.error);
```

- **It always resolves.** A server that can't be reached gives `ok: false`, `status: 0` and an `error`. A server that answers with an error gives `ok: false` with its `status` and `body`.
- **Pictures from an http server** (most servers at home) won't show in an `<img>`: your page is https, and a web view won't show an http picture on it. Fetch them with `as: "dataUrl"` and use the answer as the `src`.
- **Nothing is cached**, unlike `fetch()`. Keep what you need to show offline in `mirmire.storage`, and say when it's from.
- **No cookies are kept** between requests. Sign in for a token and send it in a header.
- **Answers are up to 4 MB.**
- **A server Mirmire already knows needs no sign-in:** see [Servers Mirmire is connected to](#servers-mirmire-is-connected-to). For any other, **ask the player for the server's address, and sign in from the options page.** Where the server can sign in a device with a code (RomM does), use that instead of asking for a password. Keep the token with `mirmire.storage`, which stays on the device.
- **A server with its own certificate** (most NAS boxes and routers at an `https` address) is refused, as in any browser, unless you pass `selfSigned: true` (API 7). Mirmire then remembers the certificate the first time your plugin reaches that address, and accepts only that one there from then on; a different one fails with an `error`. Call `mirmire.certificates.forget(address)` when the player connects again from your options page, so a certificate the server made anew is taken as its own. A certificate the device already trusts passes as always. An older Mirmire ignores the option.
- **Send what you read only to the server it came from.**

#### Web sockets

A page in a web view can't open `ws://` to a server on the player's network, or `wss://` to one with its own certificate. From API 7, `mirmire.socket()` can: Mirmire opens it.

```js
const s = mirmire.socket("ws://192.168.1.30/api/current", { selfSigned: true });
s.onopen = () => s.send(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "core.ping", params: [] }));
s.onmessage = (e) => console.log(JSON.parse(e.data));
s.onclose = (e) => console.log(e.error ? "Lost it: " + e.error : "Closed");
// s.readyState is 0 (opening), 1 (open), 2 (closing) or 3 (closed), as a browser's WebSocket; s.close() closes it
```

- **Text only**, up to 1 MB a message, and four sockets a page. `send()` throws when the socket isn't open.
- **`onclose` always comes**, with an `error` when the socket failed or never opened (`onerror` gets the same just before).
- **Mirmire closes it** when your page goes. A widget off screen keeps its socket: close it yourself when `document.hidden` turns true, and open it again when it's back.
- **Check for it**: `if (mirmire.socket)`. On an older Mirmire fall back to `new WebSocket()`, which reaches `wss://` addresses with a trusted certificate.

[NAS](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/nas) in the catalog uses both: it talks to a TrueNAS over its web socket, at the certificate the TrueNAS made for itself.

[RomM](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/romm) in the catalog is a complete example: it finds the server, signs in with a code, and shows the server's numbers and latest games.

### Servers Mirmire is connected to

A player who already added a RomM library in **Settings › Library**, or connected Home Assistant in **Settings › Home Assistant**, shouldn't have to sign in again for a widget. With the `romm` or `homeassistant` permission (and `"api": 6`), a plugin can use those connections: it names the server and a path, and Mirmire sends the request with its own sign-in. The plugin never sees a password or token, and the request can't go to any other address.

```js
const servers = mirmire.servers.list("romm");   // or "homeassistant", or no argument for all the plugin may use
// [{ id: "romm:3", kind: "romm", name: "RomM", url: "http://192.168.1.20:8080" }]
if (servers.length) {
  const r = await mirmire.servers.request(servers[0].id, "/api/stats");
  if (r.ok) console.log(r.json().ROMS);
}
```

- **The answer is the same as from `mirmire.http()`**: `ok`, `status`, `headers`, `body`, `json()`, and `as: "dataUrl"` for a picture.
- **RomM is read-only**: GET and HEAD. **Home Assistant** takes GET and POST, under its `/api/`: `/api/states/light.desk` to read, `/api/services/light/toggle` with a `body` to run an action.
- **`url` is for showing** where the server is, and for pictures the server shows without signing in. Pass `id` to `request()`.
- **Offer your own sign-in as well**, with `mirmire.http()`, for players whose server isn't connected to Mirmire. [RomM](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/romm) does both: it uses the player's RomM library when there is one, and signs in with a code when there isn't.

### AI

With the `ai` permission, a plugin can ask Mirmire's AI for a short line about a game (a tip, a fun fact or a comment on
the collection) and, from a full-screen page, hold a chat the player types. The player sets the AI up once in
**Settings › AI**, and turns it on or off for each plugin on that plugin's options page. It's off until they turn it on.

- **Where it runs (chosen in Settings › AI):** Google Gemini, Groq or OpenRouter (free tiers, with the player's own API key),
  any server with an OpenAI-style API (LM Studio or Ollama on a PC), or a model downloaded to the device (Qwen3 0.6B,
  344 MB; Qwen3 1.7B, 977 MB; Gemma 4 E2B, 2.6 GB; Gemma 4 E4B, 3.7 GB).
- **What's sent:** for hints, Mirmire writes the question itself from the game's title and console, or a few titles from the
  collection; a plugin can't add its own text. A chat sends what the player types and the last game's title. File paths,
  accounts and keys are never sent.
- **Keys:** kept in Mirmire's private storage on the device, never in backups or logs, and never shown to plugins.
- **Where the player is:** with the `achievements` permission too, hints about the game being played (and chat) include
  RetroAchievements' live status for it, such as "World 3-2, 4 lives", when the player is signed in to RetroAchievements
  and the game has one. Their RetroAchievements name is never sent.
- **Limits:** hints, one every 4 minutes and 30 a day per plugin; chat, one message every 2 seconds and 150 a day.
  `test()` doesn't count.

```js
// Any page:
mirmire.ai.status()  // { enabled, ready, provider, providerLabel }: enabled = on for this plugin, ready = set up in Settings
mirmire.ai.ask("game", gameId, { name: "Mochi" }).then((r) => { if (r.ok) say(r.text); })   // r = { ok, text } or { ok: false, error }
// kinds: "game" (just played), "playing" (being played now), "collection" (a few of the player's games)
// name: what the AI calls itself (letters, digits and spaces, up to 20); "Mirmire" when empty
mirmire.ai.settings()   // opens Settings › AI

// Only on a full-screen page (the options page, or one opened with openPage):
mirmire.ai.configure({ enabled: true })   // this plugin's switch; returns the new status
mirmire.ai.test({ name: "Mochi" })        // a Promise like ask(); shows whether the setup works
mirmire.ai.chat([{ role: "user", text: "Any tips for Contra?" }], { name: "Mochi" })
                                     // a conversation the player types: the last 12 messages ("user" or "assistant"),
                                     // each up to 500 characters; the most recently played game is mentioned to the AI.
                                     // Resolves to { ok, text } or { ok: false, error }
```

Hint replies are a single line of plain text, at most about 160 characters; chat replies are up to a few sentences.
When the AI isn't set up, the quota is used up or the device is offline, `ask()` returns `{ ok: false }`. Fall back to your
own lines quietly, and mark AI lines so players can tell them apart (Pixel Pal adds an **AI** tag to its speech bubble).

### Events

```js
// The player pressed A (or tapped) on your widget.
window.addEventListener("mirmire:select", () => feed());

// The player switched themes. mirmire.theme has the new colors.
window.addEventListener("mirmire:theme", () => redraw());

// The library changed: new games, a favorite, a finished download, a game just played. Ask for the lists again.
// Sent to a Big Picture.
window.addEventListener("mirmire:library", () => reload());

// Something about the game being played changed: ask mirmire.nowPlaying() again (API 15).
// Sent to a Big Picture's page beside the game.
window.addEventListener("mirmire:nowplaying", () => draw());
```

### Theme colors

The theme's colors are set as CSS variables on the page, so your widget matches every theme without extra work:

```css
.title { color: var(--primary); }
.card  { background: var(--surface-variant); color: var(--on-surface); border-color: var(--outline); }
```

The variables are `--primary`, `--on-primary`, `--secondary`, `--tertiary`, `--background`, `--on-background`, `--surface`, `--on-surface`, `--surface-variant`, `--on-surface-variant`, `--outline` and `--error`.

Three more are the same in every theme, because they mean something: `--favorite` (the pink-red of a favorite's heart), `--gold` (ratings and trophies) and `--success` (it worked, or it's on the device). They're there from Mirmire 1.3.5, so give a fallback: `fill: var(--favorite, #FF6B8A)`, `var(--gold, #FFC23D)`, `var(--success, #4FD18B)`. Prefer a small picture to words for this kind of fact (a heart, a star, a cloud with a tick or an arrow): the catalog's Big Pictures show how.

The page background is transparent: Mirmire draws the card behind your widget, with the theme's shape, and the focus outline around it.

### An options page

Add `"settings": "settings.html"` to `plugin.json` and a `settings.html` next to `index.html`. It opens full screen, with the same `window.mirmire` and the same storage as the widget, so save choices with `mirmire.storage.set()`. When it closes, the widget reloads to pick them up. On a controller, the arrow keys reach the page as `keydown` events and A clicks the focused element, so use real buttons and inputs and move focus with the arrows. B closes the page.

Theme Studio previews the widget page only; add an options page (or other pages you open with `mirmire.openPage`) to the ZIP by hand. In the preview, `mirmire.ai` gives sample answers, `mirmire.bubble` shows along the top, and `mirmire.games.playing()` returns the first sample game.

## Make a Big Picture

A Big Picture plugin replaces the whole of Big Picture with your page: your layout, your motion, your idea of what a library should look like. (Need a 3D engine or native speed instead of a web page? A separate app can be a Big Picture too: see [Make a Big Picture app](BRIDGE.md).) Players install it like any plugin and pick it in **Settings › Layout › Big Picture style**. [Game Wall](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/game-wall), [Crossbar](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/crossbar), [Ledger](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/ledger) and [Timeline](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/timeline) in the catalog are complete ones, each a single readable file, and each a different idea of what a library can look like. [Channel 3](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/channel-3) draws everything on a small canvas, as an old TV. [Shelves](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/shelves) is a larger one: boxes in CSS 3D, console models drawn with three.js, and a game's video. [Homestead](https://github.com/Mirmire-Launcher/mirmire-specials), one of Mirmire's own special plugins, shows how far one can go: a farm that follows the player's season, clock and weather with `homecontext` and `soundtrack`. Its source isn't public. Theme Studio's **New Big Picture** starts from Game Wall, and Ledger, Timeline and Crossbar are among its templates.

```json
{
  "id": "game-wall",
  "name": "Game Wall",
  "author": "Your name",
  "version": 1,
  "description": "A Big Picture that is one wall of covers.",
  "kind": "bigpicture",
  "entry": "index.html",
  "permissions": ["library"],
  "api": 4
}
```

Your page fills the screen, inside the camera cutout and system bars. The page background is transparent, so the player's theme wallpaper shows wherever you paint nothing; paint `html` or `body` to cover it. Theme colors arrive as the same CSS variables a widget gets.

### The controller

Presses arrive as `mirmire:button` events. There is no mouse and no browser focus to rely on: keep track of what's selected yourself, and draw it.

```js
window.addEventListener("mirmire:button", (e) => {
  const { button, repeat } = e.detail;   // repeat is true while a direction is held
  if (button === "right") move(+1);
  else if (button === "a") mirmire.games.play(selected.id);
  else if (button === "b") { if (!goBack()) return; }   // nowhere to go back to: leave B alone
  else return;
  e.preventDefault();                    // you used the press
});
```

| `button` | Comes from |
|---|---|
| `up`, `down`, `left`, `right` | The D-pad, the left stick, or a keyboard's arrows. Held, they repeat with `repeat: true`. |
| `a` | A, Enter, or OK on a remote. |
| `b` | B, Esc, or Android's Back. |
| `x`, `y`, `l1`, `r1`, `l2`, `r2`, `select` | Those buttons. |

Players who swapped A and B, or remapped a button, get what they chose: you always see the button's meaning. Touch works as on any web page, so make covers and tabs tappable too.

**Mirmire keeps a way out that your page can't take away:**

- **Start** always opens Mirmire's own menu: volume, sounds, controllers, switching player, **All settings**, **Use Mirmire's Big Picture** and **Exit Big Picture**. Your page never sees Start.
- **B** opens that menu when you don't call `preventDefault()` on it. Take B while you have somewhere to go back to, and leave it alone on your first screen. Three quick presses of B always open it.
- **L3** (a press of the left stick) opens Mirmire's quick menu, as on every screen.
- **By touch,** Mirmire draws a small **Menu** button of its own in the top right corner when Big Picture opens and for a few seconds after each touch. It opens the same menu. Keep that corner free of anything a player needs to tap, and consider a menu button of your own that calls `mirmire.bigPicture.menu()`, as Game Wall has.

### What a Big Picture can do

```js
mirmire.bigPicture.menu()      // opens Mirmire's menu (the one on Start), for a button of your own
mirmire.bigPicture.settings()  // opens Mirmire's Settings (asks for the parent's PIN when they're locked)
mirmire.bigPicture.search()    // opens the quick menu's search
mirmire.bigPicture.exit()      // leaves Big Picture, back to the home screen
mirmire.bigPicture.select(id)  // tells Mirmire which game the player is on (null for none), so a handheld's
                               // second screen shows it
mirmire.bigPicture.screenEffect("crt")  // games started while yours is the Big Picture in use get CRT scanlines in
                               // RetroArch; null puts that back (API 10). See below
mirmire.bigPicture.switchPlayer()  // opens the choice of player, or the menu when there's only one (API 11)

// With the "homecontext" permission (API 11); a mirmire:home event says when any of it changed:
mirmire.bigPicture.home()      // { name, avatar?, animations, opening, configured, unit?, tempC?, code? }
                               // configured: a Weather widget has a city. unit is "c" or "f"; code is a WMO weather code

// With the "library" permission, as well as everything a widget gets:
mirmire.games.favorite(id, true)   // marks a game as a favorite, or not (false)
mirmire.games.download(id)     // downloads a game that's only on the player's storage (API 13)
mirmire.games.downloading(id)  // how that's going: { state: "waiting" | "running" | "done" | "failed", done: 0 to 1, error },
                               // or null when you asked for none. Ask again every half second or so (API 13)
mirmire.games.cancelDownload(id)   // calls it off (API 13)
```

`mirmire.openSettings()`, `openPage()` and `openSite()` work as in a widget, and open over your Big Picture. `mirmire.bubble()` does nothing here: draw your own.

From API 10, a Big Picture drawn as an old TV can have its games look the part: after `mirmire.bigPicture.screenEffect("crt")`, a game that runs in RetroArch starts with the CRT screen effect, in place of its own screen effect and of an upscaler. It holds only while your plugin is the Big Picture the player has chosen, and for that launch only: the player's RetroArch settings aren't rewritten, handheld consoles keep their own look, and other emulators aren't touched. Mirmire remembers what you asked for, so call it when the player changes the setting and once when your page loads; `null` turns it off. Make it the player's choice, as [Channel 3](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/channel-3) does, and check that `mirmire.bigPicture.screenEffect` is there on an older Mirmire.

What you list is what Mirmire's own Big Picture would: games hidden by library cleanup or by a child's profile aren't in `mirmire.games.all()`.

### Sounds and music

A Big Picture gets the player's theme sounds and music without doing anything: Mirmire plays a sound for each press and the theme's music behind your page. To give yours its own, add the files to the ZIP and name them in `plugin.json`:

```json
"sounds": { "move": "sounds/move.wav", "select": "sounds/select.wav", "back": "sounds/back.wav" },
"music": ["music/drift.ogg"]
```

| Sound | Plays when |
|---|---|
| `move` | The D-pad or left stick is pressed |
| `select` | A, X, Y or Select |
| `back` | B |
| `tab` | L1, R1, L2 or R2 |
| `menu` | Start, when Mirmire's menu opens |
| `favorite` | A game is marked a favorite |
| `launch` | A game starts |
| `edge` | A press that nothing used, which is rare in a Big Picture |
| `opening` | Your Big Picture opens, once each time the player enters Big Picture (API 11) |
| Any other name, such as `crash` | You call `mirmire.bigPicture.sound("crash")` (API 13). Up to 8 of your own, in lowercase letters, numbers and dashes |

- **Anything you leave out stays the theme's.** Supply only `move` and `select` and the rest of the sounds, and the music, are the player's theme's. With no `music`, the theme's music plays.
- **Mirmire plays them,** so they follow the player's **Menu sounds** and **Background music** switches and volumes, and stop when a game starts. Your page doesn't play audio itself.
- **Files** are WAV, OGG or MP3, inside the ZIP. Keep menu sounds short (under a second) and as WAV or OGG. Music tracks play in order and repeat; one track that loops cleanly is enough. Up to 8 tracks.
- **Music for the season, the hour and the date (API 12):** `soundtrack` maps a scene or a date to a file. Mirmire looks for today's date (`"2026-10-20"`), then the day of any year (`"12-25"`), then `"morning"` (from 6:00 until noon, Mirmire 1.6.28), then the season and time of day (`"winter-night"`: `spring`, `summer`, `autumn` or `winter`, with `day` from 6:00, `dusk` from 17:00 or `night` from 20:00), and plays `music` when none fits. If your page has its own season or time setting, `mirmire.bigPicture.musicScene("summer-dusk")` picks that scene's track; a date still comes first. These files get up to 20 MB of their own on top of the 20 MB a plugin may have.
- **A moment of silence (API 13):** `mirmire.bigPicture.pauseMusic(true)` holds the music, for an effect that should be heard alone, and `pauseMusic(false)` lets it go on.
- **They play only while your Big Picture is on screen.** On a game's page or in Settings, the theme's are back.
- Theme Studio doesn't add these fields: put the files in the ZIP and the two fields in `plugin.json` by hand, as with an options page.

### A second screen of your own

On a handheld with two screens, Mirmire shows the selected game's details, or the player's widgets, on the second one. From API 14 a Big Picture can draw that screen too: name a page in `plugin.json`, and Mirmire shows it there while your Big Picture is on the main screen.

```json
"secondScreen": "companion.html"
```

- **It is another page of the same plugin,** with the same `window.mirmire`, permissions and storage. `mirmire.size` is `"secondscreen"`. It is played by touch: it gets no `mirmire:button` events, and the controller stays with your main page.
- **The two pages talk with `mirmire.bigPicture.post(message)`.** The other page gets a `mirmire:message` event whose `detail` is what you posted (anything JSON can hold, up to 16 KB). Post what's selected from the main page, and what was tapped from the second:

```js
// index.html
mirmire.bigPicture.post({ type: "state", game: selected.id });
window.addEventListener("mirmire:message", (e) => { if (e.detail.type === "play") start(e.detail.game); });

// companion.html
window.addEventListener("mirmire:message", (e) => { if (e.detail.type === "state") show(e.detail.game); });
startButton.onclick = () => mirmire.bigPicture.post({ type: "play", game: shown });
mirmire.bigPicture.post({ type: "hello" });   // it loads after the main page: ask for what's selected
```

- **A message to a page that isn't there is dropped,** as on a device with one screen. Keep the main page whole without it.
- **Keep calling `mirmire.bigPicture.select(id)`** all the same: an older Mirmire, and one where the player turned the second screen off, use it.
- Launching a DS, 3DS or Wii U game hands the second screen to the emulator, as always.

### A page beside the game

While a game runs on one screen, Mirmire's **Now playing** page shows on the other: the session, the achievements, the manual and the player's notes. From API 15 a Big Picture can draw that page too:

```json
"nowPlaying": "beside.html"
```

- **It shows when the player has During a game set to Now playing,** which is how game details start out. It takes the place of Mirmire's page, and of your `secondScreen` page until the game ends. Name the same file for both and it stays loaded: tell the two apart by whether `mirmire.nowPlaying()` is `null`.
- **With only a `secondScreen` page,** that page stays up while a game runs, in place of Mirmire's Now playing.
- **`mirmire.nowPlaying()`** is the play as it is now, or `null`. It needs the `library` permission, and `achievements` for the achievements. A `mirmire:nowplaying` event on `window` says something in it changed:

```js
{
  game: { id, title, system, … },   // as from mirmire.games.recent()
  startedAt: 1798578869000,         // when this play began, in milliseconds
  playTimeMs: 5400000,              // played before this session
  battery: "82% ⚡",                 // text to show, or null; ⚡ while charging
  achievements: {                   // null without any, until they're known, or without the permission
    total: 42, earned: 17,
    where: "World 3-2, 5 lives",    // what RetroAchievements says the player is doing, or null
    unlocked: [{ id, title, description, points, badge }],    // this session's, newest first
    remaining: [{ id, title, description, points, badge }]    // badge is a picture's address
  }
}
```

```js
function draw() {
  const now = window.mirmire.nowPlaying?.();
  if (!now) return;
  title.textContent = now.game.title;
  session.textContent = Math.floor((Date.now() - now.startedAt) / 60000) + " min";
}
window.addEventListener("mirmire:nowplaying", draw);
setInterval(draw, 60000);
draw();
```

- **Go easy on the processor.** The game needs it: no animation that never stops, and nothing drawn more often than it changes. Achievements are looked at about once a minute.
- **It is a page like your `secondScreen` one,** with `mirmire.size` `"secondscreen"` and `mirmire.bigPicture.post()` to reach your main page. **It is played by touch,** and the controller stays with the game. `mirmire.games.manual()` opens the manual over your page.
- **The player's notes are never given to plugins,** and a hidden game isn't named: `mirmire.nowPlaying()` is `null` for it, as it is without the `library` permission and on any page that isn't beside a game.
- A phone or tablet used as the second screen shows Mirmire's own page.

### Phones: the camera cutout and touch

On a phone, Big Picture is played by touch, and in landscape the camera cutout sits at one side of the screen.

- **By default, Mirmire keeps your whole page clear** of the cutout and the system bars, leaving the same room on the right as the cutout takes on the left (or the other way round), so your page stays centred. The strips beside it show the theme's wallpaper.
- **With `"edgeToEdge": true`,** your page fills the whole screen, and Mirmire tells it which edges to keep text and buttons clear of. The sizes are in CSS pixels, as the variables `--safe-top`, `--safe-right`, `--safe-bottom` and `--safe-left`, and as `mirmire.safeArea` (`{ top, right, bottom, left }`). They change when the phone turns, with a `mirmire:safearea` event. Paint your background everywhere, and place everything else inside them: `left: calc(2em + var(--safe-left, 0px))`. To keep things centred, as Crossbar does, use the larger of `left` and `right` on both sides; Mirmire's Menu button does the same. All four are `0` on a device with no cutout, and on an older Mirmire, which keeps your page clear of the cutout itself.
- **Make it work with a finger.** Taps arrive as ordinary clicks and pointer events. Give `html` and `body` `touch-action: none` if you handle drags yourself, so they don't scroll the page. Crossbar is an example: drag along the bar or the column to move, tap to play and hold for a game's page.
- **Keep the top right corner free.** Mirmire's **Menu** button appears there, inside the safe edges, after a touch (see [The controller](#the-controller)).

### Good to know

- **Your page starts again** when the player comes back from a game's page or from Settings (not from a game itself). Save where they were with `mirmire.storage.set()` as they move, and go back there when you load.
- **Draw only what's on screen.** A library can have thousands of games; a page with thousands of `<img>` elements crawls on a handheld. Game Wall keeps elements only for the rows in view.
- **Ask for artwork at the size you draw it,** `mirmire.games.art(id, "box", 300)`, not full size.
- **Size from the page, not the window.** Give `html` and `body` `height: 100%` and lay out inside the body. Don't use `position: fixed`, or `window.innerWidth` and `innerHeight`: in Mirmire they can describe an area larger than the screen, which puts things off its right and bottom edges. In scripts, use `document.documentElement.clientWidth` and `clientHeight`.
- **Scrolling areas can show the browser's focus outline.** Add `outline: none` to them.
- **A text field** brings up the on-screen keyboard; while it has focus, the D-pad and A go to the field instead of your `mirmire:button` handler. B closes the keyboard first.
- **Attract mode** (videos while Big Picture is left idle) belongs to Mirmire's own styles and doesn't run over a plugin.
- **Test on a real device.** Theme Studio previews the layout and the buttons (arrows, Enter = A, Esc = B, X, Y, Q and E = L1 and R1, 1 and 3 = L2 and R2, Tab = Select, M = Start) with sample games; speed on a handheld is something only the handheld can tell you. In a debug build of Mirmire, the page shows up in `chrome://inspect`, and `console.log` goes to logcat under `MirmirePlugin`.

## Tips

- **Size with the page, not with pixels.** The widget fills its card. Use `vh`, `vw`, percentages or flexbox, and check every size you list in Theme Studio.
- **Cards can be short.** On a phone held sideways a row is only about 90 pixels, so a card can be much smaller than in Theme Studio's preview: about 227 × 82 CSS pixels for Small, 472 × 82 for Wide, 472 × 183 for Medium, 962 × 183 for Large, and 284 tall for Tall and Full on a three-row page. Text sized from the card's height then comes out tiny, and Android draws nothing under 8 pixels. Give each text size a floor, such as `font-size: max(.62em, 11px)`, and when the text no longer fits, show less rather than shrinking it: hide second lines with `@media (max-height: 230px)`, and drop list rows that don't wholly fit. The widgets in the [catalog](https://github.com/Mirmire-Launcher/mirmire-plugins) all do this; [Newsstand](https://github.com/Mirmire-Launcher/mirmire-plugins/tree/main/plugins/newsstand) is a short example.
- **Keep it light.** Several widgets can be on screen at once, often on a handheld. Avoid heavy animation loops; pause them when `document.hidden` is true.
- **Don't expect a mouse.** Players select your widget with a controller. React to `mirmire:select` rather than to clicks on small buttons.
- **No links.** Navigation away from the plugin's page is blocked. Use `mirmire.games.open(id)` to open a game, and `mirmire.openSite()` to show a website named in `sites`.
- **No websites in frames.** An `<iframe>`, `<object>` or `<embed>` can show your plugin's own pages, not a page from the web: `window.mirmire` reaches every frame, so a framed website would get your plugin's permissions. Show a site with `mirmire.openSite()`, or read what you need from it with `fetch()` or `mirmire.http()`.
- **Each plugin is its own website.** Cookies and anything else the browser keeps for your pages aren't shared with other plugins. The address your pages load from isn't fixed, so use relative paths.
- **Store little.** `mirmire.storage` holds up to 64 KB per plugin, and stays on the device.
- **Only share what you're allowed to.** Credit art, fonts and sounds in `author` or a README in the ZIP.

## Plugins in Mirmire Dashboard

[Mirmire Dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard) is Mirmire's Home page on its own: a light dashboard and home screen for a homelab, a wall tablet or a TV box, with no game library. It installs widget plugins from the same catalog and runs them the same way: the same sizes (including **Tall** and **Full**), `mirmire.rows`, theme colors, options pages, `mirmire.openSite()`, `mirmire.http()`, `mirmire.socket()` and `selfSigned`.

What it can't do is anything about games, so only some permissions work there:

| Permission | In Mirmire Dashboard |
|---|---|
| `internet` | Works as in Mirmire. |
| `system` | Works. Graphics load and some temperatures are `null` (Mirmire reads them through its own shell access), and `mirmire.system.tools()` opens Android's storage settings. |
| `homeassistant` | Works, with the Home Assistant connected in the Dashboard's **Settings › Home Assistant**. |
| `library`, `achievements`, `ai`, `emulators`, `romm` | Not available. A plugin that asks for any of them is listed under **Only in Mirmire** in the Dashboard's catalog and can't be installed there. |

Big Picture plugins are Mirmire only.

To check where it's running, read `mirmire.host`: `"dashboard"` in Mirmire Dashboard, `"mirmire"` in Mirmire (versions before 1.3.9 leave it out). In the Dashboard, `mirmire.games`, `mirmire.systems`, `mirmire.achievements()` and `mirmire.emulators` still exist and answer empty, and `mirmire.ai` answers with an error, so a plugin shared by both apps doesn't fail on them.

To make a widget that works in both, ask only for `internet`, `system` or `homeassistant`. Every **Home server** plugin in the catalog except RomM does.

## Share your plugin in Mirmire's catalog

Mirmire lists the plugins from **[mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins)** under **Settings › Plugins › Store**, where players install them with one press. To add yours, fork that repository, put your plugin's folder in `plugins/`, and open a pull request. Its [README](https://github.com/Mirmire-Launcher/mirmire-plugins#add-your-plugin) has the steps and what a pull request needs.

## Install a plugin

- **Settings › Plugins › Store**: pick one from the catalog and press **Install**, or
- **Settings › Plugins › Your plugins › Add a plugin** for a ZIP, or
- on the Home page, **Edit › Add widget › Plugins › Import a plugin ZIP**.

Mirmire shows the plugin's name, author and permissions, and installs it when you press **Install**. Then add a widget from **Add widget › Plugins**, or choose a Big Picture in **Settings › Layout › Big Picture style** and turn on **Big Picture**. To turn a plugin off or remove it, open **Settings › Plugins › Your plugins**; a Big Picture that's off or removed gives way to Mirmire's own.

## Troubleshooting

| Problem | Fix |
|---|---|
| "No plugin.json in that ZIP" | Zip the plugin folder's contents, so `plugin.json` is at the top. |
| The widget is blank | Check that `entry` names your page, and that sizes use `vh`/`%` rather than a fixed height. On a computer, Theme Studio's preview shows script errors as a message. |
| An image or font doesn't load | Paths are relative to the ZIP's top, for example `img/cat.png`. Web addresses need the `internet` permission. |
| `mirmire.games` returns nothing | Add `library` to `permissions`, then import the plugin again. |
| The old version still shows | Use the same `id` to replace a plugin. |
| A Big Picture shows up as a widget, or "needs a newer Mirmire" | Add `"kind": "bigpicture"` and `"api": 4`. Big Picture plugins need a Mirmire that offers plugin API 4. |
| The D-pad does nothing in a Big Picture | Listen for `mirmire:button` on `window`, not for `keydown`. |
| Stuck in a Big Picture | Press **Start**, or touch the screen and tap **Menu** in the top right corner (or press B or Back three times quickly), then **Use Mirmire's Big Picture** or **Exit Big Picture**. |
