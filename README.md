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
</p>

<p align="center"><img src="screenshots/02-games-list.jpg" alt="Mirmire's games list" width="900"></p>

<p align="center">
  <img src="screenshots/53-home-page.jpg" alt="Home page" width="296">
  <img src="screenshots/03-games-grid.jpg" alt="Cover grid" width="296">
  <img src="screenshots/06-game-details.jpg" alt="Game details" width="296">
</p>

Most launchers expect your games on the device and leave the emulators, saves and BIOS files to you. Mirmire is built around a library that lives on your storage, and takes care of the rest.

**Jump to:** [Your library](#your-library) · [Playing](#playing) · [Home page and plugins](#home-page-and-plugins) · [Big Picture](#big-picture) · [Profiles and parental controls](#profiles-and-parental-controls) · [And more](#and-more) · [Theme Studio](#make-it-yours-with-theme-studio) · [Download](#download) · [Screenshots](#screenshots) · [Documentation](#documentation)

## Your library

### 📡 Your NAS is the library

Browse thousands of games over SMB, SFTP, WebDAV or FTP with full artwork, straight from your [RomM](docs/GUIDE.md#romm) server with its covers and saves, or from Google Drive, Dropbox and OneDrive through [rclone](docs/RCLONE.md). Away from home, the same library keeps working through [Tailscale](docs/GUIDE.md#adding-your-games). Nothing is copied ahead of time: a game downloads when you press Play, and big games you haven't played in a while are cleared to free space. Artwork that ES-DE, RetroArch or LaunchBox already downloaded shows up straight away, and favorites, play time and collections come over from [Pegasus and LaunchBox](docs/GUIDE.md#bring-over-from-pegasus-or-launchbox).

### 🧹 A clean, complete library

One version of each game, picked by your preferred regions. Betas and demos are hidden, files are checked against No-Intro so bad dumps stand out, and the BIOS checker tests every file each emulator needs by checksum, says exactly which folder it belongs in, and copies the right files from your storage. A game whose console is missing one tells you before you press Play.

| Library cleanup | BIOS files |
|---|---|
| ![Library cleanup](screenshots/45-library-cleanup.jpg) | ![BIOS files](screenshots/48-bios.jpg) |

### 🗂️ Browse your way

A **Featured** view for your consoles, and games as a list with a preview pane, a cover grid or a showcase. Mark games **Want to play**, **Playing** or **Completed**, and **Spotlight** leads with a daily pick over shelves that say why their games are there. Games rebuilt as Android apps get their own **Ports** console. A quick menu is always on **L3**.

### 🖥️ Your PC games, streamed

Games you stream with Moonlight, Artemis or Steam Link sit in their own **Streaming** console, next to everything else. Press Play and the game opens straight in the stream. A streamed game that's also in your Steam library shows once, with a **Stream** button.

## Playing

### ⚙️ RetroArch and standalone emulators, set up for you

Mirmire downloads cores, sets hotkeys, auto-resume and a sharp picture, and suggests settings for your device, including FSR, ScaleFX or AI upscaling when your screen is much sharper than the game. Change any setting for all games, one console or one game without opening RetroArch's menus, and frame the picture with bezels from The Bezel Project.

Original Xbox plays in hakuX, Xbox 360 in Xendroid Plus, PS2 in ARMSX2, PS3 in ARMSX3 or aPS3e, and Steam games from your DroidDeck library in DroidDeck. Each console's emulator list also shows more emulators from [EmuHub](https://getemuhub.app/)'s catalog, with **Get** opening the emulator's page there, and **Settings › Emulators** tells you when an installed emulator has a newer version. Using a fork or an emulator Mirmire doesn't list? Pick **Use another installed app** in any console's emulator list, and Mirmire works out how to start games in it. Emulators that aren't on Google Play install straight from Mirmire, and on Snapdragon devices it finds the latest custom Adreno drivers for the emulators that can load them.

| Settings for every game | Just this console |
|---|---|
| ![RetroArch settings](screenshots/13-retroarch-device.jpg) | ![Per console](screenshots/14-retroarch-per-console.jpg) |

### 🚀 Native ports of your games

Some console games have been rebuilt as Android apps of their own (recompilations, decompilations and source ports) that run without an emulator, often at higher frame rates and in widescreen. When one of your games has one, its page says so. **Get native port** installs it from its developer's release when it suits your device, and Mirmire puts your copy of the game where the port looks for it, saying whether it's the release the port needs. After the first play, **Play** uses the port, with the same boot sequence, performance mode and play time as an emulator. A port that takes texture packs gets **More › Texture packs**, which downloads packs players have shared and puts them where the port reads them. [How native ports work](docs/GUIDE.md#native-ports).

<p align="center"><img src="screenshots/76-native-ports.jpg" alt="Mario Kart 64's page offering its native port" width="900"></p>

### 🔄 Pick up where you left off, on any device

Saves, save states and favorites sync with your storage. Pick up your handheld and the home screen offers to continue the game you were playing on your phone, from the same moment. Press power mid-game and your saves upload before the device sleeps. Devices without shared storage pair over Wi-Fi with a 6-digit code, or sync saves through [Syncthing](docs/GUIDE.md#syncthing). Played the same game on two devices before they synced? Mirmire asks which save to keep, or keeps both, and never overwrites progress.

| Sync & backup | Continue on another device |
|---|---|
| ![Sync and backup](screenshots/61-settings-sync.jpg) | ![Continue on another device](screenshots/47-continue.jpg) |

### 💡 Stick lights that react

On Retroid and AYN handhelds, the stick lights follow the theme, the battery level, the console, the game's cover art or its performance mode. A one-time setup right on the device turns this on, with no computer or Shizuku needed.

| Light options | A game's color |
|---|---|
| ![Stick lights](screenshots/36-device-lights.jpg) | ![Game light](screenshots/39-game-light.jpg) |

## Home page and plugins

### 🧱 A Home page you build

Clock, weather, calendar, your last game, achievements, play time, music from your storage, widgets from your other apps, and **plugins** shared as a ZIP, like Pixel Pal: a pal that lives on your home page, with hundreds of characters from OpenPets. Drag and resize widgets by touch, or arrange them with a controller. Widgets sit on pages that fit the screen, side by side or stacked, and can turn by themselves; **Tall** and **Full** widgets fill a page from top to bottom.

Turn on AI in **Settings › AI** and Pixel Pal shares tips about the game you just played, chats when you're stuck and can float over the game. Use a free cloud AI (Gemini, Groq or OpenRouter) with your own key, your own server, or a model that runs offline on the device. Only game titles, consoles and what you type are sent.

| Edit the Home page | Pixel Pal |
|---|---|
| ![Edit the Home page](screenshots/64-home-edit.jpg) | ![Pixel Pal](screenshots/55-pixel-pet.jpg) |
| **Welcome back** | **Chat while you play** |
| ![Pixel Pal welcomes you back after a game](screenshots/66-home-welcome.jpg) | ![Chat with Pixel Pal over a running game](screenshots/65-pal-chat.jpg) |

### 🧩 Plugins

A whole catalog of them, one press to install in **Settings › Plugins**: Big Picture styles, and widgets for your home servers (RomM, Pi-hole and AdGuard Home, Home Assistant, Jellyfin, Plex, Synology and TrueNAS, Tailscale and Headscale, OpenWrt, Uptime Kuma, Proxmox), how you play (Steam, your play calendar, speedrun records), the newest emulators from EmuHub, native ports of your games, and the device itself. Each one only reaches what it asks for, and you see that before it installs. **Update all** keeps them current.

<p align="center">
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#game-wall"><img src="docs/images/plugins/game-wall/icon.png" width="48" height="48" alt="game wall"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#crossbar"><img src="docs/images/plugins/crossbar/icon.png" width="48" height="48" alt="crossbar"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#ledger"><img src="docs/images/plugins/ledger/icon.png" width="48" height="48" alt="ledger"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#timeline"><img src="docs/images/plugins/timeline/icon.png" width="48" height="48" alt="timeline"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#shelves"><img src="docs/images/plugins/shelves/icon.png" width="48" height="48" alt="shelves"></a>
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
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#play-calendar"><img src="docs/images/plugins/play-calendar/icon.png" width="48" height="48" alt="play calendar"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#speedrun-clock"><img src="docs/images/plugins/speedrun-clock/icon.png" width="48" height="48" alt="speedrun clock"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#steam"><img src="docs/images/plugins/steam/icon.png" width="48" height="48" alt="steam"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#emuhub"><img src="docs/images/plugins/emuhub/icon.png" width="48" height="48" alt="emuhub"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#ports"><img src="docs/images/plugins/ports/icon.png" width="48" height="48" alt="native ports"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#vitals"><img src="docs/images/plugins/vitals/icon.png" width="48" height="48" alt="vitals"></a>
  <a href="https://mirmire-launcher.github.io/mirmire/catalog.html#sky-clock"><img src="docs/images/plugins/sky-clock/icon.png" width="48" height="48" alt="sky clock"></a>
</p>

<p align="center"><a href="https://mirmire-launcher.github.io/mirmire/catalog.html"><b>Browse the plugin catalog</b></a> · <a href="https://github.com/Mirmire-Launcher/mirmire-plugins">on GitHub</a> · <a href="docs/PLUGINS.md">Make your own</a></p>

### 🖥️ Mirmire Dashboard: the Home page on its own

Just want the widgets? **[Mirmire Dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard)** is Mirmire's Home page as a separate, light app, without the games: a dashboard and home screen for your homelab, a wall tablet or a TV box. It installs the same home server, device and clock plugins from the catalog, has its own clock, weather and service-link widgets, and can be chosen as the home app. It installs beside Mirmire. [Which plugins run there](docs/PLUGINS.md#plugins-in-mirmire-dashboard).

## Big Picture

### 📺 Big Picture and 🪟 dual screen

Big Picture is a full-screen, controller-first home for TVs that switches on by itself when you dock. It comes in two styles of its own, Mirmire and Mirmire Zen, and plugins add more. On the AYN Thor, AYANEO Pocket DS or a Retroid Dual Screen add-on, the second screen shows the selected game's art, description, achievements, manual and map, or your widgets.

No second screen? Plug your phone or handheld into a TV or monitor and make the **TV the main screen**: the menu and your games go to the TV, and the handheld shows the selected game's details or your widgets. Mirmire asks the first time you connect a screen, and after that says how it's using it for a few seconds, with **Change** (or Select) to pick again. On phones that open a desktop on the monitor (Motorola's Experience Hub, Samsung DeX), Mirmire and its games take the whole screen instead of a small window.

Or use a spare phone, tablet or Android TV box as the second screen, over Wi-Fi: with Mirmire on it, choose **Be a second screen**, allow it once on the handheld with the code it shows, and it follows what you select there, in the handheld's theme. **Swap screens** in the quick menu or Big Picture's quick settings moves the menu between the handheld and a TV.

| Big Picture | Dual screen |
|---|---|
| ![Big Picture](screenshots/56-big-picture.jpg) | ![Dual screen](screenshots/57-dual-screen.jpg) |
| **A TV as the main screen** | **Connecting a screen** |
| ![The game's page on a monitor, its details on the phone](screenshots/77-tv-main-screen.jpg) | ![Mirmire asking what a connected screen is: TV, TV as main, or Second screen](screenshots/78-screen-question.jpg) |

### 🎨 A Big Picture of your own

Big Picture comes in styles, and anyone can add one. A **Big Picture plugin** is a web page that fills the screen and is driven by the controller: install one from **Settings › Plugins** (the first are Game Wall, a wall of covers; Crossbar, in the style of 2000s console menus; Ledger, plain rows of text; Timeline, your games in the order they came out; and Shelves, a 3D room of shelves with your games in their boxes), then pick it in **Settings › Layout › Big Picture style**. It reaches only what it asks for, and Start always opens Mirmire's own menu, with the way back. [Make one](docs/PLUGINS.md#make-a-big-picture) in Theme Studio and share it in [mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins). Building a 3D front end in Godot or another engine? A separate app can be a Big Picture as well, through the same bridge Mirmire Cartouche uses: see [Make a Big Picture app](docs/BRIDGE.md), which lists what a [Godot project](docs/BRIDGE.md#from-godot) gets, and start from the [Godot starter](samples/bigpicture-godot).

### 🧊 Big Picture in 3D, with Mirmire Cartouche

Prefer your consoles in 3D? [Mirmire Cartouche](https://github.com/Mirmire-Launcher/mirmire-cartouche), built on [Cartouche](https://github.com/Hakimba/cartouche) by Hakimba, makes Big Picture a 3D home: your consoles as 3D models and your games as their real discs, cartridges and UMDs, with Mirmire's box art as their labels. It's a free, open-source add-on: install it from **Settings › Plugins**, then pick **Settings › Layout › Big Picture style › Cartouche 3D**, or install it and turn on **Use as Big Picture** in setup's 3D Big Picture step. Mirmire still plays every game, so your emulators, saves, achievements and play time stay the same.

| The 3D home | Your consoles in 3D |
|---|---|
| ![Mirmire Cartouche's 3D home, with Consoles selected](screenshots/56c-cartouche-home.jpg) | ![The Xbox 360 selected among your consoles](screenshots/56g-cartouche-consoles.jpg) |
| **Games on cartridges** | **Games on discs** |
| ![Nintendo 64 games on their cartridges, their box art as the labels](screenshots/56i-cartouche-cartridges.jpg) | ![Battlefield 2: Modern Combat on its Xbox 360 disc, its box art as the label](screenshots/56d-cartouche-shelf.jpg) |

## Profiles and parental controls

### 👨‍👩‍👧 Parental controls

Child profiles see only games up to the age you choose, using ESRB, PEGI and CERO ratings from ScreenScraper, RomM and LaunchBox. Set daily play time, allow or block single games, and keep it all behind a parent PIN. A running game is never cut off.

| Parental controls | Daily play time |
|---|---|
| ![Parental controls](screenshots/67-parental.jpg) | ![Daily play time for a child](screenshots/68-parental-time.jpg) |

**👥 Profiles:** each player has their own saves, favorites and play time, with a PIN and a pixel-art avatar if you like.

## And more

- **📊 Settings › Tools:** a live performance monitor for the processor, graphics, memory, storage and temperatures, with closing background apps, clearing caches and a fan profile.
- **🏠 Home Assistant:** dim the lights when a game starts on the TV, or run any scene or script when you play, stop or step away.
- **🧵 Texture packs:** a game's page lists the replacement texture packs made for it and installs one into the emulator that loads it.
- **🕹️ Controller mapper:** see the connected controller drawn on screen and change any of its buttons.
- **💾 Backups and settings sync:** back up your settings, keep them in sync between your devices, and restore a backup in setup.
- **🖼️ Themes and icon packs from a catalog:** install them in one press in **Settings › Themes**, or add a ZIP.
- **✈️ Pack for a trip:** choose games to take offline. Everything syncs back when you're home.
- **🎮 Play together:** invite a paired device on the same Wi-Fi to a netplay game.
- **🌡️ Learns how hot each game runs:** each console gets a battery, standard or performance mode, and games that ran hot step down to a cooler one.
- **🏆 RetroAchievements:** progress on every game card, the weekly challenge and games close to mastery in Spotlight.
- **🎨 Built for controllers:** every screen works with a gamepad, keyboard or touch, with Xbox, PlayStation or Nintendo button labels.
- **📖 Manuals and maps** from ScreenScraper, your gamelists, ES-DE or LaunchBox.
- **⬆️ Upload local games:** games in your local folder that are missing on the NAS go up with one tap in **Settings › Library**.
- **🧹 Close the emulator when you come back** (Settings › Emulators), so the next game starts fresh.
- **🎮 Standalone defaults that fit:** left on Automatic, Mirmire picks DuckStation for PS1, Mupen64Plus FZ for N64, WatermelonDS for DS and ARMSX2 for PS2 when they're installed.
- **🔊 Volume in Settings › Device**, for handhelds where the buttons are hard to reach.

## Make it yours with Theme Studio

[Theme Studio](https://mirmire-launcher.github.io/mirmire/theme-maker/) builds a theme, an icon pack, a widget plugin or a Big Picture of your own in your browser, with a live preview of the app. Nothing you add is uploaded.

- **Colors from one color:** pick one and it builds a full palette, with readability checks.
- **Remix or start fresh:** begin from any of Mirmire's 15 built-in themes, or open any theme or icon pack ZIP.
- **Dual-screen preview:** see your theme on both screens of a dual-screen handheld.
- **Bring your own files:** wallpaper, console icons, backdrops, sounds and music. Files that use another frontend's names, like ES-DE or muOS, are matched automatically.

Download the ZIP and add it in **Settings › Themes** (a plugin in **Settings › Plugins**). See [Make your own themes and icon packs](docs/CREATING.md) and [Make plugins](docs/PLUGINS.md). To offer yours to every player, add a theme or an icon pack to [mirmire-themes](https://github.com/Mirmire-Launcher/mirmire-themes), or a plugin to [mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins), with a pull request. Both catalogs are listed inside Mirmire, with one press to install.

![Theme Studio with a live preview of a Mirmire theme remix](docs/images/site/theme-studio.jpg)

## Download

Get the latest APK from [Releases](https://github.com/Mirmire-Launcher/mirmire/releases/latest). Android may ask you to allow installs from your browser or file manager the first time. After that, Mirmire checks for new versions once a day and installs them from **Settings › System › App updates**.

**Requirements:** Android 8.0 or later, and RetroArch or a standalone emulator for the consoles you want to play. New here? Read the **[User guide](docs/GUIDE.md)**.

## Screenshots

<details>
<summary><b>Browse and play</b></summary>

| Consoles | Inside a console |
|---|---|
| ![Consoles](screenshots/01-consoles.jpg) | ![Console games](screenshots/05-console-games.jpg) |
| **List** | **Cover grid** |
| ![List view](screenshots/02-games-list.jpg) | ![Grid view](screenshots/03-games-grid.jpg) |
| **Showcase** | **Search** |
| ![Showcase view](screenshots/04-games-showcase.jpg) | ![Search](screenshots/08-search.jpg) |
| **Game details** | **Description and achievements** |
| ![Game details](screenshots/06-game-details.jpg) | ![Achievements](screenshots/07-game-details-achievements.jpg) |
| **Spotlight** | **Play together** |
| ![Spotlight](screenshots/40-spotlight.jpg) | ![Play together](screenshots/41-spotlight-play-together.jpg) |
| **Android apps** | **Files that didn't pass the check** |
| ![Apps](screenshots/09-apps.jpg) | ![Didn't pass check](screenshots/42-library-filter.jpg) |

</details>

<details>
<summary><b>Home page, Big Picture and dual screen</b></summary>

| Home page | Add a widget |
|---|---|
| ![Home page](screenshots/53-home-page.jpg) | ![Widget plugins](screenshots/54-widget-plugins.jpg) |
| **Pixel Pal welcomes you back** | **Chat over a game** |
| ![Welcome back](screenshots/66-home-welcome.jpg) | ![Pal chat](screenshots/65-pal-chat.jpg) |
| **Big Picture** | **Big Picture consoles** |
| ![Big Picture](screenshots/56-big-picture.jpg) | ![Big Picture consoles](screenshots/56b-big-picture-consoles.jpg) |
| **Mirmire Cartouche starting up** | **Big Picture style** |
| ![Mirmire Cartouche's loading screen](screenshots/56f-cartouche-loading.jpg) | ![Big Picture style: Mirmire or Cartouche 3D](screenshots/56e-big-picture-style.jpg) |
| **Mirmire Cartouche in Settings › Plugins** | **Games on their discs** |
| ![Settings › Plugins with Mirmire Cartouche installed](screenshots/56h-cartouche-plugins.jpg) | ![Battlefield 2: Modern Combat on its Xbox 360 disc](screenshots/56d-cartouche-shelf.jpg) |
| **A console on the second screen** | **Widgets on the second screen** |
| ![Console on the second screen](screenshots/58-second-screen-console.jpg) | ![Widgets on the second screen](screenshots/59-second-screen-widgets.jpg) |
| **A TV as the main screen, the phone as the second** | **A known monitor connected again** |
| ![The game's page on a monitor, its details on the phone](screenshots/77-tv-main-screen.jpg) | ![Odyssey G85SB connected: TV or monitor, Select to change](screenshots/79-screen-connected.jpg) |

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
| **Parental controls** | **Home Assistant** |
| ![Parental controls](screenshots/67-parental.jpg) | ![Home Assistant](screenshots/69-home-assistant.jpg) |
| **Device** | **System** |
| ![Device](screenshots/62-settings-device.jpg) | ![System](screenshots/22-settings-system.jpg) |
| **App updates** | **Reset settings** |
| ![Updates](screenshots/23-system-updates.jpg) | ![Reset](screenshots/24-reset-dialog.jpg) |

</details>

<details>
<summary><b>RetroArch</b></summary>

| Suggestions for this device | Per game |
|---|---|
| ![Device suggestions](screenshots/13b-retroarch-suggestions.jpg) | ![Per game](screenshots/15-retroarch-per-game.jpg) |

</details>

<details>
<summary><b>Library, sync and profiles</b></summary>

| Preferred regions | Backups |
|---|---|
| ![Preferred regions](screenshots/46-preferred-regions.jpg) | ![Backups](screenshots/52-backups.jpg) |
| **Pack for a trip** | **Profiles** |
| ![Pack for a trip](screenshots/49-pack-trip.jpg) | ![Profiles](screenshots/51-profiles.jpg) |
| **Content filter** | **Console light colors** |
| ![Content filter](screenshots/50-profile-filter.jpg) | ![Console colors](screenshots/37-console-colors.jpg) |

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

| Consoles | Games | Details | Settings |
|---|---|---|---|
| ![Portrait consoles](screenshots/27-portrait-consoles.jpg) | ![Portrait games](screenshots/28-portrait-games.jpg) | ![Portrait details](screenshots/29-portrait-details.jpg) | ![Portrait settings](screenshots/30-portrait-settings.jpg) |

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
| 🖥️ [Mirmire Dashboard](https://github.com/Mirmire-Launcher/mirmire-dashboard) | The Home page and its plugins as a light dashboard app, without the games |
| 🛍️ [Plugin catalog](https://mirmire-launcher.github.io/mirmire/catalog.html) · [Theme catalog](https://github.com/Mirmire-Launcher/mirmire-themes) | What's ready to install |

---

This repository only hosts releases.

<sub><b>Legal.</b> Mirmire is a launcher only. It doesn't include or provide any games, ROMs or BIOS files: use it with games you own and have the right to play. Games appear in the screenshots for illustration only. DOOM is a registered trademark of id Software LLC, a ZeniMax Media company. Nintendo, Super Nintendo, Game Boy, Nintendo 64, SEGA, Mega Drive, Genesis, PlayStation, Xbox, Steam, RetroArch, and all other game titles, console names and trademarks belong to their respective owners. Game artwork comes from ScreenScraper and the Libretro thumbnail project and belongs to its respective owners. Mirmire is an independent project and isn't affiliated with or endorsed by any of these companies. Profile avatars are made with [DiceBear](https://www.dicebear.com) (MIT): Adventurer and Lorelei by Lisa Wischofsky, Avataaars and Open Peeps by Pablo Stanley, Personas by Draftbit, Miniavs by Webpixels, Toon Head by Johan Melin and Big Ears by The Visual Team (CC BY 4.0, CC0 or the artist's free-use terms), and Critters, Clay, Voxel Art and Voxel Bot by DiceBear (CC0). Moonlight, Steam Link, Syncthing, Home Assistant, Tailscale, Pegasus and LaunchBox names and icons belong to their owners.</sub>
