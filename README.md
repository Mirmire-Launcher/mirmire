<p align="center"><img src="docs/images/mirmire-icon.svg" alt="Mirmire" width="96"></p>

<h1 align="center">Mirmire</h1>

<p align="center"><b>A retro game launcher for Android handhelds, phones and TVs that plays your whole library straight from your NAS.</b></p>

<p align="center">
  <a href="https://github.com/Mirmire-Launcher/mirmire/releases/latest"><img src="https://img.shields.io/github/v/release/Mirmire-Launcher/mirmire?label=latest&color=FFB84D&labelColor=0B1326" alt="Latest release"></a>
  <a href="https://github.com/Mirmire-Launcher/mirmire/releases"><img src="https://img.shields.io/github/downloads/Mirmire-Launcher/mirmire/total?color=FF795D&labelColor=0B1326" alt="Downloads"></a>
  <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?labelColor=0B1326&logo=android&logoColor=white" alt="Android 8.0 or later">
</p>

<p align="center">
  <a href="https://github.com/Mirmire-Launcher/mirmire/releases/latest"><b>⬇ Download</b></a>
  &nbsp;·&nbsp;
  <a href="https://mirmire-launcher.github.io/mirmire/"><b>🌐 Website</b></a>
  &nbsp;·&nbsp;
  <a href="docs/GUIDE.md"><b>📖 User guide</b></a>
  &nbsp;·&nbsp;
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html"><b>🧩 Plugins</b></a>
  &nbsp;·&nbsp;
  <a href="https://mirmire-launcher.github.io/mirmire/theme-maker/"><b>🎨 Theme Studio</b></a>
  &nbsp;·&nbsp;
  <a href="https://mirmire-launcher.github.io/mirmire-dock/"><b>🖥️ Mirmire Dock</b></a>
</p>

<p align="center"><img src="screenshots/01-consoles.jpg" alt="Mirmire's consoles: Atari 2600 selected, with its games and a strip of 25 consoles" width="900"></p>

<p align="center">
  <img src="screenshots/53-home-page.jpg" alt="Home page" width="296">
  <img src="screenshots/03-games-grid.jpg" alt="Cover grid" width="296">
  <img src="screenshots/06-game-details.jpg" alt="Game details" width="296">
</p>

Most launchers expect your games on the device and leave the emulators, saves and BIOS files to you. Mirmire is built around a library that lives on your own storage, and takes care of the rest: it downloads a game when you press Play, sets up the emulator, syncs your saves and frees the space again later.

