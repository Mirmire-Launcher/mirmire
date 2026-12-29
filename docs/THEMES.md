# Mirmire theme packs

This is the file format reference. For a walkthrough, see [Make your own themes and icon packs](CREATING.md), or design a pack in **[Theme Studio](https://mirmire-launcher.github.io/mirmire/theme-maker/)**.

A theme is a ZIP whose **root** contains `theme.json`. Open **Settings › Themes › Add a theme ZIP** in the app to install one, or share it with every player through the [themes catalog](https://github.com/Mirmire-Launcher/mirmire-themes#add-your-theme). A theme in the catalog also needs an `"author"` and a `"description"` in `theme.json`, and an `id` of 2–48 lowercase letters, digits and hyphens (no underscores) that matches its folder's name. For the catalog, use MP4 or WebM video and no AAC sounds, and keep the pack under 50 MB. Importing the same `id` replaces that pack.

`version` is the schema version and must be `1`. IDs are 1–64 characters: lowercase letters, digits, hyphens or underscores, starting with a letter or digit. Unknown JSON keys are ignored.

The app accepts at most **1024 files** and **1 GB** uncompressed. Stay well under that: videos dominate the size.

## `theme.json`

```json
{
  "id": "neon-rider",
  "name": "Neon Rider",
  "author": "you",
  "version": 1,
  "dark": true,
  "colors": { "primary": "#00F0FF", "background": "#05060F" },
  "style": {
    "cardShape": "cut:12",
    "cardBorder": "#5500F0FF",
    "borderWidth": 1,
    "focusedBorderWidth": 2,
    "font": "monospace",
    "headerStyle": "BOLD_CAPS",
    "navigation": "rail"
  },
  "assets": {
    "wallpaper": "wallpaper.png",
    "wallpaperVideo": "wallpaper.mp4",
    "systemIcons": { "snes": "icons/snes.png" },
    "systemBackgrounds": { "snes": "backgrounds/snes.png" },
    "systemBackgroundVideos": { "snes": "backgrounds/snes.mp4" },
    "sounds": { "move": "sounds/move.wav", "button_x": "sounds/button_x.wav" },
    "music": ["music/loop.ogg"],
    "secondScreenWallpaper": "second-screen/wallpaper.png"
  },
  "secondScreen": { "background": "art", "dim": 0.45, "idle": "clock" }
}
```

Paths must stay inside the pack (no `..`, no absolute paths). You can omit the maps and drop files into the folders below — Mirmire picks them up by name.

### A matching Big Picture

`"bigPicture": "frost"` names a Big Picture plugin from the plugin catalog that the theme was made to go with. When a player chooses the theme, Mirmire asks whether to use that Big Picture too, and installs it from the catalog if they say yes. Saying no keeps their Big Picture as it is; nothing changes until they answer. The Frost theme offers the Frost Big Picture this way, and [Homestead](https://github.com/Mirmire-Launcher/mirmire-specials), one of Mirmire's own special themes, offers the Homestead one; so do Paper Tiger and Seaglass. In the theme catalog, a theme that names none is still matched with a Big Picture that has the same id or name, and the question comes before anything is downloaded. It works the other way around too: installing the Big Picture from the plugin store offers the theme, and removing one of the two asks whether the other should go as well (Mirmire 1.6.25 and later).

`"onInstall": ["music", "weather"]` sets things up the first time a player installs the theme, and never when they update it. `"music"` turns theme music on (Settings › Look turns it off again). `"weather"` is for a theme that shows the weather: it asks for the player's city, unless a Weather widget already has one. Homestead uses both: its music starts with it, and its farm has the player's weather.

## Colors

`#RRGGBB` or `#AARRGGBB`. Omitted keys use Material defaults for `dark`.

| Key | Where it shows |
| --- | --- |
| `primary`, `onPrimary` | Buttons, focus, selected chips |
| `primaryContainer`, `onPrimaryContainer` | Filled selection, Play |
| `secondary`, `onSecondary`, `secondaryContainer`, `onSecondaryContainer` | Accents |
| `tertiary`, `onTertiary` | Achievements, extra highlights |
| `background`, `onBackground` | Screen behind cards |
| `surface`, `onSurface` | Cards and panels |
| `surfaceVariant`, `onSurfaceVariant` | Subtitles, muted rows |
| `surfaceContainer`, `surfaceContainerHigh` | Rows, docks |
| `outline` | Borders |
| `error` | Warnings |
| `lights`, `lightsRight` | Stick lights on Retroid and AYN handhelds (left, right). Omit `lightsRight` to use one color. Without them, the lights follow `primary` |

## Style

| Field | Values | Notes |
| --- | --- | --- |
| `cardShape` | `rounded:16` or `cut:10` | Size 0–48 dp. `rounded` / `cut` alone use 12 dp. |
| `cardBorder` | color | Omit for no border. |
| `borderWidth` | 0–8 | dp |
| `focusedBorderWidth` | 1–8 | Controller / keyboard outline. Default 3. |
| `font` | `monospace`, `sans`, `serif`, `cursive`, `file:fonts/Custom.ttf` | TTF or OTF, licensed for distribution. Prefer under 2 MB. |
| `headerStyle` | `PLAIN`, `BOLD_CAPS`, `UNDERLINED` | Section titles. |
| `navigation` | `rail` / `side`, `top` or `machine` | Home menu this theme is designed for. Users can override `rail` and `top` in Layout. `machine` (Mirmire 1.6.27) draws Home as a ticket machine; see [Ticket machine](#ticket-machine). |
| `tiles` | object, see below | A soft repeating pattern behind everything, used when the theme has no wallpaper. |
| `focus` | `outline`, `corners` or `frame` | How the selected tile is marked: the usual outline, corner brackets, or a thick frame. Default `outline`. |
| `focusColor` | color | Color of that mark. Defaults to `primary`. |
| `bezel` | `true` / `false` | Plain cards in the surface color with a soft shadow; console icons fill the card and game art sits inset, like apps on a handheld's home menu. |
| `glass` | `true` / `false` | See-through cards, tiles, Home panels and popups with a bright rim, so the wallpaper shows through them. Popups also blur the screen behind them on Android 12 and later. Suits a soft wallpaper such as blurred glows. |
| `stockWallpaper` | `true` / `false` | `false` shows a gradient from `primary` to `background` when the theme has no wallpaper or `tiles`, like the built-in Mirmire theme. By default Mirmire's own wallpaper is used. |

### Ticket machine

`"navigation": "machine"` replaces the home menu with a ticket machine, as Mirmire's Paper Tiger theme has: buttons for every page on its front, and a ticket beside it for the selected game or console. It needs a logo in `assets.dashboardLogo`, and takes its pictures from `assets.machine`, all of them optional:

| Name | Picture |
| --- | --- |
| `roof`, `marquee`, `panel`, `body` | The machine's roof, the lit sign with the logo, its front, and the case around it |
| `lantern` | Hangs at each end of the roof and sways |
| `wall`, `street` | What it stands against, and the ground |
| `hero` | A character beside it: four frames side by side |
| `hero-jump`, `hero-palm`, `hero-kick`, `hero-punch`, `hero-run`, `hero-air-palm` | The character's moves when the page changes. `hero-run` has eight frames and `hero-air-palm` one |
| `pet` | A small companion |

An older Mirmire shows the side menu instead. With Mirmire's animations off, everything holds still.

### Tiles

A light, handheld-menu-style backdrop without an image file. Pearl Console (stripes) and Sky Console (blocks) use it.

```json
"tiles": { "kind": "blocks", "base": "#EDF1F5", "ink": "#E2E8EE", "size": 34, "glow": "#2600A9E0" }
```

| Field | Notes |
| --- | --- |
| `kind` | `grid`, `stripes`, `dots` or `blocks` |
| `base` | The background color. Defaults to the theme's `background` |
| `ink` | Required: without it the pattern is left out. The pattern's color. Keep it close to `base` so text stays readable |
| `size` | Size of one step of the pattern, 8–160 dp. Default 28 |
| `glow` | Optional soft light from the top, usually your accent with some transparency (`#AARRGGBB`) |

## Wallpaper

Shown on Settings and every screen that is not a console page.

| | Image | Video |
| --- | --- | --- |
| Keys / files | `assets.wallpaper`, or a still named in that field | `assets.wallpaperVideo`, or a video path in `wallpaper` |
| Types | PNG, WebP, JPEG | MP4, WebM, MKV, M4V |
| Size | 1920×1080 (1280×720 minimum) | Same. H.264 + AAC in MP4 is the most compatible. |
| File size | Under 4 MB | 8–30 s seamless loop, under 40 MB |
| Notes | A dim overlay keeps text readable. | Plays muted on a loop. Pauses while a game is running. |

A pack can ship both. The user picks **Video** or **Image** in Look.

## Second screen

For handhelds with two screens (AYN Thor, AYANEO Pocket DS, a Retroid with the Dual Screen add-on), where Mirmire shows the selected game's details or the player's widgets on the second screen. All of it is optional.

| Key | Values | Default |
| --- | --- | --- |
| `assets.secondScreenWallpaper` | An image or a video for the second screen. 1240×1080 suits the AYN Thor and the Retroid add-on; it's cropped to fill other sizes. Under 4 MB for an image, 8–30 s and under 30 MB for a video. | The main wallpaper |
| `assets.secondScreenWallpaperVideo` | A video, when you ship both | |
| `secondScreen.background` | What's behind a game's details: `art` (the game's screenshot, blurred), `console` (this theme's backdrop for the game's console, or the game's art when there's none) or `wallpaper` (nothing over the wallpaper) | `art` |
| `secondScreen.dim` | How much the wallpaper is darkened, `0` to `0.9` | `0.45` |
| `secondScreen.idle` | When nothing is selected: `clock` (the clock and the Continue card) or `art` (just the wallpaper, for a picture made for the second screen) | `clock` |

While a game runs on the other screen, the second one can show **Now playing**. It follows the settings above, and can have a look of its own. An older Mirmire ignores these:

| Key | Values | Default |
| --- | --- | --- |
| `assets.nowPlayingWallpaper` | An image behind Now playing, darkened by `secondScreen.dim`. Under 4 MB. | The second screen's wallpaper |
| `secondScreen.nowPlaying.background` | `art`, `console` or `wallpaper`, as above | `wallpaper` with a Now playing wallpaper, otherwise `secondScreen.background` |
| `secondScreen.nowPlaying.art` | The game's picture: `box`, `box3d`, `mix`, `screenshot`, `title`, `cart` or `fanart` | `box` |
| `secondScreen.nowPlaying.hide` | A list of parts to leave out: `session` (time played), `where` (what RetroAchievements says the player is doing), `achievements` | Nothing |

```json
"secondScreen": { "nowPlaying": { "art": "cart", "hide": ["where"] } }
```

These wallpapers are used when the player has their background set to the theme's. Theme Studio's **Dual screen** preview shows both screens, with **In a game** for Now playing.

## Console icons

Drop images in `icons/` named for the system (`snes.png`, `SFC.png`, `MD.png`, `PS.png`…). GarlicOS, MinUI, muOS and ES-DE names all match. Or list them in `assets.systemIcons`.

| | |
| --- | --- |
| Types | PNG, WebP, JPEG |
| Size | 256×256 or 512×512, transparency, centered |
| File size | Under 200 KB each |
| Missing | Mirmire silhouettes |

## Console backgrounds

Drop files in `backgrounds/` (or a copied ES-DE `default-backgrounds` folder) using the same names. Videos (`snes.mp4`) loop instead of the still. You can also list them in `assets.systemBackgrounds` / `systemBackgroundVideos`.

| | Image | Video |
| --- | --- | --- |
| Types | PNG, WebP, JPEG | MP4, WebM, MKV, M4V |
| Size | 1920×1080 or 1280×720 | Same, 8–20 s loop |
| File size | Under 2 MB | Under 20 MB each |
| Missing | The theme wallpaper, then Mirmire’s |

Layout → Console backgrounds turns the set on or off. Look → Theme backgrounds picks video vs image when both exist.

## Sounds

Put clips in `sounds/` named for the action, or list them in `assets.sounds`. ES-DE names (`scroll`, `systembrowse`, `quicksysselect`) work.

Types: WAV, OGG, Opus, MP3, M4A, AAC, FLAC. Prefer short WAV or OGG. Under 200 KB and under 400 ms, except `launch` (up to 1 s).

| File stem | Plays when |
| --- | --- |
| `move` (`navigate`, `scroll`, `systembrowse`) | D-pad / stick between tiles |
| `select` (`confirm`) | A / Enter |
| `back` (`cancel`) | B / Back |
| `tab` (`quicksysselect`, `switch`) | L1 / R1 (and L2 / R2) changing tabs |
| `menu` (`open`) | Start opening Settings |
| `favorite` (`favourite`) | Favorite / pin |
| `launch` (`play`) | Play |
| `edge` (`bump`) | D-pad against the end of a list |
| `button_a` … `button_select` | That physical button, instead of the action above |

A theme with no sounds uses Mirmire’s. Look has an on/off and a volume. Touch Play / Favorite still use `launch` / `favorite`.

## Music

`assets.soundtrack` plays a track for the season, the hour or the date: `{ "winter-night": "music/winter-night.ogg", "12-25": "music/christmas.ogg", "2026-10-20": "music/dashain.ogg" }`. Mirmire looks for today's date, then the day of any year, then `morning` (from 6:00 until noon, Mirmire 1.6.28), then the season and time of day (`spring`, `summer`, `autumn` or `winter`, with `day` from 6:00, `dusk` from 17:00 or `night` from 20:00), and plays the theme's other music when none fits.

Audio files in `music/`, or `assets.music` as a list of paths. Several tracks shuffle and loop while the app is in front. Pauses for a game, a video preview with sound, or when the app is backgrounded.

Types: OGG, Opus, MP3, WAV, M4A, AAC, FLAC. Prefer OGG/Opus, 15–90 s loop, under 8 MB each. Look has an on/off (off by default) and a volume. A theme with no music uses Mirmire’s loop when music is on.

## System IDs and file names

`atari2600` (2600, atari), `atari7800` (7800), `atarilynx` (lynx), `nes` (fc, famicom), `snes` (sfc, superfamicom), `n64`, `gb` (gameboy), `gbc` (gameboycolor), `gba` (gameboyadvance), `mastersystem` (ms, sms), `megadrive` (md, genesis), `gamegear` (gg), `sega32x` (32x), `segacd` (megacd), `saturn`, `pcengine` (pce, tg16), `pcenginecd` (pcecd, tg16cd), `ngp`, `ngpc`, `wonderswan` (ws), `wonderswancolor` (wsc), `psx` (ps, ps1, playstation), `dreamcast` (dc), `nds` (ds), `psp`, `ps2` (playstation2), `gc` (gamecube), `wii`, `n3ds` (3ds), `psvita` (vita), `wiiu`, `switch` (nsw), `ps3` (playstation3), `xbox`, `xbox360` (x360), `dos` (msdos, dosbox, pc, exodos), `steam` (steamdeck).

## Layout of a pack

```
theme.json
wallpaper.png
wallpaper.mp4
fonts/Custom.ttf
icons/snes.png
backgrounds/snes.png
backgrounds/snes.mp4
sounds/move.wav
sounds/select.wav
sounds/back.wav
music/loop.ogg
second-screen/wallpaper.png
second-screen/now-playing.png
```

ZIP the **contents** of the folder, not the folder itself, so `theme.json` is at the archive root. 