> **New: [Mirmire Dock](#️-mirmire-dock-your-library-on-your-computer)**, Mirmire's companion for macOS, Windows and Linux, is in beta. Choose what goes on each handheld, sync its saves and change its settings from your desk. [Download it](https://github.com/Mirmire-Launcher/mirmire-dock/releases).

## At a glance

| | | |
|---|---|---|
| 📡 **[Your NAS is the library](#-your-nas-is-the-library)**<br>SMB, SFTP, WebDAV, FTP, RomM and cloud drives. Games download when you press Play. | ⚙️ **[Emulators set up for you](#️-retroarch-and-standalone-emulators-set-up-for-you)**<br>RetroArch cores, hotkeys and picture settings, plus standalone emulators up to PS3 and Xbox 360. | 🔄 **[Saves that follow you](#-pick-up-where-you-left-off-on-any-device)**<br>Stop on the phone, continue on the handheld from the same moment. |
| 🧹 **[A clean, complete library](#-a-clean-complete-library)**<br>One version of each game, bad dumps flagged, every BIOS file checked. | 🚀 **[Native ports](#-native-ports-of-your-games)**<br>Recompiled games installed and fed your own copy, with texture packs. | 🩹 **[Patches](#-patches-translations-and-romhacks)**<br>Translations and romhacks from an IPS, UPS or BPS file, as a game of their own. |
| 🧱 **[A Home page you build](#-a-home-page-you-build)**<br>Widgets for your games, your day and your home servers. | 🧩 **[30 plugins](#-plugins)**<br>Pi-hole, Home Assistant, Jellyfin, Plex, Proxmox, Sonarr and Radarr, Steam and more, one press to install. | 🤖 **[Pixel Pal and AI](#-a-home-page-you-build)**<br>A pal on your Home page that gives hints and chats over the game, and answers to your questions about Mirmire. |
| 📺 **[Big Picture](#-big-picture-for-the-tv)**<br>A full-screen home for the TV in eleven styles, three of them in 3D. | 🪟 **[Two screens](#-two-screens)**<br>Dual-screen handhelds, a TV as the main screen, or a spare phone as the second. | 👨‍👩‍👧 **[Profiles and parental controls](#profiles-and-parental-controls)**<br>Each player's own saves, with age ratings and daily play time for children. |
| 🖥️ **[PC games, streamed](#️-your-pc-games-streamed)**<br>Moonlight, Artemis and Steam Link games next to everything else. | 💡 **[Stick lights](#-stick-lights-that-react)**<br>Retroid and AYN stick LEDs that follow the game, console or battery. | 🎨 **[Themes and Theme Studio](#make-it-yours-with-theme-studio)**<br>15 built-in themes, a catalog, and a studio in your browser. |

**37 consoles and computers**, from the Atari 2600 to the PlayStation 3: [the full list](#consoles).

## Your library

### 📡 Your NAS is the library

<p align="center"><img src="screenshots/02-games-list.jpg" alt="All games as a list, with the selected game's video and cover beside it" width="900"></p>

- **Any storage you have:** SMB, SFTP, WebDAV or FTP, a [RomM](docs/GUIDE.md#romm) server with its covers and saves, or Google Drive, Dropbox and OneDrive through [rclone](docs/RCLONE.md).
- **Nothing copied ahead of time:** a game downloads when you press Play, and big games you haven't played in a while are cleared to free space.
- **Away from home too:** the same library keeps working through [Tailscale](docs/GUIDE.md#adding-your-games).
- **Artwork without the wait:** what ES-DE, RetroArch or LaunchBox already downloaded shows up straight away. The rest comes from ScreenScraper or the Libretro thumbnails, with descriptions, ratings, videos, manuals and maps, and is kept on your storage for your other devices.
- **Moving in is easy:** favorites, play time and collections come over from [Pegasus and LaunchBox](docs/GUIDE.md#bring-over-from-pegasus-or-launchbox).
- **Going away?** **Pack for a trip** picks games to take offline, and everything syncs back when you're home.

| Settings › Library | Pack for a trip |
|---|---|
| ![Settings › Library with a WebDAV library](screenshots/10-settings-library.jpg) | ![Pack for a trip](screenshots/49-pack-trip.jpg) |

### 🗂️ Browse your way

- **Four ways to look at it:** a **Featured** view of your consoles, and games as a list with a preview pane, a cover grid or a showcase.
- **Your list:** mark games **Want to play**, **Playing** or **Completed**, keep favorites, and make collections.
- **Spotlight** leads with a daily pick over shelves that say why their games are there: quick to play, close to mastery, not tried yet.
- **Search** across every console, and a quick menu that's always on **L3**.
- **Built for controllers:** every screen works with a gamepad, a keyboard or touch, in landscape or portrait, with Xbox, PlayStation or Nintendo button labels.

| Cover grid | Showcase |
|---|---|
| ![Cover grid](screenshots/03-games-grid.jpg) | ![Showcase](screenshots/04-games-showcase.jpg) |
| **A game's page** | **Spotlight** |
| ![A game's page](screenshots/06-game-details.jpg) | ![Spotlight](screenshots/40-spotlight.jpg) |

### 🧹 A clean, complete library

- **One version of each game,** picked by your preferred regions. Betas, demos and prototypes are hidden.
- **Checked against No-Intro,** so bad dumps stand out.
- **A BIOS checker** tests every file each emulator needs by checksum, says exactly which folder it belongs in, and copies the right files from your storage. A game whose console is missing one tells you before you press Play.
- **Upload local games:** games in your local folder that are missing on the NAS go up with one tap.

| Library cleanup | BIOS files |
|---|---|
| ![Library cleanup](screenshots/45-library-cleanup.jpg) | ![BIOS files](screenshots/48-bios.jpg) |

### 🖥️ Your PC games, streamed

Games you stream with Moonlight, Artemis or Steam Link sit in their own **Streaming** console, next to everything else. Press Play and the game opens straight in the stream. A streamed game that's also in your Steam library shows once, with a **Stream** button.

## Playing

### ⚙️ RetroArch and standalone emulators, set up for you

- **RetroArch without its menus:** Mirmire downloads cores, sets hotkeys, auto-resume and a sharp picture, and suggests settings for your device, including FSR, ScaleFX or AI upscaling when your screen is much sharper than the game. Change any setting for all games, one console or one game, and frame the picture with bezels from The Bezel Project.
- **Standalone emulators for the bigger consoles:** DuckStation for PS1, Mupen64Plus FZ for N64, WatermelonDS for DS, ARMSX2 for PS2, hakuX for the original Xbox, Xendroid Plus for Xbox 360, ARMSX3 or aPS3e for PS3, and DroidDeck for your Steam games. Left on Automatic, Mirmire picks the one that fits when it's installed.
- **More from [EmuHub](https://getemuhub.app/):** each console's emulator list shows more emulators from its catalog, and **Settings › Emulators** tells you when an installed one has a newer version. Emulators that aren't on Google Play install straight from Mirmire.
- **Your own choice:** using a fork or an emulator Mirmire doesn't list? Pick **Use another installed app**, and Mirmire works out how to start games in it.
- **GPU drivers:** on Snapdragon devices it finds the latest custom Adreno drivers for the emulators that can load them.
- **Performance that learns:** each console gets a battery, standard or performance mode, and games that ran hot step down to a cooler one.

| Settings for every game | Just this console |
|---|---|
| ![RetroArch settings](screenshots/13-retroarch-device.jpg) | ![Per console](screenshots/14-retroarch-per-console.jpg) |
| **Which app plays each console** | **Suggested for this device** |
| ![Settings › Emulators](screenshots/11-settings-emulators.jpg) | ![Suggestions for this device](screenshots/13b-retroarch-suggestions.jpg) |

### 🚀 Native ports of your games

Some console games have been rebuilt as Android apps of their own (recompilations, decompilations and source ports) that run without an emulator, often at higher frame rates and in widescreen.

- **Get native port** on the game's page installs it from its developer's release when it suits your device.
- **Your copy, in the right place:** Mirmire puts your copy of the game where the port looks for it, and says whether it's the release the port needs.
- **Play uses the port** after the first play, with the same boot sequence, performance mode and play time as an emulator.
- **More than one port?** **Get native port** asks **Which port?**, with the best for your copy first.
- **Set up from a computer:** a few ports need a step on a computer first. [Mirmire Dock](#️-mirmire-dock-your-library-on-your-computer) can do it from your own copy and send the result to the handheld.
- **Texture packs:** for a port that takes them, **More › Texture packs for** *the port* downloads packs players have shared and puts them where the port reads them. For an emulator, **More › Texture pack** installs a pack you downloaded into the folder the emulator reads.

[How native ports work](docs/GUIDE.md#native-ports)

<p align="center"><img src="screenshots/76-native-ports.jpg" alt="Mario Kart 64's page offering its native port" width="900"></p>

### 🩹 Patches: translations and romhacks

On a cartridge game's page, **More › Apply a patch** takes a translation, romhack or fix as an IPS, UPS or BPS file (or a ZIP of them) and makes a patched copy as a game of its own, with the original's artwork, leaving the original alone. On a network library the copy goes next to the original, so every device gets it. A patch made for another release is caught before anything is saved. [More on patches](docs/GUIDE.md#patches-translations-and-romhacks)

### ⚡ Cheats

A game that plays in RetroArch gets **More › Cheats** when libretro's cheat database has codes for it: infinite lives, level select and the like, each with a switch. The ones you turn on apply from the game's next start, with nothing to set in RetroArch. Mirmire lists the codes made for your copy's region and says when it only has another release's. [More on cheats](docs/GUIDE.md#cheats)

![Cheats](screenshots/97-cheats.jpg)

### ⏯️ Save states

The save states you make in RetroArch show on the game's page, each with a picture and when it was made. **Play from here** starts the game at that moment, and the resume point you had is kept so you can go back to it. [More on save states](docs/GUIDE.md#save-states)

![Save states](screenshots/100-save-states.jpg)

### 📸 Your screenshots

Pictures you take in RetroArch show on the game's page, newest first, and the quick menu's **Screenshots** lists them for every game. Open one to share it, delete it or use it as the game's artwork. [More on screenshots](docs/GUIDE.md#your-screenshots)

![Your screenshots](screenshots/99-your-screenshots.jpg)

### 🔄 Pick up where you left off, on any device

- **Saves, save states and favorites sync** with your storage.
- **Continue on another device:** pick up your handheld and the home screen offers to continue the game you were playing on your phone, from the same moment.
- **Nothing lost at power-off:** press power mid-game and your saves upload before the device sleeps.
- **No shared storage?** Devices pair over Wi-Fi with a 6-digit code, or sync saves through [Syncthing](docs/GUIDE.md#syncthing).
- **Conflicts ask first:** played the same game on two devices before they synced? Mirmire asks which save to keep, or keeps both, and never overwrites progress.
- **Earlier saves:** your storage keeps the last five saves a newer one replaced. **More › Earlier saves** on a game's page lists them and puts one back, keeping the save you had. [More on earlier saves](docs/GUIDE.md#save-sync)
- **Backups:** your settings, play history, players, collections and more are backed up to your storage, kept in sync between your devices, and can be restored during setup. Passwords, keys and PINs are never in a backup; a restore lists the ones to enter again. [More on backups](docs/GUIDE.md#backups)

| Sync & backup | Continue on another device | Earlier saves |
|---|---|---|
| ![Sync and backup](screenshots/61-settings-sync.jpg) | ![Continue on another device](screenshots/47-continue.jpg) | ![Earlier saves](screenshots/98-earlier-saves.jpg) |

### 🏆 RetroAchievements

Progress on every game card and game page, the weekly challenge, and the games you're close to mastering in Spotlight.

### 💡 Stick lights that react

On Retroid and AYN handhelds, the stick lights follow the theme, the battery level, the console, the game's cover art or its performance mode. A one-time setup right on the device turns this on, with no computer or Shizuku needed.

| Light options | A game's color |
|---|---|
| ![Stick lights](screenshots/36-device-lights.jpg) | ![Game light](screenshots/39-game-light.jpg) |

## Home page and plugins

### 🧱 A Home page you build

<p align="center"><img src="screenshots/53-home-page.jpg" alt="The Home page: clock, Pixel Pal, the game to continue, RetroAchievements and the library" width="900"></p>

- **Built-in widgets:** clock, weather, calendar, the game to continue, recent and new games, achievements, the weekly challenge, play time, your library, music from your storage and bookmarks.
- **Widgets from your other apps,** and **plugins** from the catalog or a ZIP.
- **Arrange it your way:** drag and resize widgets by touch, or arrange them with a controller. Widgets sit on pages that fit the screen, side by side or stacked, and can turn by themselves. **Tall** and **Full** widgets fill a page from top to bottom.
- **Pixel Pal** lives on your Home page, with hundreds of characters from OpenPets. It gets hungry, bored and sleepy, and cheers when you earn achievements.
- **AI, if you want it:** turn it on in **Settings › AI** and Pixel Pal shares tips about the game you just played, chats when you're stuck and can float over the game. Use a free cloud AI (Gemini, Groq or OpenRouter) with your own key, your own server, or a model that runs offline on the device. Only game titles, consoles and what you type are sent.
- **Live translation for Japanese games:** in a RetroArch game, hold **Select** and press **Y** to see what the screen says in one of 13 languages. The screen is read on the device, and only its text goes to your AI.
- **Ask Mirmire:** in **Settings › AI**, ask why a game won't start or where BIOS files go. The answer comes from Mirmire's own notes and what's on your device (your consoles, emulators and missing BIOS files), lists the notes it used, and has a button to the Settings section that fixes it. Without an AI it shows the matching notes. With a cloud AI it sends your question, those notes and that short list about the device, never addresses, accounts or keys.

<p align="center"><img src="screenshots/63b-ask-mirmire.jpg" alt="Ask Mirmire answering &quot;Where do BIOS files go?&quot;, with the note it used and a button to Settings › RetroArch" width="900"></p>

| A page for how you play | A page for your home servers |
|---|---|
| ![Recently played, the EmuHub catalog, the play calendar, a speedrun record, Sky Clock and Vitals](screenshots/80-home-play-stats.jpg) | ![Uptime Kuma with eight monitors up, a Synology NAS and Proxmox](screenshots/88-home-servers.jpg) |
| **Welcome back** | **Chat while you play** |
| ![Pixel Pal welcomes you back after a game](screenshots/66-home-welcome.jpg) | ![Chat with Pixel Pal over a running game](screenshots/65-pal-chat.jpg) |

### 🧩 Plugins

A whole catalog, one press to install from **Settings › Plugins › Store**. Each plugin only reaches what it asks for, and you see that before it installs. **Update all** keeps them current.

| | Plugins |
|---|---|
| **Big Picture styles** | Game Wall · Crossbar · Ledger · Timeline · Shelves · Channel 3 · Frost · Porcelain · Homestead · Paper Tiger · Seaglass |
| **Home servers** | RomM · Pi-hole and AdGuard Home · Home Assistant · Jellyfin · Plex · Synology and TrueNAS · Tailscale and Headscale · OpenWrt · Uptime Kuma · Proxmox · Sonarr and Radarr |
| **How you play** | Play Calendar · Speedrun clock · Steam |
| **Emulators** | EmuHub catalog · Native ports |
| **Device and clock** | Vitals · Sky Clock |
| **News** | Newsstand |

<p align="center">
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#game-wall"><img src="docs/images/plugins/game-wall/icon.png" width="48" height="48" alt="game wall"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#crossbar"><img src="docs/images/plugins/crossbar/icon.png" width="48" height="48" alt="crossbar"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#ledger"><img src="docs/images/plugins/ledger/icon.png" width="48" height="48" alt="ledger"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#timeline"><img src="docs/images/plugins/timeline/icon.png" width="48" height="48" alt="timeline"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#shelves"><img src="docs/images/plugins/shelves/icon.png" width="48" height="48" alt="shelves"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#channel-3"><img src="docs/images/plugins/channel-3/icon.png" width="48" height="48" alt="channel 3"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#frost"><img src="docs/images/plugins/frost/icon.png" width="48" height="48" alt="frost"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#homestead"><img src="docs/images/plugins/homestead/icon.webp" width="48" alt="homestead"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#paper-tiger"><img src="docs/images/plugins/paper-tiger/icon.png" width="48" height="48" alt="paper tiger"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#seaglass"><img src="docs/images/plugins/seaglass/icon.png" width="48" height="48" alt="seaglass"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#romm"><img src="docs/images/plugins/romm/icon.png" width="48" height="48" alt="romm"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#ad-blocker"><img src="docs/images/plugins/ad-blocker/icon.png" width="48" height="48" alt="ad blocker"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#home-assistant"><img src="docs/images/plugins/home-assistant/icon.png" width="48" height="48" alt="home assistant"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#jellyfin"><img src="docs/images/plugins/jellyfin/icon.png" width="48" height="48" alt="jellyfin"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#plex"><img src="docs/images/plugins/plex/icon.png" width="48" height="48" alt="plex"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#nas"><img src="docs/images/plugins/nas/icon.png" width="48" height="48" alt="nas"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#tailscale"><img src="docs/images/plugins/tailscale/icon.png" width="48" height="48" alt="tailscale"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#openwrt"><img src="docs/images/plugins/openwrt/icon.png" width="48" height="48" alt="openwrt"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#uptime-kuma"><img src="docs/images/plugins/uptime-kuma/icon.png" width="48" height="48" alt="uptime-kuma"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#proxmox"><img src="docs/images/plugins/proxmox/icon.png" width="48" height="48" alt="proxmox"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#arr"><img src="docs/images/plugins/arr/icon.png" width="48" height="48" alt="sonarr and radarr"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#play-calendar"><img src="docs/images/plugins/play-calendar/icon.png" width="48" height="48" alt="play calendar"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#speedrun-clock"><img src="docs/images/plugins/speedrun-clock/icon.png" width="48" height="48" alt="speedrun clock"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#steam"><img src="docs/images/plugins/steam/icon.png" width="48" height="48" alt="steam"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#emuhub"><img src="docs/images/plugins/emuhub/icon.png" width="48" height="48" alt="emuhub"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#ports"><img src="docs/images/plugins/ports/icon.png" width="48" height="48" alt="native ports"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#vitals"><img src="docs/images/plugins/vitals/icon.png" width="48" height="48" alt="vitals"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#sky-clock"><img src="docs/images/plugins/sky-clock/icon.png" width="48" height="48" alt="sky clock"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#newsstand"><img src="docs/images/plugins/newsstand/icon.png" width="48" height="48" alt="newsstand"></a>
</p>

| Home Assistant and Pi-hole | Jellyfin and Plex |
|---|---|
| ![Home Assistant's sensors and lights beside Pi-hole's queries over 24 hours](screenshots/89-home-smart-home.jpg) | ![Jellyfin and Plex, each with two streams playing](screenshots/90-home-media.jpg) |
| **Proxmox, play time and new games** | **OpenWrt** |
| ![Proxmox with its guests, above this week's play time and recently added games](screenshots/93-home-proxmox.jpg) | ![An OpenWrt router: traffic now, load, memory and every connected device](screenshots/92-home-router.jpg) |
| **Sonarr and Radarr** | **Requests from Jellyseerr** |
| ![Sonarr and Radarr: what's downloading and when it's done, what's coming up, and free space](docs/images/plugins/arr/arr-page.jpg) | ![Requests waiting in Jellyseerr, with posters](docs/images/plugins/arr/arr-requests.jpg) |

<p align="center"><a href="https://mirmire-launcher.github.io/mirmire/catalog.html"><b>Browse the plugin catalog</b></a> · <a href="https://github.com/Mirmire-Launcher/mirmire-plugins">on GitHub</a> · <a href="docs/PLUGINS.md">Make your own</a></p>

### 🖥️ Mirmire Dashboard: the Home page on its own

Just want the widgets? **[Mirmire Dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard)** is Mirmire's Home page as a separate, light app, without the games: a dashboard and home screen for your homelab, a wall tablet or a TV box. It installs the same home server, device and clock plugins from the catalog, has its own clock, weather and service-link widgets, and can be chosen as the home app. It installs beside Mirmire. [Which plugins run there](docs/PLUGINS.md#plugins-in-mirmire-dashboard).

## Big Picture and second screens

### 📺 Big Picture, for the TV

A full-screen, controller-first home that switches on by itself when you dock. Pick its style in **Settings › Layout › Big Picture style**:

| Style | What it is |
|---|---|
| **Mirmire** and **Mirmire Zen** | Mirmire's own two styles, built in |
| **Game Wall** | One wall of covers |
| **Crossbar** | In the style of 2000s console menus, with its own sounds and music |
| **Ledger** | Plain rows of text, quick with thousands of games |
| **Timeline** | Your games in the order they came out |
| **Shelves** | A 3D room of shelves with your games in their boxes |
| **Channel 3** | An old television: a pixel menu on a tube with scanlines, a channel for each console, and RetroArch games can start with the CRT effect |
| **Frost** | Panes of clear glass over the game's artwork, and Mirmire's popups turn to glass too. The Frost theme matches it |
| **[Porcelain](https://github.com/Mirmire-Launcher/mirmire-plugins#porcelain)** | A console's home menu: pages of glossy square tiles, your consoles as 3D models, and every game loaded into its console before it starts. The [Porcelain theme](https://github.com/Mirmire-Launcher/mirmire-themes#porcelain) matches it |
| **Homestead** | A pixel-art farm with your consoles and games as garden plots, in your own season, light and weather, with its own music. The Homestead theme matches it |
| **Paper Tiger** | A side-scrolling fighter down a neon street: consoles are shops, games are posters on the wall, and one strike starts a game. The Paper Tiger theme matches it |
| **Seaglass** | A village by the sea in 3D: every console is a beach house on a boardwalk, and inside each your games stand on the shelves. Daylight, dusk and night follow your clock. The Seaglass theme matches it |
| **[Cover Row](samples/bigpicture-godot)** and **[Plain List](samples/bigpicture-app)** | Two sample Big Picture apps to build your own from: a row of covers in 3D, made in Godot, and a plain list in one Kotlin file. They show up here once you build and install them |
| **[Mirmire Cartouche](https://github.com/Mirmire-Launcher/mirmire-cartouche)** | A 3D home: consoles as 3D models, games as their real discs and cartridges |

| Mirmire | Crossbar |
|---|---|
| ![Big Picture in Mirmire's own style](screenshots/56-big-picture.jpg) | ![Crossbar: consoles along a bar, games down a column](screenshots/81-big-picture-crossbar.jpg) |
| **Game Wall** | **Shelves** |
| ![Game Wall: a wall of covers](screenshots/82-big-picture-game-wall.jpg) | ![Shelves: games in their boxes on a wooden shelf](screenshots/83-big-picture-shelves.jpg) |
| **Timeline** | **Ledger** |
| ![Timeline: games along a line by release year](screenshots/84-big-picture-timeline.jpg) | ![Ledger: plain rows with a cover beside them](screenshots/85-big-picture-ledger.jpg) |
| **Frost** | **Channel 3** |
| ![Frost: games in rounded tiles on panes of clear glass over the selected game's artwork](screenshots/85b-big-picture-frost.jpg) | ![Channel 3: a pixel menu of games on an old television, with the channel number beside it](screenshots/85c-big-picture-channel-3.jpg) |
| **Porcelain** | **Porcelain theme** |
| ![Porcelain: a page of console folders as glossy white tiles, the NES selected in a sky-blue cursor, over a dock of round buttons](screenshots/85l-big-picture-porcelain.jpg) | ![The Porcelain theme on Consoles: white rounded cards with sky-blue buttons](screenshots/85m-theme-porcelain.jpg) |
| **Homestead** | **Homestead theme** |
| ![Homestead: consoles as garden plots around a snowy cottage, with a farmer on the path](screenshots/85f-big-picture-homestead.jpg) | ![The Homestead theme on the Home page: the snowy farm behind wooden panels](screenshots/85g-theme-homestead.jpg) |
| **Paper Tiger** | **Paper Tiger theme** |
| ![Paper Tiger: console shops on a wet neon street, with a kung fu fighter outside the Nintendo 64 arcade](screenshots/85h-big-picture-paper-tiger.jpg) | ![The Paper Tiger theme's Home: a ticket machine with the last games played, and a ticket for the selected one](screenshots/85i-theme-paper-tiger.jpg) |
| **Seaglass** | **Seaglass theme** |
| ![Seaglass: a bear in a straw hat on a boardwalk of beach houses, each with a console's sign](screenshots/85j-big-picture-seaglass.jpg) | ![The Seaglass theme's Home: the game to continue on a card, and the boardwalk's houses below](screenshots/85k-theme-seaglass.jpg) |
| **Cover Row** (sample app) | **Plain List** (sample app) |
| ![Cover Row: a row of game covers standing in 3D, from the Godot sample](screenshots/85d-big-picture-cover-row.jpg) | ![Plain List: a list of games with the selected one's cover, from the Kotlin sample](screenshots/85e-big-picture-plain-list.jpg) |

**Make your own.** A Big Picture plugin is a web page that fills the screen and is driven by the controller. It reaches only what it asks for, and Start always opens Mirmire's own menu, with the way back. [Make one](docs/PLUGINS.md#make-a-big-picture) in Theme Studio and share it in [mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins). Building a 3D front end in Godot or another engine? A separate app can be a Big Picture as well, through the same bridge Mirmire Cartouche uses: see [Make a Big Picture app](docs/BRIDGE.md), the [Godot starter](samples/bigpicture-godot) (Cover Row) and the [one-file Kotlin sample](samples/bigpicture-app) (Plain List).

### 🧊 Big Picture in 3D, with Mirmire Cartouche

[Mirmire Cartouche](https://github.com/Mirmire-Launcher/mirmire-cartouche), built on [Cartouche](https://github.com/Hakimba/cartouche) by Hakimba, makes Big Picture a 3D home: your consoles as 3D models and your games as their real discs, cartridges and UMDs, with Mirmire's box art as their labels. It's a free, open-source add-on: install it from **Settings › Plugins › Store**, then pick **Settings › Layout › Big Picture style › Cartouche 3D**. Mirmire still plays every game, so your emulators, saves, achievements and play time stay the same.

| The 3D home | Your consoles in 3D |
|---|---|
| ![Mirmire Cartouche's 3D home, with Consoles selected](screenshots/56c-cartouche-home.jpg) | ![The Xbox 360 selected among your consoles](screenshots/56g-cartouche-consoles.jpg) |
| **Games on cartridges** | **Games on discs** |
| ![Nintendo 64 games on their cartridges, their box art as the labels](screenshots/56i-cartouche-cartridges.jpg) | ![Battlefield 2: Modern Combat on its Xbox 360 disc, its box art as the label](screenshots/56d-cartouche-shelf.jpg) |

### 🪟 Two screens

- **Dual-screen handhelds:** on the AYN Thor, AYANEO Pocket DS or a Retroid Dual Screen add-on, the second screen shows the selected game's art, description, achievements, manual and map, or your widgets.
- **While you play,** the second screen shows **Now playing**: your session, the achievements you've earned and have left, the manual, the map, your own guides and notes for the game, and, for RetroArch games, buttons to save, load, pause, fast-forward, take a screenshot and quit. Or keep it the same as the menu, or leave it free for the emulator. A few games get a live page read from the game itself, first Harvest Moon (USA) on the Super Nintendo.
- **A TV as the main screen:** plug your phone or handheld into a TV or monitor, and the menu and your games go to the TV while the handheld shows the selected game's details or your widgets. Mirmire asks the first time you connect a screen, and remembers.
- **A spare phone, tablet or TV box as the second screen,** over Wi-Fi: with Mirmire on it, choose **Be a second screen**, allow it once on the handheld with the code it shows, and it follows what you select there, in the handheld's theme.
- **Desktop modes:** on phones that open a desktop on the monitor (Motorola's Experience Hub, Samsung DeX), Mirmire and its games take the whole screen instead of a small window.
- **Swap screens** in the quick menu moves the menu between the handheld and a TV.

| Dual screen | A TV as the main screen |
|---|---|
| ![Dual screen](screenshots/57-dual-screen.jpg) | ![The game's page on a monitor, its details on the phone](screenshots/77-tv-main-screen.jpg) |
| **Connecting a screen** | **Widgets on the second screen** |
| ![Mirmire asking what a connected screen is: TV, TV as main, or Second screen](screenshots/78-screen-question.jpg) | ![Widgets on the second screen](screenshots/59-second-screen-widgets.jpg) |
| **Now playing, beside the game** | **Controls for the game** |
| ![Now playing on the second screen: the game, this session's time and the total, what it's about, and buttons for its controls and notes](screenshots/60-now-playing.jpg) | ![Controls for the game being played: save state, load state, pause, fast-forward, screenshot and quit](screenshots/60b-game-controls.jpg) |

## 🖥️ Mirmire Dock: your library on your computer

**[Mirmire Dock](https://mirmire-launcher.github.io/mirmire-dock/)** is Mirmire's companion for macOS, Windows and Linux, free and in beta. Point it at the same game folders, on your computer or a server, and pair a handheld over Wi-Fi with a six-digit code. Then, from your desk:

- **Choose what goes on each handheld:** switch on the consoles and collections it should have and press Sync. Dock asks before anything is removed.
- **Saves and BIOS files:** back up a device's saves, sync saves and BIOS files with your storage, and choose which save to keep when two differ.
- **Settings and backups:** change Mirmire's settings, its emulators' and RetroArch's, and back up a device's setup to put it on another.
- **Updates:** update Mirmire, and the emulators on a device from EmuHub. The device asks before anything is installed.
- **A new device:** scan a code to get Mirmire on it, or install it over a USB cable.
- **Native ports:** build a port that needs a computer, such as A Link Between Screens, from your own copy and send it with the game to the handheld (Mirmire 1.6.17 or later).
- **Live from the handheld:** its processor, memory, storage, temperature and battery, with ways to free up space.

It needs Mirmire 1.6.15 or later on the handheld. On the handheld, a paired computer is listed in **Settings › Sync & backup › Continue on another device**, where it can be forgotten. [More in the guide](docs/GUIDE.md#mirmire-dock).

![Mirmire Dock's library: the best-rated games with their art, each tagged with the handhelds it is on](screenshots/120-dock-library.jpg)

| A handheld at a glance | Live from the handheld |
|---|---|
| ![A Retroid Pocket 5's page in Dock: its photo, battery, hardware and what fills its storage](screenshots/121-dock-device.jpg) | ![The handheld's processor, graphics, memory, storage, temperature and battery](screenshots/122-dock-tools.jpg) |
| **Its settings, from your desk** | **Backups of each handheld's setup** |
| ![Mirmire's settings on the handheld, changed from Dock](screenshots/123-dock-settings.jpg) | ![Backups of Mirmire's settings, grouped by handheld](screenshots/124-dock-backups.jpg) |

## Profiles and parental controls

- **👥 Profiles:** each player has their own saves, favorites and play time, with a PIN and an avatar if you like.
- **👨‍👩‍👧 Parental controls:** child profiles see only games up to the age you choose, using ESRB, PEGI and CERO ratings from ScreenScraper, RomM and LaunchBox. Set daily play time, allow or block single games, and keep it all behind a parent PIN. A running game is never cut off.

| Parental controls | Daily play time |
|---|---|
| ![Parental controls](screenshots/67-parental.jpg) | ![Daily play time for a child](screenshots/68-parental-time.jpg) |

## And more

- **📊 Settings › Tools:** a live performance monitor for the processor, graphics, memory, storage and temperatures, with closing background apps, clearing caches and a fan profile.
- **🏠 Home Assistant:** dim the lights when a game starts on the TV, or run any scene or script when you play, stop or step away.
- **🕹️ Controller mapper:** see the connected controller drawn on screen and change any of its buttons.
- **🎮 Play together:** invite a paired device on the same Wi-Fi to a netplay game.
- **📖 Manuals and maps** from ScreenScraper, your gamelists, ES-DE or LaunchBox.
- **🧹 Close the emulator when you come back** (Settings › Emulators), so the next game starts fresh.
- **🔊 Volume in Settings › Device**, for handhelds where the buttons are hard to reach.
- **⬆️ Updates inside the app:** Mirmire checks for new versions once a day and installs them from **Settings › System › App updates**.

## Make it yours with Theme Studio

[Theme Studio](https://mirmire-launcher.github.io/mirmire/theme-maker/) builds a theme, an icon pack, a widget plugin or a Big Picture of your own in your browser, with a live preview of the app. Nothing you add is uploaded.

- **Colors from one color:** pick one and it builds a full palette, with readability checks.
- **Remix or start fresh:** begin from any of Mirmire's 15 built-in themes, or open any theme or icon pack ZIP.
- **Dual-screen preview:** see your theme on both screens of a dual-screen handheld.
- **Bring your own files:** wallpaper, console icons, backdrops, sounds and music. Files that use another frontend's names, like ES-DE or muOS, are matched automatically.

Download the ZIP and add it in **Settings › Themes** (a plugin in **Settings › Plugins**). See [Make your own themes and icon packs](docs/CREATING.md) and [Make plugins](docs/PLUGINS.md). To offer yours to every player, add a theme or an icon pack to [mirmire-themes](https://github.com/Mirmire-Launcher/mirmire-themes), or a plugin to [mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins), with a pull request. Both catalogs are listed inside Mirmire, with one press to install.

![Theme Studio with a live preview of a Mirmire theme remix](docs/images/site/theme-studio.jpg)

## Consoles

| | |
|---|---|
| **Nintendo** | NES · Super Nintendo · Nintendo 64 · Game Boy · Game Boy Color · Game Boy Advance · Nintendo DS · Nintendo 3DS · GameCube · Wii · Wii U · Switch |
| **Sony** | PlayStation · PlayStation 2 · PlayStation 3 · PSP · PS Vita |
| **Sega** | Master System · Mega Drive / Genesis · Game Gear · 32X · Sega CD / Mega-CD · Saturn · Dreamcast |
| **Microsoft** | MS-DOS · Xbox · Xbox 360 |
| **Atari** | 2600 · 7800 · Lynx |
| **NEC, SNK, Bandai** | PC Engine / TurboGrafx-16 and its CD · Neo Geo Pocket and Color · WonderSwan and Color |
| **PC** | Steam (through DroidDeck) · game streaming (Moonlight, Artemis, Steam Link) |
| **Android** | Your apps and games · native ports |

Put each console's games in a folder of its own (`snes`, `psx`, `gba`…) and Mirmire finds them. [Folder names and file types](docs/GUIDE.md#adding-your-games)

## Download

Get the latest APK from [Releases](https://github.com/Mirmire-Launcher/mirmire/releases/latest). Android may ask you to allow installs from your browser or file manager the first time. After that, Mirmire updates itself from **Settings › System › App updates**.

**Requirements:** Android 8.0 or later, and RetroArch or a standalone emulator for the consoles you want to play.

**New here?** A guided setup connects your library, picks a theme and sets up RetroArch. The **[User guide](docs/GUIDE.md)** covers everything after that.

| Welcome | Connect your library |
|---|---|
| ![Setup: welcome](screenshots/31-setup-welcome.jpg) | ![Setup: connect your library](screenshots/33-setup-library.jpg) |

## More screenshots

<details>
<summary><b>Browse and play</b></summary>

| Consoles | Inside a console |
|---|---|
| ![Consoles](screenshots/01-consoles.jpg) | ![Console games](screenshots/05-console-games.jpg) |
| **List** | **Search** |
| ![List view](screenshots/02-games-list.jpg) | ![Search](screenshots/08-search.jpg) |
| **Recent** | **Favorites** |
| ![Recent games](screenshots/86-recent.jpg) | ![Favorites](screenshots/87-favorites.jpg) |
| **A game's details and description** | **Spotlight: recent games and your list** |
| ![Genre, developer, publisher, last played, play time and the description](screenshots/07-game-details-about.jpg) | ![Spotlight's recent games with their play time, above Want to play](screenshots/41-spotlight-your-list.jpg) |
| **Achievements on a game's page** | **Play together** |
| ![Achievements](screenshots/07-game-details-achievements.jpg) | ![Play together](screenshots/41-spotlight-play-together.jpg) |
| **Android apps** | **Files that didn't pass the check** |
| ![Apps](screenshots/09-apps.jpg) | ![Didn't pass check](screenshots/42-library-filter.jpg) |

</details>

<details>
<summary><b>Home page, Big Picture and dual screen</b></summary>

| Add a widget | Pixel Pal |
|---|---|
| ![Widget plugins](screenshots/54-widget-plugins.jpg) | ![Pixel Pal](screenshots/55-pixel-pet.jpg) |
| **Edit the Home page** | **A NAS filling a page** |
| ![Edit the Home page](screenshots/64-home-edit.jpg) | ![A Synology NAS: processor, memory, storage, drives, volumes and the network](screenshots/94-home-nas.jpg) |
| **A box opened in Shelves** | **Big Picture's consoles** |
| ![A game's box opened in Shelves: its details on one side, its card on the other](screenshots/83b-shelves-box.jpg) | ![Big Picture consoles](screenshots/56b-big-picture-consoles.jpg) |
| **Big Picture style** | **Mirmire Cartouche starting up** |
| ![Big Picture style: Mirmire or Cartouche 3D](screenshots/56e-big-picture-style.jpg) | ![Mirmire Cartouche's loading screen](screenshots/56f-cartouche-loading.jpg) |
| **A console on the second screen** | **A known monitor connected again** |
| ![Console on the second screen](screenshots/58-second-screen-console.jpg) | ![Odyssey G85SB connected: TV or monitor, Select to change](screenshots/79-screen-connected.jpg) |

</details>

<details>
<summary><b>Settings</b></summary>

| Library | Sync & backup |
|---|---|
| ![Library](screenshots/10-settings-library.jpg) | ![Sync and backup](screenshots/61-settings-sync.jpg) |
| **Artwork** | **Storage** |
| ![Artwork](screenshots/17-settings-artwork.jpg) | ![Storage](screenshots/21-settings-storage.jpg) |
| **Emulators** | **RetroArch** |
| ![Emulators](screenshots/11-settings-emulators.jpg) | ![RetroArch](screenshots/12-settings-retroarch.jpg) |
| **Trophies** | **AI** |
| ![Trophies](screenshots/16-settings-trophies.jpg) | ![AI](screenshots/63-settings-ai.jpg) |
| **Look** | **Style and console icons** |
| ![Look](screenshots/18-settings-look.jpg) | ![Style](screenshots/18b-look-icons.jpg) |
| **Layout** | **Controls** |
| ![Layout](screenshots/19-settings-layout.jpg) | ![Controls](screenshots/20-settings-controls.jpg) |
| **Plugins** | **Home Assistant** |
| ![Plugins](screenshots/75-settings-plugins.jpg) | ![Home Assistant](screenshots/69-home-assistant.jpg) |
| **Device** | **System** |
| ![Device](screenshots/62-settings-device.jpg) | ![System](screenshots/22-settings-system.jpg) |
| **Themes** | **Tools** |
| ![Themes](screenshots/95-settings-themes.jpg) | ![Tools: the performance monitor](screenshots/96-settings-tools.jpg) |
| **App updates** | **Reset settings** |
| ![Updates](screenshots/23-system-updates.jpg) | ![Reset](screenshots/24-reset-dialog.jpg) |

</details>

<details>
<summary><b>RetroArch</b></summary>

| RetroArch setup | Per game |
|---|---|
| ![RetroArch setup](screenshots/12-settings-retroarch.jpg) | ![Per game](screenshots/15-retroarch-per-game.jpg) |

</details>

<details>
<summary><b>Library, sync and profiles</b></summary>

| Preferred regions | Backups |
|---|---|
| ![Preferred regions](screenshots/46-preferred-regions.jpg) | ![Backups](screenshots/52-backups.jpg) |
| **Syncthing** | **Bring over from other frontends** |
| ![Syncthing](screenshots/71-syncthing.jpg) | ![Bring over from Pegasus or LaunchBox](screenshots/73-frontend-import.jpg) |
| **Profiles** | **Content filter** |
| ![Profiles](screenshots/51-profiles.jpg) | ![Content filter](screenshots/50-profile-filter.jpg) |
| **Console light colors** | **Streaming** |
| ![Console colors](screenshots/37-console-colors.jpg) | ![Game streaming](screenshots/70-streaming.jpg) |

</details>

<details>
<summary><b>Guided setup</b></summary>

| Welcome | Pick a theme |
|---|---|
| ![Welcome](screenshots/31-setup-welcome.jpg) | ![Theme](screenshots/32-setup-theme.jpg) |
| **Connect your library** | **You're all set** |
| ![Library](screenshots/33-setup-library.jpg) | ![Done](screenshots/35-setup-done.jpg) |
| **Who's playing?** | |
| ![Who's playing: your name, color and avatar](screenshots/74-setup-players.jpg) | |

</details>

<details>
<summary><b>Portrait</b></summary>

| Home | Consoles | Games | Details | Settings |
|---|---|---|---|---|
| ![Portrait home](screenshots/26-portrait-home.jpg) | ![Portrait consoles](screenshots/27-portrait-consoles.jpg) | ![Portrait games](screenshots/28-portrait-games.jpg) | ![Portrait details](screenshots/29-portrait-details.jpg) | ![Portrait settings](screenshots/30-portrait-settings.jpg) |

</details>

## Documentation

| | |
|---|---|
| 📖 [User guide](docs/GUIDE.md) | Everything in the app, from setup to Settings |
| ☁️ [Cloud storage with rclone](docs/RCLONE.md) | Google Drive, Dropbox and OneDrive as a library |
| 🎨 [Make your own themes and icon packs](docs/CREATING.md) | With Theme Studio or by hand |
| 🧾 [Theme format](docs/THEMES.md) | Every field a theme can set |
| 🧩 [Make plugins](docs/PLUGINS.md) | Widgets and Big Pictures, and the `window.mirmire` API |
| 🧊 [Make a Big Picture app](docs/BRIDGE.md) | A separate app, in Godot or any engine, as Big Picture |

## The Mirmire family

| | |
|---|---|
| **[mirmire](https://github.com/Mirmire-Launcher/mirmire)** | The launcher: releases, the user guide and the website. You are here. |
| **[mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins)** | The plugin catalog: 26 widgets and Big Picture styles, open to pull requests |
| **[mirmire-themes](https://github.com/Mirmire-Launcher/mirmire-themes)** | The catalog of themes and console icon packs |
| **[mirmire-specials](https://github.com/Mirmire-Launcher/mirmire-specials)** | Downloads of Mirmire's own special themes and plugins, such as Homestead, Paper Tiger and Seaglass, whose sources aren't public |
| **[mirmire-dock](https://github.com/Mirmire-Launcher/mirmire-dock)** | Mirmire Dock, the companion for macOS, Windows and Linux: your library and your handhelds from your computer |
| **[mirmire-dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard)** | The Home page and its plugins as a light dashboard app, without the games |
| **[mirmire-cartouche](https://github.com/Mirmire-Launcher/mirmire-cartouche)** | The 3D Big Picture, an open-source fork of Cartouche |

---

This repository only hosts releases.

<sub><b>Legal.</b> Mirmire is a launcher only. It doesn't include or provide any games, ROMs or BIOS files: use it with games you own and have the right to play. Games appear in the screenshots for illustration only. DOOM is a registered trademark of id Software LLC, a ZeniMax Media company. Nintendo, Super Nintendo, Game Boy, Nintendo 64, SEGA, Mega Drive, Genesis, PlayStation, Xbox, Steam, RetroArch, and all other game titles, console names and trademarks belong to their respective owners. Game artwork comes from ScreenScraper and the Libretro thumbnail project and belongs to its respective owners. Mirmire is an independent project and isn't affiliated with or endorsed by any of these companies. Profile avatars are made with [DiceBear](https://www.dicebear.com) (MIT): Adventurer and Lorelei by Lisa Wischofsky, Avataaars and Open Peeps by Pablo Stanley, Personas by Draftbit, Miniavs by Webpixels, Toon Head by Johan Melin and Big Ears by The Visual Team (CC BY 4.0, CC0 or the artist's free-use terms), and Critters, Clay, Voxel Art and Voxel Bot by DiceBear (CC0). Moonlight, Steam Link, Syncthing, Home Assistant, Tailscale, Pegasus and LaunchBox names and icons belong to their owners.</sub>
