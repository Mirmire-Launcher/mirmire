# Mirmire user guide

Everything Mirmire does, grouped the same way as its Settings.

**Getting started:** [Install](#install) · [First-time setup](#first-time-setup) · [Adding your games](#adding-your-games) · [rclone (Google Drive, Dropbox, OneDrive)](#rclone-google-drive-dropbox-onedrive) · [RomM](#romm) · [Game streaming](#game-streaming-moonlight-and-steam-link)  
**Playing:** [Browsing and playing](#browsing-and-playing) · [Home page and widgets](#home-page-and-widgets) · [Big Picture](#big-picture) · [Dual screen](#dual-screen) · [While a game runs](#while-a-game-runs) · [A TV as the main screen](#a-tv-as-the-main-screen) · [A phone or tablet as the second screen](#a-phone-or-tablet-as-the-second-screen) · [Controls](#controls) · [Your list and the quick menu](#your-list-and-the-quick-menu) · [Spotlight and play time](#spotlight-and-play-time) · [RetroAchievements](#retroachievements) · [AI](#ai) · [Live translation](#live-translation)  
**Emulators:** [Emulators and RetroArch](#emulators-and-retroarch) · [Texture packs](#texture-packs) · [Patches: translations and romhacks](#patches-translations-and-romhacks) · [Cheats](#cheats) · [Save states](#save-states) · [Your screenshots](#your-screenshots) · [BIOS files](#bios-files) · [GPU drivers](#gpu-drivers) · [Performance modes and stick lights: one-time setup](#performance-modes-and-stick-lights-one-time-setup) · [Tools](#tools) · [Device report](#device-report)  
**Your library:** [Library cleanup](#library-cleanup) · [Artwork](#artwork) · [Storage](#storage) · [Pack for a trip](#pack-for-a-trip)  
**Sync and backup:** [Save sync](#save-sync) · [Continue on another device](#continue-on-another-device) · [Copy to another device](#copy-to-another-device) · [Play on another device](#play-on-another-device) · [Syncthing](#syncthing) · [Mirmire Dock](#mirmire-dock) · [Backups](#backups)  
**Make it yours:** [Themes and layout](#themes-and-layout) · [Profiles](#profiles) · [Parental controls](#parental-controls) · [Home Assistant](#home-assistant) · [Stick lights](#stick-lights) · [Home screen widget](#home-screen-widget)  
**Help:** [Updates](#updates) · [Android settings](#android-settings) · [Troubleshooting](#troubleshooting)


## Install

1. Download the latest `Mirmire-x.y.z.apk` from [Releases](https://github.com/Mirmire-Launcher/mirmire/releases/latest).
2. Open it on your device. Android may ask you to allow installs from your browser or file manager; allow it, then tap **Install**.
3. Optional: to boot straight into Mirmire on a handheld or TV, open **Settings › System › Use as home screen** and choose Mirmire.

## First-time setup

The guided setup walks through everything in about two minutes. **Next** moves on without changing anything, so any step can be passed over and set later in Settings. **Finish later** leaves setup from any step, and a step you've already done can be tapped in the progress dots to go back to it (L1 on a controller). To run it again, open **Settings › System › Run setup again**.

![Welcome](../screenshots/31-setup-welcome.jpg)

1. **Your controller:** Xbox, PlayStation or Nintendo labels, and whether A/B are swapped. If Mirmire is already set up on another device, **Copy from another device** on this screen brings everything across instead (see [Copy to another device](#copy-to-another-device)). **Map buttons** shows your controller and lets you change any button (see [Controls](#controls)).
2. **Make it yours:** a theme and an accent color.
3. **Your layout:** how consoles and games are shown, and whether to start in Big Picture. Turning Big Picture on here only saves the choice: it opens when setup finishes.
4. **Who's playing?** Your name, color, avatar and an optional PIN; **Set up parental controls** for a parent PIN and children's profiles; and anyone else who plays.
5. **This device:** make Mirmire the home screen, and give it what it needs from Android: **Notifications**, **All files access**, **Install apps**, **Display over other apps** and **Unrestricted battery use**. Each says what it's for, all are optional, and Android opens its own page for each (press Back to return). A row says **Done** once it's allowed. If Mirmire is greyed out under **Display over other apps** ("Restricted setting", on a copy installed from an APK on Android 13 or later), the step shows how to lift it: open Mirmire's app info, tap ⋮, choose **Allow restricted settings**, then tap **Allow** again. Do this only for a copy from the [official releases](https://github.com/Mirmire-Launcher/mirmire/releases); it also covers Accessibility for [Pixel Pal's shortcut](#ai).
6. **Local game folder:** a folder on this device for the games you play. Emulators can't open games straight from a NAS or server, so Mirmire copies a game from your network library here when you play it. Games already on this device stay where they are.
7. **Connect your library:** your network storage or a device folder. If ES-DE, RetroArch or LaunchBox already downloaded artwork on this device, **Found on this device** lists it: Mirmire uses that artwork and game info straight away, without copying or changing it. If ES-DE plays games from a folder here, **Add this ROM folder** adds it in one tap. Saves, states, settings and BIOS files from RetroArch can come too (see [Bring over from RetroArch](#bring-over-from-retroarch)). Set up before? Once a network library is connected, **Restore a backup** (under **Set up before?**) brings back your settings, emulator choices, favorites, play history, players and themes from this device or another; then **Finish later**, as the rest is done.
8. **Other frontends** (optional): bring over favorites, play time, collections and artwork from Pegasus or LaunchBox (see [Bring over from Pegasus or LaunchBox](#bring-over-from-pegasus-or-launchbox)).
9. **Artwork:** a folder on your storage for box art, screenshots, videos and game info, next to your games.
10. **Artwork sources:** where box art, screenshots and descriptions come from.
11. **Save files:** where saves sync on your storage, or [Syncthing](#syncthing) to sync them straight between your devices.
12. **Emulators:** which app plays each console.
13. **RetroArch setup:** cores and recommended settings. **Check BIOS files** opens the [BIOS page](#bios-files); Back returns to setup.
14. **Performance modes** (optional): a one-time setup, also used for stick lights on Retroid and AYN handhelds.
15. **Stream from your PC** (only when Moonlight, Artemis or Steam Link is installed): turn on **Add Moonlight games** or **Add Steam Link** to set up the ones you use (see [Game streaming](#game-streaming-moonlight-and-steam-link)).
16. **Trophies:** your RetroAchievements account (optional).
17. **AI helper** (optional): Ask Mirmire's answers, and Pixel Pal's hints and chat (see [AI](#ai)).
18. **Home Assistant** (optional): turn on **I use Home Assistant** to connect it (see [Home Assistant](#home-assistant)).
19. **Plugins** (optional): turn plugins on or off, or add one from a ZIP (see [Plugins](#plugins)).
20. **3D Big Picture** (optional): install Mirmire Cartouche, open or remove it, and turn on **Use as Big Picture** to make it your Big Picture (see [Big Picture in 3D](#big-picture-in-3d-mirmire-cartouche)). Skip it and Big Picture stays Mirmire's own.

![Who's playing? in setup: your name, color and avatar](../screenshots/74-setup-players.jpg)

## Adding your games

Open **Settings › Library › Add library**. Mirmire looks for servers on your network, or you can enter one yourself:

| Type | Use it for | You need |
|---|---|---|
| SMB | Windows shares and most NAS (Synology, QNAP, Unraid…) | Server address, username and password |
| SFTP | Linux servers, NAS with SSH | Server address, username, password |
| WebDAV | Nextcloud and other web storage | Server address, username, password |
| rclone | Google Drive, Dropbox, OneDrive and other rclone remotes | A PC/NAS running `rclone serve webdav` (see [rclone](#rclone-google-drive-dropbox-onedrive)) |
| FTP | Older NAS and routers | Server address, username, password |
| RomM | A [RomM](https://romm.app) server you already run | RomM's web address, then pair the device in RomM, or sign in with your RomM username and password (see [RomM](#romm)) |
| This device | Games already on the device or SD card | Pick the folder |

**Sign in, then pick the folder.** For network storage, enter the address and your username and password, then choose **Connect & browse**. Mirmire signs in and shows the folders on the server (for SMB, first the shares on your NAS, so you don't need to know the share name): open a folder to look inside, choose **Up one level** to go back, and choose **Use this folder** on the folder that holds your console folders. Console folders it recognises are marked, so you can see when you've found the right place. You can still type the path yourself under **Or type the path (optional)**. **Test** checks the folder and lists the consoles it found.

If signing in fails, Mirmire says why: wrong username or password, server not found, couldn't reach the server, connection timed out, folder or share not found, or permission denied.

**FTPS certificates.** With FTP over TLS, Mirmire remembers the server's certificate the first time it connects and only accepts that one afterwards, the way SFTP remembers a host key. If the certificate changes, the library stops connecting and says the server's identity changed. If you replaced the certificate yourself, remove the library and add it again. Changing the server address forgets the saved certificate.

**Away from home with Tailscale.** If you use [Tailscale](https://tailscale.com), fill in **Away from home (optional)** with the NAS's Tailscale name or 100.x address, for example `nas.tail1234.ts.net`. Mirmire tries the home address first and switches to the Tailscale one when the home address doesn't answer, so the same library works on your Wi-Fi and on the road. After **Test**, the editor shows which address is in use, and each library in the list is marked **Home** or **Tailscale**. It works for SMB, SFTP, WebDAV, rclone, FTP and RomM libraries. Mirmire doesn't include Tailscale: install the Tailscale app and sign in, and Mirmire shows whether it's connected.

**Folder layout.** Put each console's games in a folder named after the console, for example:

```
ROMs/
  nes/      Super Mario Bros. (USA).nes
  snes/     Super Metroid (USA).sfc
  psx/      Final Fantasy VII (USA).m3u  (+ its .chd discs)
```

ES-DE, RetroArch and Batocera folder names all work (`megadrive`, `genesis`, `md`, `psx`, `ps1`…). Multi-disc games are grouped from `.m3u` playlists or "Disc 1 / Disc 2" names.

**Xbox and Xbox 360** go in `xbox/` (`.iso`, `.xiso`, `.cso`, `.cci`) and `xbox360/` or `x360/` (`.iso`, `.zar`, or an extracted game folder with its `default.xex`).

**Steam games** from DroidDeck: add a Steam library folder (the one that holds `steamapps`, for example `SteamLibrary` on your SD card) as a game library. Each installed game shows with its Steam name and art. DroidDeck's built-in library lives in its private storage, which other apps can't read, so only libraries on an SD card or shared storage appear.

**PlayStation 3** games go in `ps3/` as `.iso` disc images. Extracted game folders and games installed from `.pkg` files are started from inside the PS3 emulator. PS2 also takes `.gz`, `.mdf`, `.nrg` and `.img` images, alongside `.iso`, `.chd`, `.cso`, `.zso` and `.cue`.

After adding a library, press **Sync now**. Mirmire lists your games without downloading them.

---


**Upload local games to storage.** If you already have games in your **local game folder** that aren't on the network library (or are incomplete there), open **Settings › Library › Upload local games to storage**. Mirmire uploads only what's missing; files already on the NAS at full size are left alone. Uses the same Wi‑Fi / Ethernet-only setting as downloads.

### Bring over from Pegasus or LaunchBox

**Settings › Library › Bring over from other frontends** finds Pegasus and LaunchBox folders on the device, or you can pick one. Before anything changes, it shows what it found: matched games, new favorites, play time and plays to add, pictures, collections, and the games it couldn't match. Then press **Import**.

![Bring over from other frontends](../screenshots/73-frontend-import.jpg)

- **Pegasus:** `metadata.pegasus.txt` collections and games, `media/` pictures, favorites and play time.
- **LaunchBox:** platform files, playlists (as collections), and the Images, Videos and Manuals folders.
- Games are matched by path, then file name, then title within the console. Play time is only ever added, and importing again adds only what's new.
- Pictures fill in games that have none of that kind. Turn on **Use their artwork everywhere** to replace Mirmire's own.
- Imported collections open as game lists.

Daijishō keeps its data private to the app, so it can't be imported. ES-DE gamelists are read automatically when you add a library.

## rclone (Google Drive, Dropbox, OneDrive)

Mirmire does not sign in to Google or Dropbox itself. On a PC or NAS, run [rclone](https://rclone.org/) and serve your ROM folder over WebDAV, then add an **rclone** library in Mirmire.

```bash
rclone serve webdav gdrive:roms --addr :8080 --user mirmire --pass secret
```

In Mirmire: choose **rclone**, enter the machine's LAN IP, port **8080**, and the same user/pass. Keep that serve command running while you browse or play. Full steps: **[rclone guide](RCLONE.md)**.

## RomM

If you run [RomM](https://romm.app), Mirmire can use it as a library directly. Your games, covers and details come from RomM, so you don't need ScreenScraper for them.

1. Open **Settings › Library › Add library** and choose **RomM**.
2. Enter the address you open RomM at in a browser, for example `192.168.1.20` or `https://romm.example.com`. Add the port if it isn't 80 or 443, and turn on **Use HTTPS** if RomM is served over HTTPS. Pasting the full address with `https://` works too, and so does a sub-path such as `nas.local/romm`.
3. Sign in. The easiest way is **Pair with RomM**: Mirmire shows an address and a code. Open that address on your phone or computer, in a browser that's signed in to RomM. RomM shows the same code: if it matches, choose **Approve**. Mirmire signs in by itself within a few seconds, and no password is typed or stored on the device. RomM then lists the device under your devices, where you can remove it later. The code lasts 10 minutes.
   - **On a phone, scan RomM's QR code:** in RomM, open **Profile › Client API tokens**, create a token (read access to ROMs, platforms and assets, plus write access to assets for save sync) and choose **Pair**. RomM shows a QR code. In Mirmire, choose **Scan RomM's QR code** and point the camera at it. Mirmire fills in the server's address and signs in by itself, so you can skip step 2. Allow camera access the first time. This button only shows on devices with a camera.
   - **Or use a pairing code from RomM:** in RomM, open **Profile › Client API tokens**, create a token and choose **Pair** as above. Type the code it shows into **Or a pairing code from RomM** and choose **Use code**. These codes last a minute.
   - **Or sign in** with your RomM username and password, or leave the username empty and paste an API token into the password field.
4. Mirmire checks the connection, shows the RomM version and lists RomM's platforms, with a switch for each. Turn off any platform you don't want here. Platforms Mirmire can't play, such as arcade or PC, are greyed out. If you signed in with a password, press **Test** to see them.
5. Press **Save & scan**.

If the test fails, Mirmire says why: RomM didn't accept the sign-in, the pairing was declined or ran out, the server is too old to offer pairing, the address answers but isn't a RomM server, the server can't be reached, or the account isn't allowed to read the library.

**How it works.** Each RomM platform maps to the matching Mirmire console, and every ROM becomes a game with RomM's name, cover, summary, genre and release date. Games download from RomM when you press Play, the same way they do from a NAS. Multi-file games, such as a CUE sheet with its tracks, download together in their own folder. Large libraries are fetched in pages, so they list quickly. Mirmire lists every version RomM has, then **Library cleanup** shows one per game in your preferred regions. Games you hid in RomM stay hidden. A cover or summary you change in RomM shows here after the next **Sync now**.

**Saves.** With [Save sync](#save-sync) on, saves and save states for RomM games are stored as RomM saves and states on the game's page in RomM. That means RomM's web player and other RomM apps see them too. Saves made with a core-specific folder, or by another Mirmire profile, are labelled with the core or profile name in RomM's emulator field. Mirmire's own bookkeeping, such as earlier versions of a save and the note of which device saved last, stays on the device. If you set a central saves folder on another library, RomM games' saves go there instead.

**Not yet covered:** RomM collections and firmware (BIOS) files, and uploading games to RomM. Add games in RomM itself and run a scan there, then press **Sync now** in Mirmire.

## Game streaming (Moonlight and Steam Link)

Games you stream from your PC can sit in Mirmire next to everything else, under a **Streaming** console. You need [Moonlight](https://moonlight-stream.org) (or Artemis) with Sunshine on the PC, or Steam Link.

![Game streaming](../screenshots/70-streaming.jpg)

1. Open **Settings › Library › Game streaming** and choose **Add streamed game**.
2. Enter the **PC name** as Moonlight lists it and the game's name, like `Desktop` or `Hades`. Add the **PC address** and press **Look up** to check the PC answers, or **Paste a Moonlight shortcut** instead.
3. For Steam Link, choose **Add Steam Link**. Playing it opens Steam Link, where you pick the game.

When Mirmire is your home app, Moonlight's **Create shortcut** on a PC or a game adds it to Mirmire too.

Press Play and the game opens straight in Moonlight. If a streamed game is also in your Steam library, it shows once, as the Steam game, with a **Stream** button. Moonlight doesn't let other apps read its list of PCs and games, so each one is added once by hand or by shortcut.

## Browsing and playing

![All games](../screenshots/02-games-list.jpg)

- **Tabs:** Consoles, All games, Recent, Favorites, Spotlight and Apps (your Android apps, handy when Mirmire is the home screen).
- **Views:** list with a preview pane, cover grid, or showcase. Switch with the buttons at the top or **R2**.
- **Consoles view** (Settings › Layout): **Featured** shows the selected console with a row of its games, over a strip of every console; or **Grid** or **Carousel**. **Console tiles** off shows just the icons, at the size you pick.
- **Ports** (Settings › Layout › **Ports as a console**): games rebuilt as Android apps of their own (recompilations, decompilations and source ports) show as a **Ports** console, with the original game's cover when it came from a console Mirmire has. Mirmire recognises many by itself; **Choose the ports** adds an app it didn't recognise, or takes one out. Play opens the app, and the original console's game links to it (see [Native ports](#native-ports)). **Android games as a console** does the same for the Android games on the device.
- **Artwork type:** box art, 3D box, screenshot, title screen, cartridge, fan art and more. Switch with the artwork button or **L2**.
- **Sort:** by name, last played, recently added or most played. Use the sort button or **Select**. A new order starts at its first game.
- **Search:** the magnifier, or **Y**.

Open a game for its details. **Download & play** downloads it to the device, then starts it. Games already on the device just say **Play**. **Offload** removes a game from the device: its saves and states sync to your storage first, and copies that are safely there are removed too. Artwork and play time stay, and downloading it again brings everything back. From the details page you can also:

- favorite (**X**) and **Keep on device** (**Y**); games kept on the device are never removed to free space;
- put it on [your list](#your-list-and-the-quick-menu): **Want to play**, **Playing** or **Completed**;
- refresh the game's information;
- [use a picture of your own](#artwork) for its cover or any other artwork (**More › Change artwork**);
- pick a different emulator for just this game;
- change its RetroArch settings;
- choose a performance mode;
- read the game's **manual** or look at its **map**, when it has one (see below);
- keep **notes** and add **guides** of your own (see below).

**A download that isn't the game is refused.** When another server answers at a library's address, what it sends may be a web page instead of your game. Mirmire turns that away, along with an archive that isn't one or a file of the wrong size, and tells you to check the library's address in **Settings › Library**. If such a file is already on the device, **Play** says so instead of starting the emulator: download the game again.

**Manuals and maps.** A book or map button appears on a game's page when one is found. Manuals open page by page, maps as one big image; zoom with the buttons or by pinching, and **Close** when done. They come from ScreenScraper, your `gamelist.xml` (`<manual>` and `<map>`), your artwork folder (`<console>/media/manuals/` and `media/maps/`), or ES-DE and LaunchBox on the device. A manual is kept on the device after the first time you open it. On a dual-screen handheld they open on the second screen too, so you can read while you play.

**Notes.** **More › Notes** on a game's page keeps a note of your own for each game: a code, where you left off, what to try next. It's saved as you type, up to 4,000 characters, and included in [backups](#backups). With a second screen, your note is also one tap away while you play (see [While a game runs](#while-a-game-runs)).

**Your own guides.** **More › Guides** on a game's page takes a walkthrough or FAQ you've saved: press **Add a file** and pick a text file or a PDF. Mirmire keeps its own copy (a text file up to 8 MB, a PDF up to 300 MB), so the file you added it from can go; **Remove** deletes only Mirmire's copy. A **Guide** button then shows on the game's page beside the manual and map (with more than one guide, it asks which), and Mirmire remembers how far you've read in each guide.

- **Text guides** are fitted to the screen, and their tables and maps keep their shape. **Smaller letters** and **Larger letters** change the size for every guide, and **Search** finds a place, an item or a chapter, with arrows to the match before and the next one. With a controller, the D-pad scrolls and turns the page, **Y** searches, **L1** and **R1** turn the page or step through the matches, and **B** ends a search before it closes the guide.
- **PDFs** open page by page like a manual, with **Zoom in** and **Zoom out**.
- **On a dual-screen handheld** the guide opens on the second screen too, also while the game runs (see [While a game runs](#while-a-game-runs)). A phone or tablet used as the second screen doesn't show your guides.


![Offload on a game's page](../screenshots/44-game-offload.jpg)
![Game details](../screenshots/06-game-details.jpg)

## Home page and widgets

Turn on **Settings › Layout › Home page with widgets** to add a **Home** tab before Consoles. Mirmire opens on it, like a phone's home screen, with widgets you choose.

- **To change the page,** long-press a widget. With a controller press Select, or hold A on a widget; with a keyboard or a remote, hold Enter (or OK) on one. **Done**, B, Back or Escape finishes. **Add widget** (X on a controller) opens the list; select a widget to change its size, move it earlier or later, or remove it.
- **With touch,** it works like a phone's home screen: long-press a widget to pick it up and drag it to a new spot. In edit mode, drag a widget's right edge, bottom edge or corner handle to resize it, and press **×** to remove it.
- **Mirmire's widgets:** Clock, Weather (pick a city and °C or °F; forecasts from Open-Meteo), Calendar (your next events, once you allow it), Continue playing, Recently played, Recently added, RetroAchievements, Achievement of the week, Play time, Library, Music and Service link (opens one of your services, such as a NAS or Jellyfin, with a green or red dot for whether it answers).
- **Music** plays MP3, M4A, FLAC, OGG or WAV files from a folder on your storage (and the folders inside it) while Mirmire is open, shuffled or in order. Choose the folder in its options. It pauses when a game starts or the screen turns off, and the theme's own music waits while it plays. Press the widget to play or pause.
- **Plugins:** widgets made by players, such as **Pixel Pal**, which comes with Mirmire. Your pal walks around, gets hungry, bored and sleepy, naps at night, cheers when you come back from a game or earn achievements, and wears outfits on a schedule (pajamas at night, Halloween…). Select it to feed it, play ball or give it a pat. In its **Widget options**, name it (left blank, it goes by its OpenPets character's own name) and choose from hundreds of pals from [OpenPets](https://openpets.dev); the list and the pal you pick are kept, so both work offline after the first time. Under **AI hints** you can let your pal share a short tip or fun fact about the game you just played, and now and then a word about your collection. It's off until you turn it on, and it uses the AI you set up in **Settings › AI** (see [AI](#ai)). AI lines carry an **AI** tag, and the AI goes by the name you gave your pal (or Mirmire if you didn't name it). With AI on, the 💬 button next to your pal's name opens a chat: ask for tips, help getting past a level, trivia or what to play next; it knows the game you played last. Your pal keeps one conversation on the Home page and a separate one for each game while you play it, each with its last 20 messages, so a chat stays short and about the right game. **Clear chat** starts over. On a handheld with a second screen, keep your pal there while you play: it gives a tip when the game starts and checks in every few minutes. With RetroAchievements connected (and signed in inside RetroArch), its tips can be about where you are in the game, such as the level you're on. If the AI can't be reached, your pal just uses its usual lines. Import more under **Plugins › Import a plugin ZIP**, or in **Settings › Plugins**. Before installing, Mirmire shows what the plugin is allowed to do. To make your own, see [Make plugins](PLUGINS.md).
- **Apps:** widgets from other apps on the device, as on a phone's home screen. The first time, Android asks you to allow Mirmire to add them.

Sizes are **Small** (1×1), **Wide** (2×1), **Medium** (2×2), **Large** (4×2), **Tall** (two columns, the whole height of a page) and **Full** (the whole page). A page has two rows on a short screen and three or more on a taller one; with two rows, Tall is the same as Medium and Full the same as Large. Widgets fill the page in order, four across (two on a narrow screen). When they don't all fit on the screen they go onto more pages, and a page always shows whole widgets, never one cut off at the edge. Swipe left and right between pages (or move onto the next one with the D-pad); the dots at the bottom show where you are, and tapping a dot opens its page. Turn off **Settings › Layout › Widget pages side by side** to stack the pages instead: swipe up and down, with the dots on the left. **Turn widget pages by themselves** shows the next page every few seconds (you choose how many), waiting while you touch, move around or edit. To move a widget to another page, drag it past the edge of the page and hold it there until the page turns, then drop it. If that page is full, its last widgets move on to the next page to make room, like app icons on a phone. On a small widget, text shrinks a little to fit rather than being cut off.

With a second screen in use, the Home tab leaves the main screen; choose **Home page widgets** for the second screen to keep them (see [Dual screen](#dual-screen)).

| The Home page | Pixel Pal's options |
|---|---|
| ![Home page](../screenshots/53-home-page.jpg) | ![Pixel Pal](../screenshots/55-pixel-pet.jpg) |

### Plugins

**Settings › Plugins** has two pages: **Your plugins** and **Store**. Both list plugins under what each is: **Big Picture** first, then the widgets by category (such as Home server, Play stats or Emulators), and **Other widgets** last.

- **Your plugins:** each one shows who made it (or **Comes with Mirmire**) and what it can do, with a switch to turn it on or off. A plugin that's off stays installed but isn't offered or run; its widget on Home says it's turned off until you turn it back on. **Add a plugin** installs one from a ZIP. **Remove** deletes a plugin you added, and its widgets with it; plugins that come with Mirmire, such as Pixel Pal, can only be turned off.
- **Store** is the [plugin catalog](https://mirmire-launcher.github.io/mirmire/catalog.html): every plugin you don't have yet, with Mirmire's own special ones, Homestead, Paper Tiger and Seaglass. A newer version of one you have shows an **Update** button on its row in **Your plugins**. **Install** opens a window with its screenshots (press one to see it full screen), what it is and what it can do; nothing is downloaded until you press **Install** there (**Plugins can't read your files, saves or settings, or anything not listed here**). A plugin that needs a newer Mirmire says so.
- **Update all** (on **Your plugins**) installs every update. Updates that ask for nothing new install right away; one that asks for more than before waits for you to say yes.
- **Your own servers:** plugins such as RomM, Ad blocker, Home Assistant, Jellyfin, Plex, NAS, Tailscale, OpenWrt, Uptime Kuma, Proxmox and Sonarr & Radarr show a server on your network. A plugin that uses the RomM library or the Home Assistant you set up in Mirmire needs no sign-in of its own: Mirmire signs in for it, and the plugin never sees your password or token.
- **Make your own** (on the **Store**): **Theme Studio** opens the browser tool for making one, and **Share your plugin** explains how to add it to the catalog. See [Make plugins](PLUGINS.md).

The same page is a step in setup.

![Settings › Plugins](../screenshots/75-settings-plugins.jpg)

## Big Picture

Big Picture is a full-screen home made for controllers and TVs. Turn it on with the **⛶** button next to Search on the home screen, or in **Settings › Layout › Big Picture**. The switch in Settings only saves the choice: Big Picture opens once you're back on the home. **Big Picture style** (Settings › Layout) picks how it looks:

- **Mirmire:** shelves of games under a panel that tells you about the one selected: its rating, your play time, what it's about.
- **Mirmire Zen:** one row at a time and nothing else: a picture and its name, the selected one in the middle (described below).
- **Cartouche 3D**, once [Mirmire Cartouche](#big-picture-in-3d-mirmire-cartouche) is installed, and any [Big Picture plugin](#big-picture-from-a-plugin) or [Big Picture app](#big-picture-from-another-app) you've added.

Big Picture opens with Mirmire's mark rising out of a ring of light, over a chime, with the style named underneath; it plays once each time you go into Big Picture, and a tap skips it. It stays on, even after a restart, until you exit it.

In **Mirmire Zen**:

- **The main menu** is a row of large cards: **Continue** (your last game), **Consoles**, **All games**, **Recent**, **Favorites**, **Apps** and **Widgets** (your Home page, when it's on). **Settings** and **Exit** are in the bottom bar.
- **Consoles, games and apps** open as a row of tiles: just the icon or cover, with its name underneath. The selected one sits in the middle.
- **The Android status and navigation bars are hidden,** dialogs included, and again when you come back from a game. Swipe in from the edge to see them for a moment. Retroid handhelds keep their three-button bar on screen whatever an app asks; there Mirmire hides the status bar and keeps everything above the buttons. To hide them too, switch the Retroid to gesture navigation in its own settings.
- **The bottom bar** shows the Mirmire logo and name, the buttons you can press, your RetroAchievements points (plus unlocks this week and your streak, when you have them), the time and battery, and **Settings** and **Exit** buttons. Press down to reach it.

| Button | Does |
|---|---|
| Left / right | Move along the row |
| A | Open, or play a game (a game that isn't on the device opens its page to download) |
| B | Back |
| X | Favorite the selected game |
| Y | Open the selected game's page |
| L1 / R1 | Jump to the previous or next letter (10 at a time in Recent, Consoles and Apps) |
| Start | Settings |


**Big Picture when docked** (Settings › Layout, on by default): connecting a TV or monitor (HDMI, a USB-C display or a dock) switches to Big Picture in landscape. Unplugging puts your layout back, unless you changed it while docked. Some phones open a desktop of their own on the monitor (Motorola's Experience Hub, Samsung DeX), where apps start in small windows; open Mirmire there and it takes the whole monitor, and so do the games it starts. To use the monitor and your handheld together, see [A TV as the main screen](#a-tv-as-the-main-screen).

| The main menu | Consoles |
|---|---|
| ![Big Picture](../screenshots/56-big-picture.jpg) | ![Big Picture consoles](../screenshots/56b-big-picture-consoles.jpg) |

### Big Picture from a plugin

Anyone can make a Big Picture of their own as a plugin, and you can use it in place of Mirmire's.

- **Install one** from **Settings › Plugins › Store**, where Big Pictures are under the **Big Picture** heading (the first are **Game Wall**, a wall of covers; **Crossbar**, a bar of consoles crossed by a column of games over a moving wave; **Ledger**, plain rows of text; **Timeline**, your games in the order they came out; [**Porcelain**](https://github.com/Mirmire-Launcher/mirmire-plugins#porcelain), a console's home menu of glossy square tiles, with your consoles as 3D models and every game loaded into its console before it starts; and **Shelves**, a room of wooden shelves with each console turning on its own stand and your games in their boxes, which you take down and open; **Homestead**, a farm that follows your seasons, clock and weather; **Paper Tiger**, a neon street to fight your way down, where every console is a shop and your games are posters on the wall; and **Seaglass**, a village by the sea in 3D, where every console is a beach house and your games are on the shelves inside), or with **Add a plugin** for a ZIP. Mirmire shows what the plugin can do before it installs.
- **Use it:** pick its name in **Settings › Layout › Big Picture style**, and turn on **Big Picture**.
- **Its buttons are its own,** so look for its hints on screen. Two always belong to Mirmire: **Start** opens Mirmire's menu, with the volume, **All settings**, **Use Mirmire's Big Picture** (back to Mirmire's own style) and **Exit Big Picture**; and **L3** opens the quick menu. By touch, a **Menu** button appears in the top right corner when you touch the screen, and opens the same menu. Pressing B (or Back) three times quickly opens it too, whatever the plugin does.
- **Sounds and music:** a plugin can bring its own menu sounds and background music. Where it doesn't, you hear your theme's. Either way, **Menu sounds** and **Background music** in Quick settings turn them on and off.
- **It sees only what it asked for,** like any plugin: usually your library, to list and start your games. Games hidden by a child's profile stay hidden.
- Turning the plugin off or removing it in **Settings › Plugins** puts Mirmire's own Big Picture back. Attract mode runs only in Mirmire's own styles.

Want to make one? See [Make a Big Picture](PLUGINS.md#make-a-big-picture).

### Big Picture from another app

A separate app can be your Big Picture too, the way Mirmire Cartouche is: a 3D front end made in a game engine, for instance. Install the app, and it appears under **Settings › Layout › Big Picture style** by its own name. The first time you pick it, Mirmire lists what it will share with it (your games and their art, your console icons, your RetroAchievements name and points, and the ability to start games) and asks. Mirmire still starts every game, so saves, downloads, play time and achievements work as usual, and brings the app back when the game ends. Leaving the app leaves Big Picture.

An app isn't sandboxed the way a plugin is, so only share with apps you trust. Making one: [Make a Big Picture app](BRIDGE.md).

### Big Picture in 3D (Mirmire Cartouche)

[Mirmire Cartouche](https://github.com/Mirmire-Launcher/mirmire-cartouche) is a separate, free and open-source app built on [Cartouche](https://github.com/Hakimba/cartouche) by Hakimba. It turns Big Picture into a 3D home: your consoles as 3D models, your games as their discs, cartridges and UMDs with Mirmire's box art as their labels.

- **Install it** from **Settings › Plugins › Store › Mirmire Cartouche › Install**, or the **3D Big Picture** step in setup (about 225 MB; Android asks once whether Mirmire may install apps). Once installed it's under **Your plugins**, with **Open** and **Remove**.
- **Use it as Big Picture:** **Settings › Layout › Big Picture style › Cartouche 3D**, the **Use as Big Picture** switch in Settings › Plugins, or the same switch in setup's **3D Big Picture** step. **Cartouche 3D** shows in **Big Picture style** once Mirmire Cartouche is installed. Turning it on in setup or Settings doesn't jump into Mirmire Cartouche: it opens once you're back on the home. From then on Big Picture's ⛶ button, docking and starting in Big Picture all open it.
- **Its home** has the same cards as Big Picture: **Widgets**, **Continue**, **Consoles**, **All games**, **Recent**, **Favorites**, **Apps**, **Settings** and **Exit Big Picture**. Swipe or use left and right to move, tap or press A to open, and drag the model in the middle to turn it.
- **Consoles** opens the 3D shelves. **Continue** and the games on the shelves play through Mirmire, with its emulators, downloads, saves and achievements, and come back to the shelves when you quit. **Widgets**, **All games**, **Recent**, **Favorites**, **Apps** and **Settings** open in Mirmire, and their **Back** returns to the 3D home.
- **Back** from the shelves returns to the 3D home. On the home, Back moves to **Exit Big Picture** first, so a stray swipe never leaves.
- **Exit Big Picture** goes back to Mirmire, turns Big Picture off and closes Mirmire Cartouche, so it doesn't linger in recent apps.
- **Labels** come from Mirmire's artwork. A game with no art in Mirmire shows a plain label: scrape its artwork and open Mirmire Cartouche again.

| Mirmire Cartouche's home | A shelf of cartridges |
|---|---|
| ![Mirmire Cartouche's 3D home](../screenshots/56c-cartouche-home.jpg) | ![Nintendo 64 games on their cartridges](../screenshots/56d-cartouche-shelf.jpg) |

## Dual screen

On handhelds with two screens, like the AYN Thor and AYANEO Pocket DS, or with a clip-on screen like the Retroid Dual Screen add-on, Mirmire uses both. The menu stays on the main screen and the second screen shows one of these:

- **Game details** (the default): big cover art, the description, year, genre and players, when you last played, and your RetroAchievements progress for the game you've selected. Select a console and it shows that console with the games you played lately. With nothing selected, it shows the clock and your last game. Tap **Play** or **Details** there, or tap a cover to open that game on the main screen.
- **Home page widgets**: your widget board, used by touch.

While a second screen is in use, the Home tab (and Big Picture's Widgets card) leaves the main screen: pick **Home page widgets** above to have them on the second screen.

Your controller always works the menu, never the second screen, even right after you touch the second screen, so nothing gets lost between them.

**Text size.** A clip-on screen is drawn at the main screen's size automatically. **Second screen text and icon size** makes it bigger or smaller from there (70–160%).

**Retroid Dual Screen add-on.** Retroid's own **Turn off handheld console's screen** setting (Video Output) switches the handheld's screen off when the add-on is attached. While the add-on is used as a second screen, Mirmire turns that setting off so both screens stay on, and puts it back for a TV. This needs the [one-time setup](#performance-modes-and-stick-lights-one-time-setup).

**Swap screens** puts the menu on the second screen and the details or widgets on the main one, for example the menu on the AYN Thor's bottom touch screen and the art on the big top screen. Games still open on the main screen. Some devices keep the home app on the main screen; Mirmire tells you if swapping isn't possible.

**Move between screens with a controller.** At the edge of the menu, press toward the second screen to move onto it: its buttons, covers and widgets get a focus ring, the D-pad moves between them and **A** presses. Long widget boards scroll as you go, and Down walks down a column before it leaves the screen. Press back toward the menu at its edge, or **B**, to return. A touch works as usual; a tap on the second screen also sets where the D-pad starts there.

**Screen arrangement** tells Mirmire where the second screen is (below on the AYN Thor, AYANEO Pocket DS and Retroid Dual Screen add-on). Drag the second screen on the little map to its side of the main screen, or select the map, press **A** and use the D-pad. Moving between screens follows it, and **Swap screens** is taken into account.

**DS, 3DS and Wii U games** need the second screen for themselves, so Mirmire leaves it free while you play them and comes back when you return. Set your emulator's dual-screen layout in the emulator itself (WatermelonDS, melonDS, Azahar, Cemu and DraStic have it). For other games, you choose what the second screen does (see below).

### While a game runs

**During a game** in **Settings › Layout › Dual screen** is what the second screen does while you play on the other one:

- **Now playing**: how long you've played this time and in all, the clock and battery, and the achievements you've earned and have left, with this session's on top. RetroAchievements' own line about what you're doing shows too. Buttons open the game's manual, its map, [your own guides](#browsing-and-playing) and your notes, and for a game in RetroArch, its [controls](#game-controls-on-the-second-screen). A [live translation](#live-translation) shows here as well, and a few games have a [live page](#live-game-pages).
- **Same as the menu**: game details or your widgets, as when no game runs.
- **Leave it free**: Mirmire stays off it, for an emulator's own panel or another app.

That's for games you start from Mirmire. Beside an app or game you open any other way, the second screen shows your widgets.

Until you choose, game details become **Now playing** and widgets stay. A game can have its own choice, under **More** on its page. DS, 3DS and Wii U games always get both screens. With **Swap screens** on, the game covers this view, so there is nothing to choose, unless you play on a TV.

Tapping **Now playing** leaves the controller with the game, and so does reading your notes or a guide. **Typing** a note, or a search in a guide, on the handheld's own second screen takes the controller with it: touch the game's screen once to have it back.

| Now playing | Its controls |
|---|---|
| ![Now playing on the second screen: the game, this session's time and the total, what it's about, and buttons for its controls and notes](../screenshots/60-now-playing.jpg) | ![Controls for the game being played: save state, load state, pause, fast-forward, screenshot and quit](../screenshots/60b-game-controls.jpg) |

#### Game controls on the second screen

For a game that runs in RetroArch, **Controls** on Now playing opens six large buttons: **Save state**, **Load state**, **Pause**, **Fast-forward**, **Screenshot** and **Quit game**. They do what RetroArch's own hotkeys do, so they use its save slot, and **Quit game** brings you back to the game's page. **Load state** and **Quit game** want a second tap (**Tap again**), since what you just played would be lost. **Load state** is left out for a game with achievements while RetroArch is in [hardcore mode](#retroachievements). **Close** goes back to Now playing.

The button only shows when Mirmire can reach RetroArch, one of two ways:

- **RetroArch's nightly builds** (March 2026 and later) answer Mirmire's commands, and nothing else is needed. The Pause button then says **Resume** while the game is paused.
- **The stable version** (1.22.2) doesn't answer them on Android. With [shell access](#performance-modes-and-stick-lights-one-time-setup), Mirmire presses RetroArch's keyboard shortcuts instead. That works only while RetroArch is in front on the other screen, never for DOS games (they take the keyboard themselves), and not when you've set RetroArch to take keyboard shortcuts only with a hotkey key held.

Games in standalone emulators have no controls here. If a press gets no answer, Mirmire says so: use RetroArch's own menu for it.

#### Live game pages

For a few games, Now playing can show what's going on in the game itself, read from the game's memory about once a second while you play. Mirmire only reads; nothing in the game is changed. The first is **Harvest Moon (USA)** on the Super Nintendo: the day and season, your money, stamina, wood and cow feed, your cows and chickens, the affection of Maria, Ann, Nina, Ellen and Eve, what you've shipped, and a map of the farm that shows which crops are ready to pick, need water or are watered.

The page shows by itself once you're in the game, under **In the game**; the tab beside it has the achievements, or what the game is about. It needs a nightly build of RetroArch (March 2026 or later), since the stable version doesn't answer on Android, and the game's file has to be named as that version is: `Harvest Moon (USA)`. A phone or tablet used as the second screen shows it too.


**A clip-on screen or a TV?** Built-in screens are recognized on their own. The first time an external screen is connected, Mirmire asks what it is, and remembers the answer:

- **Second screen**: a clip-on screen like the Retroid Dual Screen add-on. Game details or your widgets go there, the menu stays on the handheld.
- **TV**: a TV or monitor. Mirmire switches to Big Picture, if **Big Picture when docked** is on.
- **TV as main**: the TV becomes the main screen and the handheld the second one (see below).

A wireless screen (Miracast) is only asked about as a TV. After the first time, a note shows for 15 seconds each time that screen is connected, with its name and how it's used: press **Select** or **Change** to pick again. Turn on **Ask every time a screen is connected** to get the question each time instead.

### A TV as the main screen

No second screen on your handheld? Connect it to a TV or monitor and choose **TV as main**. The menu goes to the TV in Big Picture, your games open on the TV, and the handheld's own screen shows **Game details** or **Home page widgets**, as for any second screen. Widgets stay in view on the handheld while you play.

**Swap screens** whenever a TV or monitor is connected, however you first set it up: choose **Swap screens** in the quick menu (press the left stick) or in Big Picture's quick settings (Select). The other screen then shows the details or widgets. **TV is the main screen** in **Settings › Layout › Dual screen** does the same. While the TV is off or asleep, Mirmire stays on the handheld and moves to the TV when it's on. On some phones the system decides where apps go on a monitor; if Mirmire can't move to the TV, it says so and uses it as an ordinary TV. An emulator that is still open on the handheld may come back there instead of on the TV; close it first.

| A TV as the main screen | The question | Connected again |
|---|---|---|
| ![The game's page on a monitor, its details on the phone](../screenshots/77-tv-main-screen.jpg) | ![Mirmire asking what a connected screen is](../screenshots/78-screen-question.jpg) | ![Odyssey G85SB connected: TV or monitor, Select to change](../screenshots/79-screen-connected.jpg) |

Find all of this in **Settings › Layout › Dual screen**, where **Ask again about connected screens** forgets your answers.

### A phone or tablet as the second screen

Have a spare phone, tablet or Android TV box? Put Mirmire on it too and it can be your handheld's second screen over Wi-Fi, beside the handheld or across the room. Both need to be on the same network.

1. On the handheld, turn on **Let a phone or tablet be the second screen** in **Settings › Layout › Dual screen**. The setting shows the handheld's address.
2. On the other device, open Mirmire and choose **Be a second screen** in the same place. It lists the handhelds it finds on the network; pick yours. If none shows up (some networks keep devices from seeing each other), type the handheld's address instead.
3. The other device shows a four-digit code, and the handheld asks whether to allow it, with the same code. Choose **Allow**. It's remembered, so next time it connects without asking.

From then on it shows **Game details** for what's selected on the handheld, in the handheld's theme and look. If it doesn't have the handheld's theme, it gets a copy. Artwork kept on the handheld or a NAS comes through the handheld. **Play** there starts the game on the handheld, and **Details** opens it there. It keeps its screen on, reconnects by itself if Wi-Fi drops, and goes back to its own Mirmire when you close Mirmire on the handheld. Manuals and maps open only on the handheld. **Forget paired devices** in the same settings makes them ask again.

**While you play,** it shows **Now playing** too, with the handheld's battery, and you can read and write the game's notes there. The game's [controls](#game-controls-on-the-second-screen), a [live translation](#live-translation) and a [live game page](#live-game-pages) work there as on a handheld's own second screen; your own guides don't show there. Typing on it leaves the handheld's controller with the game. If you set it to widgets, it keeps them. Connect it before you start the game: Mirmire then stays running behind the game to keep it up to date, and a **Second screen connected** notification shows on the handheld until you're back in Mirmire. One that connects during a game may lose the handheld.

**Themes** can dress the second screen too: its own wallpaper, what goes behind a game's details (the game's art, the console's backdrop, or just the wallpaper), how dark it is, and whether the clock shows when nothing is selected. **Now playing** can have a wallpaper and a look of its own. Theme Studio has a dual-screen preview for this.

| Both screens | A console | Widgets |
|---|---|---|
| ![Dual screen](../screenshots/57-dual-screen.jpg) | ![Console on the second screen](../screenshots/58-second-screen-console.jpg) | ![Widgets on the second screen](../screenshots/59-second-screen-widgets.jpg) |

## Controls

| Button | Action |
|---|---|
| D-pad / stick | Move |
| A | Select |
| B | Back (closes the keyboard first) |
| X | Favorite |
| Y | Search (home), keep on device (game details) |
| L1 / R1 | Previous / next tab or settings section |
| L2 / R2 | Artwork type / view |
| Select | Sort |
| Start | Settings |
| L3 (press the left stick) | [Quick menu](#your-list-and-the-quick-menu) |

On a keyboard, arrows move, Enter selects, and Esc or Backspace goes back. On the Consoles screen, **B** returns to the first console, and up and down stay in the same column. In Settings, **right** opens the selected section's first option and **left** comes back to the list. Button labels follow **Settings › Controls**.

**Map buttons** (Settings › Controls › **Check your controller**, and in setup's first step) draws the connected controller and follows your presses, with each button's job in Mirmire next to it. Select a job and press the button you want for it, or **Map all buttons** to go through them one by one. This applies in Mirmire's menus; inside a game the emulator uses its own mapping. **Reset** puts the buttons back.

When a controller is connected, the buttons you can press are shown at the bottom right, low in the navigation bar's strip so they don't cover anything.

## Your list and the quick menu

**Your list.** On a game's page, **Add to list** puts it on **Want to play** (for later: it moves to **Playing** when you start it), **Playing** (you're in the middle of it) or **Completed** (finished, and left out of suggestions of what to play next). A small mark shows the game's list on its card, and Spotlight, Big Picture and the quick menu each have a **Want to play** shelf.

**The quick menu.** Press the left stick (**L3**) on any screen to open it over what you're doing. **L1** and **R1** move between its lists: **Recent**, **Most played**, **Not played yet** (best rated first), **Favorites**, **Want to play** and **Search** (words in any order). **Surprise me** opens a random game you haven't completed, preferring games on the device. **Screenshots** shows [the pictures you took in RetroArch](#your-screenshots), game by game. **L3** closes it.

## Spotlight and play time

The **Spotlight** tab gathers challenges, collections and your play time:

![Spotlight](../screenshots/40-spotlight.jpg)

- **Today's pick:** one game a day, across the top over its own picture: a well-rated game you haven't played when there is one, never one you've completed.
- **Achievement of the week** from RetroAchievements, with a button to the game when it's in your library.
- **Shelves**, each saying why its games are there, and left out when empty: **Playing** and **Want to play** (your list), **Jump back in** (the last month), **Because you played** a game (same developer or kind of game), **Close to mastery** (nearest to 100% of their achievements), **Best rated, not played yet**, **Quick to play** (arcade, puzzle, fighting and other pick-up-and-play genres), **Play together** (two players or more), **Lucky dip** (a new handful every day), **New in your library** and **Haven't played in a while** (two months or more).
- **Your play time:** this week, all time, sessions and your top console.

![Play together](../screenshots/41-spotlight-play-together.jpg)

Mirmire times each play from launch until you come back. A game's page shows its play time and, once there's enough history, about how long the battery will last playing it in its performance mode.

**Each game's performance mode is learned** (Settings › Emulators › Performance modes › Learn each game's mode, on by default). After a couple of plays of five minutes or more, a game gets a mode that suits its console: battery saver for 8- and 16-bit systems, standard for consoles like the N64 and PlayStation, and performance for demanding ones like the PS2 and GameCube. If most of its recent plays ended hot (the battery at 41°C or more), it goes one step lower. The game's page says which mode was picked and why. A mode you choose on a game always wins. Modes need the [one-time setup](#performance-modes-and-stick-lights-one-time-setup).

## RetroAchievements

Sign in under **Settings › Trophies** with your username and **Web API key** (from your RetroAchievements account settings). Progress shows on game cards and pages.

To unlock achievements while you play, sign RetroArch in too, under **Unlock achievements in RetroArch** on the same page. RetroArch needs your RetroAchievements **password**; the API key only lets apps read your progress. The password is used once and goes only to RetroAchievements: Mirmire keeps the sign-in it gets back, and that isn't in backups. If RetroArch says the sign-in has expired (after you change your password, for instance), press **Sign RetroArch in again**. Standalone emulators have their own RetroAchievements sign-in, in their own settings.

**Hardcore mode** is on the same page once RetroArch is signed in. With it on, achievements earn full points, but RetroAchievements doesn't allow save states, so games start from the beginning and **Resume where you left off** does nothing. With it off, resuming works and achievements count as softcore. Saves made inside a game work either way.

## AI

**Settings › AI** has **Ask Mirmire** at the top, and under it sets up the AI that Ask Mirmire, Pixel Pal, [live translation](#live-translation) and other plugins you allow use. Choose where it runs:

![Settings › AI](../screenshots/63-settings-ai.jpg)

- **Google Gemini**, **Groq** or **OpenRouter**: free tiers with your own API key. Press the "Get a free key" button to open the provider's page, paste the key and press **Save**.
- **Other OpenAI-compatible server**: LM Studio or Ollama on your PC; enter its address.
- **On this device**: downloads a model once, then works offline and nothing leaves the device. Small (344 MB), Medium (977 MB), Better (2.6 GB, about 6 GB of memory) or Best (3.7 GB, for devices with 8 GB of memory). Bigger models know more about games but take longer to answer.

### Ask Mirmire

Type a question about setting up or playing, such as "Why won't my PlayStation games start?" or "Where do BIOS files go?", or press one of the suggested ones, then **Ask** (Mirmire 1.6.28 and later).

![Ask Mirmire answering "Where do BIOS files go?", with the note it used and a button to Settings › RetroArch](../screenshots/63b-ask-mirmire.jpg)

- **The answer comes from Mirmire's own notes:** this guide, its troubleshooting notes, each console's facts, the setup steps and what each Settings section holds. Under the answer, **From** lists the notes it used. An answer that isn't from the notes says **Not from Mirmire's notes: it may be wrong.**
- **It knows this device:** its model and memory, your consoles and how many games each has, which emulator plays each, BIOS files that are missing, and the types of your libraries. So it can say that your PlayStation games don't start because the BIOS isn't there.
- **A button takes you there:** when a Settings section fixes it, **Open Settings › …** under the answer opens that section.
- **Without an AI set up,** it shows the notes that match your question instead, up to three, with the same button.
- **What is sent:** with a model on this device, nothing leaves it. With a cloud AI or your own server, Ask Mirmire sends your question, the notes that match and that short list about the device; never the addresses of your libraries, accounts, passwords, keys or file paths.

**While you play** (one screen): turn on **Pal over your games** and allow "Display over other apps" when Android asks. While a game runs, a small 💬 button sits in a corner: drag it wherever it's out of the way (it stays there), and tap it to chat with your pal without leaving the game. Its tips show beside the button for a few seconds without blocking touches. Press **B** or ✕ to close the chat; the pal goes away when you return to Mirmire, and its notification has a **Hide** button. To open the chat from a controller, turn on **Press both sticks to open the chat**: Android only lets apps see controller buttons in another app through Accessibility, so it sends you there to switch on "Mirmire: open Pixel Pal's chat in games". It watches only the two stick clicks, only while the pal is over a game, and can't read the screen or what you type.

**Mirmire is greyed out in Accessibility ("Restricted setting")?** On Android 13 and later, apps installed from an APK instead of an app store can't turn on Accessibility until you allow it. Under the shortcut, Mirmire shows the steps and an **Open Mirmire's app info** button: tap ⋮ in the top corner, choose **Allow restricted settings**, confirm with your PIN or fingerprint, then turn Mirmire on in Accessibility. On some phones the ⋮ menu only appears after you've tried to turn Mirmire on once. Only do this if you installed Mirmire from its [official releases](https://github.com/Mirmire-Launcher/mirmire/releases). Some emulators that take over the controller may not let the shortcut through; tapping 💬 always works. On a handheld with a second screen, keep the pal there instead.

| Welcome back on the Home page | Chat while you play |
|---|---|
| ![Pixel Pal welcomes you back](../screenshots/66-home-welcome.jpg) | ![Chat with Pixel Pal over a game](../screenshots/65-pal-chat.jpg) |

Press **Test** to check it works. Only a game's title and console are sent for hints, plus what you type in a chat and, when you press live translation's button, the text on the screen (never the picture); never your files, accounts or keys. Your key stays on the device and isn't included in backups.

### Live translation

Playing a game that's in Japanese? Turn on **Translate Japanese games** under **Live translation** in **Settings › AI**. Then, in a game that runs in RetroArch, hold **Select** and press **Y** to see what the screen says in your language. Press it again to close.

- **The screen is read on the device,** by a text reader that downloads once (31 MB) when you turn this on. Only the text it finds goes to the AI you chose above, never the picture; with a model on this device, nothing leaves it.
- **Translate into** one of 13 languages: English, Spanish, French, German, Italian, Portuguese, Dutch, Polish, Turkish, Indonesian, Korean, Chinese (Simplified) or Chinese (Traditional). It starts as your device's language when that's on the list.
- **Pause the game while you read** (on by default): the game waits from the press until you close the translation.
- **Where it shows:** in a caption over the game. On a handheld with a second screen, or with a phone or tablet used as one, it goes to **Now playing** instead, with the original text beside it, and nothing covers the game. The last ten of the session stay in a list there; **Close** brings the achievements back, and a bar reopens the list. While notes, a manual or the controls cover Now playing, the caption shows over the game. Turn off **Use the second screen when there is one** to always have it over the game.
- **The button** is Y held with RetroArch's hotkey button, which is Select unless you changed it in **Settings › RetroArch**. With no hotkey button set, Mirmire adds no shortcut: bind RetroArch's own AI service button.
- **What it needs:** a device with a 64-bit ARM processor (nearly every handheld and phone), a controller, and an AI that's set up. The **Small** and **Medium** on-device models can't translate well enough: pick **Better** or **Best**, or a cloud AI. The row under the switch says what's missing.
- **Limits:** translations can be wrong, most of all in games written without kanji. Upright text, as on signs and some title screens, isn't read. Games in standalone emulators aren't covered.
- While a game runs, a **Live translation is ready** notification shows; it keeps Mirmire answering behind the game.
- Turned off, **Delete the text reader** frees the 31 MB, and an AI service you had set up in RetroArch yourself is put back.

---


## Emulators and RetroArch

**Settings › Emulators** shows which app plays each console, sorted by name. **Automatic** picks the best installed option, or you can choose RetroArch with a specific core, or a standalone emulator. Emulators are separate apps. Tap one under **Not installed** to get it:

- **Install** (hakuX, Xendroid Plus, ARMSX2, ARMSX3 and DroidDeck, which aren't on Google Play): Mirmire downloads the right APK from the emulator's official GitHub releases and hands it to Android, which asks you to confirm. The first time, Android asks you to allow Mirmire to install apps; turn on **Allow from this source**, go back and tap **Install** again. ARMSX2 and ARMSX3 get the build that suits your Android version and processor.
- **Get** (everything else): opens the emulator's Google Play page, or its download site when it isn't on Play (for example WatermelonDS and DraStic).

**More emulators from [EmuHub](https://getemuhub.app/).** Each console's emulator list ends with **More from EmuHub**: the emulators in EmuHub's catalog for that console that Mirmire doesn't list itself. One you have installed can be picked straight away (**Installed · select to play** that console with it); for the others, **Get** opens its page on EmuHub. **Use another installed app** picks any other emulator on the device.

**Emulator updates.** At the top of **Settings › Emulators**, **Emulator updates by EmuHub** lists the emulators you have with a newer version out, with **Update** (or **Update all**). An update downloads from the emulator's official release and Android asks you to confirm; one without a download of its own opens its page on EmuHub. **Notify me about updates** checks once a day and sends a notification when there's a newer version; tapping it opens Settings › Emulators.

**Close the emulator when you come back** (Settings › Emulators, off by default): when you return to Mirmire from a game, the emulator is closed, freeing its memory so the next game starts fresh. Quit the game in the emulator first: if you only switch away with Home or recent apps, anything the game hasn't saved is lost.

**Automatic picks** (when you leave a console on Automatic and the app is installed):

| Console | Preferred standalone | RetroArch default core |
|---|---|---|
| PS1 | DuckStation (then ePSXe) | SwanStation (PCSX ReARMed available for low-end) |
| N64 | Mupen64Plus FZ | Mupen64Plus-Next |
| DS | WatermelonDS (then melonDS, DraStic) | melonDS DS |
| Saturn | — | YabaSanshiro (Beetle Saturn for stronger devices) |
| PS2 | ARMSX2 (then AetherSX2) | — |
| Dreamcast | Redream, then Flycast | Flycast |

**Xbox and Xbox 360** play in **hakuX** (Xbox) and **Xendroid Plus** (Xbox 360), both from GitHub. hakuX starts a game only once a games folder is set up inside hakuX itself; until then it opens its own setup. On Snapdragon devices both run better with a custom GPU driver (see [GPU drivers](#gpu-drivers)).

**Java phone games (J2ME)**, the games of 2000s keypad phones, go in a **Java** (or **J2ME**) folder as `.jar` files and play in **AbyssME**, **AbyssME Phone** or **J2ME Loader**. There is no RetroArch core for them on Android.

**Steam** games play in **DroidDeck**, which Mirmire can install for you: Mirmire opens each game in it by its Steam app id. Sign in to Steam inside DroidDeck first. Steam stays in the Emulators list even before you have Steam games, so you can install DroidDeck first.

**PlayStation 2 and 3** play in **ARMSX2** (PS2) and **ARMSX3** or **aPS3e** (PS3). Mirmire installs ARMSX2 and ARMSX3 from GitHub; aPS3e is on Google Play. Each needs its own one-time setup first: a PS2 BIOS for ARMSX2, the PS3 firmware for ARMSX3 and aPS3e. Mirmire then starts disc images directly. These emulators run on 64-bit Android only, and they don't start on an Android emulator (AVD).

![Emulators](../screenshots/11-settings-emulators.jpg)

**RetroArch setup** (Settings › RetroArch):

1. Install RetroArch.
2. Allow file access, so Mirmire can write RetroArch's config and prepare cores.
3. Press **Set up** to download the cores your library needs.
4. **Install cores in RetroArch:** press **Open RetroArch**, choose **Load Core › Install or Restore a Core**, and pick each core. Opened from Mirmire, that list shows the cores Mirmire downloaded. Android lets only RetroArch install its cores, so this step is yours.

Below the steps, each core your library needs has a row with its consoles and a status: **Ready** once RetroArch has started a game with it, **Check** when it's downloaded but no game has started with it yet, **Install** when a game didn't start because RetroArch doesn't have it, or not downloaded yet. Consoles that use a standalone emulator are listed too, so RetroArch can step in for them. Mirmire can't look inside RetroArch, so a core you installed shows **Ready** after its first game. Finishing setup before any core has worked in RetroArch asks once whether to open RetroArch first.

If you press Play before a core is installed, RetroArch can't start the game. Mirmire notices: a notification names the core to install, and the next Play shows the same steps instead of opening RetroArch.

**RetroArch settings.** Mirmire writes these before each launch, combined from three levels: the game's own settings first, then its console's, then all games'.

- **This device:** shows your device and chip, and suggests settings for it. Nothing changes until you press Apply.
- **All games:** aspect ratio, scaling, smoothing, screen effect (LCD grid or CRT scanlines), upscaling, bezel, run-ahead, fast-forward speed, resume where you left off, rewind, hotkeys, menu combo, input polling, touch controls, graphics driver, threaded video, menu style, pop-ups and FPS.
- **Per console:** Mirmire recommends some settings, such as integer scaling and an LCD grid for handhelds, run-ahead for older 2D consoles, FSR upscaling for 3D consoles on a sharp screen, and the N64 and Saturn fixes. You can keep each recommendation, follow all games, or choose your own.
- **Per game:** the settings button on a game's details page.

**Upscaling.** **Upscaling** sharpens a low-resolution game on a high-resolution screen. It replaces the screen effect while it's on, and its shader downloads once.

| Choice | Best for |
|---|---|
| **FSR** | 3D games (PlayStation, N64, PSP, Saturn, DS, Dreamcast). AMD's upscale-and-sharpen filter; light on the GPU. |
| **ScaleFX**, **xBRZ** | 2D pixel art: smooth, rounded edges instead of blocky pixels. |
| **AI · CuNNy** | Anything. A small neural network that upscales 2×. Vulkan only: with the OpenGL driver it uses FSR. |

Mirmire reads your screen's resolution. When it shows a 3D console at 2× or more, on a chip above entry level, FSR is recommended and already on for that console: the Upscaling row lists which ones. A choice for all games replaces those recommendations.

**Bezels.** **Bezel** puts console art around the picture, from The Bezel Project: **The console's**, or **The game's own** (falling back to the console's when a game has none). They download once, for most 8-bit to Dreamcast-era consoles. Bezels use RetroArch's overlay, so they show only while a controller is connected, in place of the touch controls.

### Native ports

More and more games are rebuilt as Android apps of their own (recompilations, decompilations and source ports), which run without an emulator and need your own copy of the game. When one of your console games has a port, its page shows it:

![A game's page offering its native port](../screenshots/76-native-ports.jpg)

- **Play native** starts the game with the port, through the same boot sequence, performance mode, refresh rate and second screen as an emulator. A port that isn't installed shows **Get native port** instead: Mirmire downloads it from the port's GitHub release and Android asks you to confirm, as with emulators. Mirmire checks first that the port suits your device's processor and Android version. When more than one port plays the game, **Get native port** asks **Which port?**: each is listed with the releases it takes, the best for your copy first, and one that can't take your copy last.
- **Your copy.** The first time, Mirmire can put a copy of your game where the port looks for it: for a port that asks you to pick the file, Mirmire shows where your game already is, or puts a copy in **Download/Mirmire/Ports** (in the port's file picker, open the menu ☰, choose this device and follow that path); or it puts it straight into the port's own folder (this needs **All files access**). A zipped game is unzipped. When the port wants a particular release, the page says which, and whether your copy is that release: Mirmire knows the right release of many ports by its checksum, and others by the region in your file's name, such as (USA). It says when your copy is one the port won't take, for example another region, or a 3DS game that's still encrypted.
- **Set up from a computer.** A few ports need a step on a computer first. Before the first play, Mirmire shows the steps and where your game file is. For some of them, [Mirmire Dock](#mirmire-dock) does it for you: choose the game in Dock and **Set up** the port, and Dock builds what the port needs from your copy and sends it to the device. Mirmire then says where it put the files and what to choose in the port.
- **After the first play**, Play on that game uses the port from then on, and **Play with emulator** sits beside it. **Settings › Emulators › Native ports › After you play a game with its port** can instead ask each time, or keep the emulator. The emulator button on the game's page switches back at any time: **Default emulator**, any emulator, or **Native:** a port.
- **Updates** for ports you have show with the emulator updates in Settings › Emulators.
- **Texture packs.** For ports that take them, **More › Texture packs for** *the port* lists packs players have shared (on Thunderstore), with each one's size. **Get** downloads one and puts it where the port takes it: in **Download/Mirmire/Packs** for a port that imports packs itself (then import it there), or straight into the port's own folder (this needs **All files access**). Big packs run to several GB, so Mirmire warns on mobile data, and a download carries on if you leave the page. **Find more** opens the full list.

Turn the whole feature off with **Offer native ports** in the same place. The list of ports comes from the [DroidRecomp](https://github.com/MooPuu/droid-recomp) and [Recompa](https://recompa.app/) catalogs and is refreshed daily, with each port's newest release from GitHub. Before installing a port, Mirmire checks the download against the catalog's checksum and the developer's signature. The **Native ports** plugin browses the list, with the ports for your games first.

### Texture packs

Some emulators can swap a game's textures for sharper, redrawn ones. On a game's details page, **Texture pack** installs a pack you downloaded into the folder that game's emulator reads. Mirmire doesn't download packs: **Find packs** opens a list of where to get them, and each pack has its own terms.

1. Download a pack made for the game.
2. On the game's page, choose **Texture pack › Choose a pack** and pick the ZIP or 7z file. A 7z split into parts (`.7z.001`, `.7z.002`…) is picked all at once. For N64, a ready-made `.hts` or `.htc` cache file works too. RAR isn't supported: unpack it with a file manager and make a ZIP.
3. Mirmire works out which game the pack is for from the pack's folders or name, or from the game's own file. If neither says, it asks for the game's ID, for example `ULUS10041` for PSP, `GZLE01` for GameCube and Wii, `SLUS-21348` for PS2 or the internal name for N64.
4. Turn texture replacement on in the emulator. Mirmire shows the exact setting when the install finishes.

| Emulator | Consoles | Notes |
|---|---|---|
| RetroArch | N64 (Mupen64Plus-Next), PSP (PPSSPP), GameCube and Wii (Dolphin), Dreamcast (Flycast), 3DS (Azahar, Citra) | Turn the option on in Quick Menu › Core Options while the game runs. |
| PPSSPP | PSP | Uses `PSP/TEXTURES` on your storage when PPSSPP's memory stick is there. |
| Dolphin | GameCube, Wii | Needs Mirmire's [shell access](#performance-modes-and-stick-lights-one-time-setup): Dolphin keeps textures in its private folder. |
| AetherSX2 / NetherSX2 | PS2 | Needs shell access too. Packs made for recent PCSX2 versions may not load. |
| Mupen64Plus FZ | N64 | Use its own importer: side menu › Tools › Add Texture Pack. |

Texture packs need **All files access** for Mirmire (Settings › Emulators). Installing a new pack replaces the one Mirmire installed before, and **Remove texture pack** deletes it, so the game goes back to its own textures. Mirmire never overwrites textures it didn't install. If you later switch the game to another emulator, install the pack again for that one.

### Patches: translations and romhacks

A fan translation, romhack or bug fix usually comes as a patch: a small IPS, UPS or BPS file you apply to the game. On a cartridge game's page (NES, SNES, N64, Game Boy, GBA, DS, Mega Drive, Master System, Game Gear, 32X, PC Engine, Neo Geo Pocket, WonderSwan, Atari), **More › Apply a patch** takes one, or a ZIP with one or more in it (Mirmire asks which when there are several), and makes a patched copy that shows as a game of its own, "Game - Patch name", with the original's artwork and details. The original isn't changed.

- **Where the copy goes.** Next to the original: in the same folder of your network library (SMB, WebDAV, FTP or SFTP), so your other devices get it too, with a copy on this device to play straight away; or in the same folder on this device. A library Mirmire can't write to (a RomM server, or a share without write access) gets the copy on this device only, in the download folder, and Mirmire says why.
- **The game doesn't have to be downloaded.** Mirmire reads it from your library, patches it and saves the copy.
- **Checks.** UPS and BPS patches say which ROM they're for, so Mirmire tells you when yours is another release (with both checksums, to find the right one), already has the patch, or when the patch file is damaged, and saves nothing. IPS patches carry no checks: use the release the patch's notes name. A SNES ROM with a 512-byte copier header is patched without it when the patch is for the headerless ROM, as most are.
- Zipped games are patched from the ROM inside, and the copy is saved unzipped. Games up to 256 MB can be patched. Disc games' patches (PPF, xdelta) aren't supported.
- Saves and settings start fresh for the copy; the original keeps its own.

### Cheats

A game that plays in RetroArch has **More › Cheats** on its page when [libretro's cheat database](https://github.com/libretro/libretro-database/tree/master/cht) has codes for it: infinite lives, level select and the like, each with a switch. The ones you switch on apply from the game's next start, with nothing to set in RetroArch's menus. **Turn all off** clears them.

![Cheats](../screenshots/97-cheats.jpg)

- **Downloaded the first time.** A game's codes are fetched when you first open its cheats and kept on the device, so they still apply offline.
- **Made for one release.** Codes are written for one region and revision of a game. Mirmire lists the ones for your copy's region when the database has them, grouped by cheat device (Game Genie, Action Replay, GameShark) when there are several. When it only has codes for another release, it says so: those may do nothing, or crash the game.
- **Long lists** get a **Find a cheat** box.
- **RetroAchievements:** playing with a cheat on turns hardcore mode off for that session.
- **On your other devices too.** Which cheats are on is part of the backup, and with **Keep settings in sync** a device with the same game takes them over, including turning them all off.
- Games in standalone emulators (DuckStation, ARMSX2 and the others) keep using their emulator's own cheats.

### Save states

A game with save states made in RetroArch shows them on its page under **Save states**: the **Resume point** first (where the game was when you last left it), then the rest, newest first. Each has RetroArch's picture of the moment and when it was made. To make one while playing, hold **Select** and press **R1**, or use RetroArch's menu › **Save State**. On a handheld with a second screen, [the controls there](#game-controls-on-the-second-screen) save and load too.

![Save states](../screenshots/100-save-states.jpg)

Choose one to see it large; **Previous** and **Next** move between them.

- **Play from here** starts the game at that moment, even with **Resume where you left off** off. The state becomes the game's resume point.
- **Changed your mind?** The resume point you had is kept as **Resume point before**. Choose it and press **Play from here** to go back. Only the last one is kept.
- **RetroAchievements:** hardcore mode doesn't allow loading states, so **Play from here** turns it off for that session. It's back as it was the next time you press **Play**.
- **Delete** removes the state from this device, after asking. Your in-game saves aren't touched. If save states sync with your storage, it goes from there too, and from your other devices the next time each syncs that game. Deleted while offline, it goes at the next sync. A newer state made in the same slot on another device is kept. Two cases where another device keeps its copy: devices paired over Wi-Fi without shared storage, and games from a [RomM](#romm) library, where that device can also put the state back in RomM.
- **No picture?** States made before RetroArch was saving pictures show the game's artwork, dimmed.
- Each player has their own. Games in standalone emulators keep their states in the emulator.

### Your screenshots

Pictures you take in RetroArch (its menu › **Take Screenshot**) show on the game's page under **Your screenshots**, newest first, each with when it was taken. Choose one to see it large; **Previous** and **Next** move between them.

![Your screenshots](../screenshots/99-your-screenshots.jpg)

- **Share** opens Android's share sheet with that picture. The other app gets a copy of that one picture and nothing else.
- **Use as artwork** makes it the game's screenshot artwork, shown wherever the **Screenshot** artwork type is. Mirmire keeps its own copy, so it stays if you delete the picture, and refreshing the game's info keeps it. **More › Change artwork › Use the original** goes back to the one before.
- **Delete** removes the picture from the device, after asking.
- **All of them:** the [quick menu](#your-list-and-the-quick-menu) has **Screenshots**, which lists every game with pictures, the most recent first. A game's name opens its page.
- The pictures are kept in `Mirmire/retroarch/screenshots` on the device and aren't synced to your storage. Games in standalone emulators keep their screenshots in the emulator.

### Bring over from RetroArch

If you played through RetroArch from another app (ES-DE, Daijishō…), **Bring over from RetroArch** at the top of Settings › RetroArch (and in setup) copies your saves and save states for games in your library, your RetroArch settings (controls, hotkeys, video, audio and menu) and BIOS files into Mirmire's setup. Only new or newer files are copied, and RetroArch's own folders aren't changed. RetroArch keeps its settings in a private folder on some devices; finish the [one-time setup](#performance-modes-and-stick-lights-one-time-setup) and they can come too.

**Default hotkeys** (hold **Select**, then press):

| Button | Action |
|---|---|
| X | RetroArch menu |
| Start | Quit to Mirmire |
| R1 / L1 | Save / load state |
| R2 | Fast-forward |
| Y | [Live translation](#live-translation) (when on) |
| L2 | Rewind (when on) |

Holding **Start** also opens RetroArch's menu.

## BIOS files

**Settings › RetroArch › Check BIOS files** checks every BIOS file the consoles in your library need, for each emulator and RetroArch core. Each file is checked by its MD5 checksum against libretro's list, and marked **Required**, **Recommended** or **Optional**. It shows whether the file is there and good, missing, the wrong version, or sitting in the wrong folder, and names the exact folder it belongs in. Standalone emulators are checked too, such as DuckStation, AetherSX2, Dolphin and Redream. Some emulators keep their files in a private folder that Android doesn't let other apps read; those are marked **Can't check**. Turn on **Show every console** to see consoles you don't have games for yet.

When a console is missing a file its games need, the row at the top says **Games won't start**, and those games' pages show a note that opens the BIOS page.

![BIOS files](../screenshots/48-bios.jpg)

- **BIOS folder:** pick a folder on your storage, like the saves and artwork folders. Files sync both ways: good files there are copied to the device, and good files on the device are uploaded. Left on automatic, Mirmire looks for a `bios`, `system` or `firmware` folder in your libraries.
- **Sync BIOS files from storage** brings new files over on every library sync. Files are recognised by checksum, so `SCPH-5501.BIN` is saved as `scph5501.bin`, where RetroArch expects it.

## GPU drivers

On Snapdragon phones and handhelds, newer GPU drivers often make demanding emulators faster and fix glitches. **Settings › Emulators › GPU drivers** shows your GPU (for example **Adreno 650**), which installed emulators can load a custom driver (hakuX, Xendroid Plus, ARMSX2, ARMSX3, aPS3e, DroidDeck, Eden, Citron, Sudachi, Dolphin and Vita3K), and **Find drivers for Adreno 6xx** (or 7xx, 8xx, matching your device), which checks the latest releases from [StevenMXZ](https://github.com/StevenMXZ/Adreno-Tools-Drivers) and [K11MCH1](https://github.com/K11MCH1/AdrenoToolsDrivers) and marks one **Suggested**. Tap one to download it. Custom drivers only exist for Adreno 6xx to 8xx, so on other GPUs (Mali, Xclipse, PowerVR or older Adreno) the section explains that emulators use the device's own driver.

To use it, keep the `.zip` as it is, open the emulator's GPU driver settings (hakuX: **Settings › GPU driver › Add a driver**; Xendroid Plus: **Custom GPU Drivers › Import ZIP**; ARMSX2 and ARMSX3: **Settings › Renderer**, choose **Vulkan**, then **Import .zip**; aPS3e: its custom driver option; Eden, Citron and Sudachi: **GPU driver manager › Install**), pick the file, make it the active driver and restart the game. If a game looks wrong, switch back to the system driver. Drivers only load inside the emulator; nothing on your device is changed.

## Performance modes and stick lights: one-time setup

Android only lets an app change performance modes, stick lights and a few device settings with **Wireless debugging** access. Mirmire sets this up once, on the device itself, with no computer or other app:

1. **Turn on Developer options:** in About, tap Build number 7 times.
2. **Connect to Wi-Fi.** Wireless debugging needs a Wi-Fi network, not the internet.
3. **Pair Mirmire:** press **Start pairing**, turn Wireless debugging on, tick **Always allow on this network**, tap **Pair device with pairing code**, then type the code into Mirmire's notification.

You'll find the steps in **Settings › Emulators › Performance modes**, **Settings › Device** and during setup. After pairing, Mirmire reconnects by itself whenever you're on Wi-Fi, restarts included. Already use **Shizuku**? Start it and Mirmire uses it instead. Android 10 and older need Shizuku.

---


## Tools

**Settings › Tools** shows how busy the device is, and frees up memory and space.

- **Right now:** live readings for the **Processor**, **Graphics**, **Memory**, **Storage**, **Temperature** (processor, graphics and battery) and **Battery**. Android only shows the processor and graphics load, and the chip temperatures, to apps with shell access: until the [one-time setup](#performance-modes-and-stick-lights-one-time-setup) is done, those say **Needs shell access** and the processor's speed stands in.
- **Free up:** **Close background apps** ends the apps open behind Mirmire to free memory (a game left running in one loses what it hasn't saved). **Clear temporary files** removes web data, downloaded manuals and installers. **Clear artwork cache** removes box art and screenshots, which download again. With shell access, **Clear every app's cache** does it for every app on the device; shader caches rebuild, so games may stutter at first, and saves and settings are kept.
- **Fan** (on devices with a fan setting): **Fan profile** is the same setting as the device's own fan control: **Off**, **Quiet**, **Smart** or **Sport**. Changing it needs shell access.

Widget plugins can show the same readings, such as **Vitals** from the [plugin catalog](https://mirmire-launcher.github.io/mirmire/catalog.html), and select it to open Settings › Tools.

## Device report

**Settings › Device** starts with a **Device report**: the device's name and maker, Android version, chip (SoC), memory, graphics, screen and its performance tier. Under it, **Recommended settings** lists the RetroArch settings that suit this device, each with the reason, and **Apply** sets them all. They're worked out from the chip, memory and screen. With a Gemini key in [Settings › AI](#ai), **Refresh from web** asks Gemini (with Google Search) for advice on this device and shows its sources (without a key, **Set up Gemini** opens Settings › AI); **Use built-in** goes back to Mirmire's own. **Open RetroArch settings** goes to [Emulators and RetroArch](#emulators-and-retroarch).

## Library cleanup

Big libraries often have several versions of each game. **Settings › Library › Cleanup:**

![Library cleanup](../screenshots/45-library-cleanup.jpg)

- **One version of each game** shows one copy per game, picked by your **Preferred regions** in order (a World release counts as your first choice), then the latest revision, preferring clean dumps over bad, hacked or translated ones. A game only released elsewhere shows its best version. Games you've played, pinned or favorited always show.
- **Hide betas, demos and prototypes.**
- **Check games against No-Intro:** games are checked against the No-Intro list (from libretro-database) when they're downloaded or already on the device. **Check all** reads the rest from your storage. Disc-based consoles aren't covered. A game's page shows **Verified dump**, **Bad or modified dump** or **Not in No-Intro list**.

The filter button above the games list switches between **Cleaned up**, **Everything** (hidden versions too) and **Didn't pass check**.

| ![Preferred regions](../screenshots/46-preferred-regions.jpg) | ![Didn't pass check filter](../screenshots/42-library-filter.jpg) |
|---|---|

![Not in No-Intro list on a game's page](../screenshots/43-game-check.jpg)

## Artwork

**Settings › Artwork** picks the source:

| Source | Notes |
|---|---|
| Auto | The best available for each game |
| Libretro | Box art, screenshots and title screens. No account needed |
| ScreenScraper | Adds 3D boxes, cartridges, the spines and backs of boxes, fan art, videos and descriptions. A free account raises the daily limit |
| RetroAchievements | Uses RetroAchievements images |

Artwork already on your storage, in an ES-DE `downloaded_media` or `media` folder, is used first and kept on the device once loaded. Next, Mirmire uses artwork other frontends downloaded on this device: ES-DE's `downloaded_media` and gamelists, RetroArch's thumbnails and LaunchBox's images (when LaunchBox's folder is on normal storage, not inside the app). Nothing is copied or changed. Daijishō keeps its artwork inside the app, where Mirmire can't read it. Online lookups only run when you press **Find missing artwork online**.

**Your own pictures.** On a game's page, **More › Change artwork** shows its box art, 3D box, mix image, screenshot, title screen, cartridge and fan art. **Choose a picture** takes one from the device, and **Use the original** puts back what was there. Your picture stays when the game's info is refreshed or the library is scanned, and it's in your backups. When you have an artwork folder it's saved there too, and the picture it replaces is set aside.

## Storage

**Settings › Storage:**

- download only on Wi-Fi or Ethernet;
- download small games automatically;
- free up space automatically by removing large games you haven't played for a while (saves and pinned games are kept);
- free up space now.

To push games from the local game folder **up** to a network library when they're missing there, use **Settings › Library › Upload local games to storage** (same Wi‑Fi / Ethernet rule as downloads).

## Pack for a trip

**Settings › Storage › Pack for a trip** gets games ready to play offline. Pick favorites, recently played, games already on the device or whole consoles. Mirmire downloads them, keeps them from being removed to free space, and syncs their saves, states and BIOS files. While you're away, games start without waiting for your storage. When a network is back, saves, settings and "last played" sync straight away. **Back home: unpack** lets free-up-space remove them again.

![Pack for a trip](../screenshots/49-pack-trip.jpg)

---


## Save sync

**Settings › Sync & backup › Save files on your storage.** With sync on, your in-game saves upload to `Saves/<console>/` on your storage when you come back to Mirmire, and save states to `Saves/<console>/states/`. For games from a [RomM](#romm) library, they're stored as that game's saves and states in RomM. Before you play, newer saves and states on the storage are downloaded. Earlier versions of saves are kept, so you can go back to one.

**Earlier saves.** Each time a newer save replaces the one on your storage, the replaced one is kept: the last five for each game. On a game's page, **More › Earlier saves** lists them, latest first, with when each was replaced and, for ones kept from now on, on which device. Pick one and press **Restore it** to make it the game's save again, on your storage and on this device; your other devices take it at their next sync. The save you had is kept as an earlier save first, so you can go back the same way. Anything you played on this device since the last sync is uploaded before the restore. Close the game in RetroArch first, or it may write its own save over the restored one. A game with a **Which save should Mirmire keep?** question waiting needs that answered first. Save states are listed only where **Keep both** set one aside. For [RomM](#romm) games the earlier saves are the ones kept on this device.

![Earlier saves](../screenshots/98-earlier-saves.jpg)

**Sync favorites with your storage** (same page) keeps each player's favorites and **Keep on device** pins in `Mirmire/collections.json` on your storage, so every device shows the same favorites. If you change favorites on two devices while one is offline, both changes are kept: each game's favorite and pin keep whichever change was made last, and removing a favorite on one device removes it on the others too.

**Played on two devices before syncing?** If a game's save or save state changed on this device *and* on your storage (or a paired device) since they last matched, Mirmire never overwrites either one. The next time you open or play that game it asks **Which save should Mirmire keep?**, showing each side's device, when it was saved and how long it was played:

- **Keep this device's save** or **Keep *the other device's* save**: the one you pick is used everywhere.
- **Keep both**: plays the newer one and keeps the other as a copy: a version (`vN`) in the game's saves folder on your storage, or, for a paired device, in RetroArch's `.conflict-copies` folder.
- **Decide later** (or **B**) leaves both copies untouched and asks again next time.

Uploads in the background, such as when the screen turns off, never ask: they keep the question for the next time you open the game.

### Syncthing

If you already use [Syncthing](https://syncthing.net) (Syncthing-Fork, BasicSync or the original app), your saves can sync through it, straight between your devices with no NAS. Open **Settings › Sync & backup**, turn on **Sync saves with your remote storage**, then under **Syncthing** turn on **Sync saves through Syncthing** and choose the **Syncthing folder** your saves should go to. Paste Syncthing's API key, found in its settings, to pick from its shared folders and see whether the folder is up to date. Without a key, you can pick the folder yourself.

![Syncthing](../screenshots/71-syncthing.jpg)

Saves and states use the same layout and earlier versions as other save storage. Mirmire waits while Syncthing is still bringing this game's files over, and asks it to rescan after a save. When Syncthing finds the same save changed on two devices, its conflict copy turns into the usual **Which save should Mirmire keep?** question, naming the other device. Syncthing's leftover conflict files are then tidied up.

## Continue on another device

When another of your devices played a game more recently, the home screen offers **Continue**: the game opens here with that device's save and save state, so with **Resume where you left off** on you're right where you stopped.

![Continue on another device](../screenshots/47-continue.jpg)

- **Devices that use the same library storage** need no setup: they share saves, states and "last played" through it.
- **Devices without shared storage** (for example, games in a folder on each device) pair once over Wi-Fi in **Settings › Sync & backup › Continue on another device**: press **Pair** next to the other device, check that both screens show the same 6-digit code, and accept on the other device. Both devices need the latest Mirmire: each connection between them now has keys of its own, which older versions don't make, and a device on an older one is asked to update. The same goes for a phone, tablet or TV box used as a second screen, which pairs once more after the update. Paired devices swap newer saves and states, encrypted, whenever Mirmire is open on both on the same Wi-Fi. A replaced copy is kept in `Mirmire/retroarch/.peer-backup/`.


**Upload when the screen turns off** (on by default): press power in the middle of a game and its saves and save states upload a few seconds later, and your other devices are told what you were playing so they offer **Continue**. RetroArch writes in-game saves when it pauses. To pick up at the exact moment, save a state first with the hotkey + R1.

**Play together:** with a paired device on the same Wi-Fi, a downloaded game's page shows **Play together**. The other device gets an invite. When it's accepted, the game starts on your device and RetroArch begins hosting. The other device opens the same game with your address filled in; there, open RetroArch's menu (hotkey + X), go back once and choose **Netplay › Connect to Netplay Host**; a notification keeps the steps at hand. RetroArch doesn't let other apps make it join a game, so that last step stays manual. A game the other device doesn't have is downloaded from its library first, or copied from yours when it isn't in one or that library can't be reached, and removed there again when you stop.

RetroArch's stable version (1.22.2) takes no commands from other apps on Android, so Mirmire presses its key for hosting, which needs [shell access](#performance-modes-and-stick-lights-one-time-setup). Without it, a notification says how to start hosting yourself in RetroArch's menu (**Netplay › Host › Start Netplay Host**), and the other device waits for that. Someone with a paired device can also ask to join the game you're already playing: a notification over the game asks you, and says to save first, because RetroArch starts the game again to host it.

**Both devices need the same version of RetroArch and the same build of the game's core.** Mirmire warns you when the RetroArch versions are too far apart to be sure of a connection. If you're connected but the two screens don't show the same thing, update the core on both devices: in RetroArch, **Main Menu › Online Updater › Update Installed Cores**. Joining leaves your own save and resume point as they were.

## Copy to another device

A new handheld can start as a twin of the one you already use. A copy takes everything Mirmire has on one device to another: your library, settings, themes, play history, artwork, saves, the games in Mirmire's folders, the files set out for native ports, and the passwords and keys you've entered for your libraries, RetroAchievements and other services. When it's done, Mirmire restarts on the receiving device, ready to play. It needs Mirmire 1.6.19 or later on both.

1. On the device to copy **from**, open **Settings › Sync & backup › Copy this device to another** and press **Send**.
2. On the device to copy **to**, open **Settings › Sync & backup › Make this device a copy of another** and press **Receive**. On a device that is new, the same thing is **Copy from another device** on the first setup screen.
3. On the sending device, press **Copy to it** next to the other device.
4. Both screens show a six-digit code. Go on only if they are the same: **They match: copy** on the sender, **They match: replace this device** on the receiver.

**Wi-Fi or a cable.** Over Wi-Fi, put both devices on the same network. Or join the two with a USB-C cable that carries data: Android asks on each device whether Mirmire may use it, so say yes on both, and the other device is then listed **By cable**. A cable needs no network. When both are there, the cable is used. If a device is never listed by cable, the cable may only charge, or one phone's USB mode may need setting to **File transfer** in Android's USB notification. Over a cable, one device charges the other, so start with both well charged.

**Checked before it starts.** The receiving device checks that its Mirmire is new enough for the copy, that it has **All files access**, that there is room for everything on each storage, and that its battery is above 20% or charging. What isn't right is listed first, and the button reads **Can't copy yet** until it is.

**While it runs**, both screens show the copy moving from one device to the other, with how much is done, the speed and the time left. The screen stays on. A tune plays; press **Music on** to turn it off. **Stop** ends the copy. A copy that was stopped or cut off carries on where it left off the next time: games and saves already across aren't sent again.

**What it replaces.** On the receiving device, Mirmire's library, settings, themes, play history and sign-ins are replaced with the other device's and can't be brought back. Games and saves there with the same name as one in the copy are replaced too; other files stay. Nothing changes on the sending device. If you might want the receiving device's setup again, make a [backup](#backups) of it first.

**Afterwards.** The emulators are apps of their own, which Android doesn't let Mirmire copy: install them on the new device as you did on the other. Android also gives access to a games folder on each device separately, so Mirmire may ask you to choose each folder once; the picker opens on it, so it is only **Use this folder**.

Everything sent is encrypted with a key the two devices agree on for that copy, which is what the code confirms. Passwords and keys are stored on the receiving device under its own key.

## Play on another device

A game a small handheld can't run can still be played on it, from a stronger device that runs it. The stronger device shows its screen and plays its sound on the other, which is its controller. Both need Mirmire 1.6.20 or later and the same Wi-Fi.

1. On the device with the games, open **Settings › Sync & backup › Let another device play this one's games** and press **Offer**. Android asks for the microphone permission, which is how the games' sound is sent (the microphone itself isn't used), and then whether Mirmire may share the screen. Without the permission the picture still goes, without sound.
2. On the device to play on, open **Settings › Sync & backup › Play another device's games here**, press **Find**, and choose the other device.
3. The first time, both screens show a six-digit code. Go on only if they are the same: **They match** on the device you play on, **They match, allow** on the other. After that the two connect without asking.

You then see the other device's screen and use it as if you held it: start a game from its Mirmire and play. One device can play at a time.

**The controller needs shell access on the device with the games** (Wireless debugging or Shizuku, set up in **Settings › Performance**). With it, your buttons, sticks and triggers arrive there as a controller of its own, which emulators see like any other. Without it the picture and sound still come across, and both screens say the controller isn't reaching it.

**Stopping.** Every button goes to the other device, so to leave, hold **Start** and **Select** together for a second, or touch the screen and press **Stop**, or use Android's back. On the device with the games, **Stop** in the same Settings row or in its notification ends the offer.

**Keeping the delay low.** The picture is sent the moment it is drawn and is dropped rather than shown late, so the delay is mostly the network's. 5 GHz Wi-Fi with both devices near the router is best. Touch the screen while playing to see how far behind the picture is and how many frames a second arrive.

Everything sent is encrypted with a key the two devices agreed on when the codes matched. **Forget** in Settings on the device with the games takes that back, and devices then have to be allowed again.

## Mirmire Dock

[Mirmire Dock](https://github.com/Mirmire-Launcher/mirmire-dock) is Mirmire's companion for macOS, Windows and Linux, free and in beta. It shows your library on your computer and looks after your handhelds from there. It needs Mirmire 1.6.15 or later on the handheld; with 1.6.13 or 1.6.14 it pairs but can do less.

![Mirmire Dock's library on a computer](../screenshots/120-dock-library.jpg)

**Pairing:** keep Mirmire open on the handheld, on the same Wi-Fi as the computer. In Dock, choose **Pair a Device…** and pick the handheld. Mirmire asks **Pair with** the computer, shows a six-digit code and lists what Dock will be able to do there. Accept only if Dock shows the same code. Dock can then, while Mirmire is open:

- see your games, copy more onto the handheld, and remove the ones it copied;
- copy your saves and screenshots, sync saves and BIOS files, and choose which save to keep when two differ;
- change some of Mirmire's and RetroArch's settings;
- see how busy the handheld is, clear caches and close apps;
- back up the handheld's settings;
- build a native port that needs a computer, such as A Link Between Screens, from your own copy, and send it with the game to the handheld (Mirmire 1.6.17 or later);
- keep a full copy of the handheld and put it on that handheld or another (Mirmire 1.6.19 or later, Dock 0.9.0-beta3 or later).

Anything that replaces what's on the handheld asks there first: restoring a backup, and installing a newer Mirmire or an emulator from EmuHub, which Android asks you to confirm with **Update**. The computer is listed under **Settings › Sync & backup › Continue on another device** as a computer with Mirmire Dock; **Forget** unpairs it.

**On the handheld**, what Dock sends (games copied over, a backup restored, a port's files) shows as a copy between devices does: the computer and the handheld with the files crossing, and how much is done. **Hide** puts it away while it carries on.

**Full copies:** Dock's **Full Copies** page keeps a whole device on the computer: everything [Copy to another device](#copy-to-another-device) takes, passwords and keys included. **Copy a Device** makes one, and Mirmire asks on the handheld first, as the copy hands over every password and key. Copying the same device again only fetches what changed. **Put on a Device…** puts a kept copy on that device or another paired one; it replaces Mirmire there, which Dock warns about and Mirmire asks about on the handheld before anything changes. Keep Mirmire open on the handheld until it is done.

**A new handheld:** in Dock, **Pair a Device…** › **Set Up a New Device…** shows a code to scan for Mirmire's download, or installs Mirmire over a USB cable, with USB debugging turned on in Android's developer options.

## Backups

**Settings › Sync & backup › Backups** saves Mirmire's setup, and what you've built up in it, to your storage:

- **Setup:** settings, libraries (without passwords), emulator choices and emulators you added by hand, RetroArch settings, stick-light colors, imported themes, icon packs and widget plugins, your Home page widgets (widgets from other apps are left out), and switches such as Syncthing, the second screen, refresh rates and boot sequences.
- **Your play:** favorites, play history and play sessions, play status, collections, your notes for each game and which cheats are on.
- **Players:** each player with their own history and limits, and the parental rules.
- **Plugins and AI:** plugin settings and the AI setup, and Home Assistant's address and actions.
- **Big themes and icon packs** (over 40 MB, such as Homestead) are kept once in a `packs` folder beside the backups instead of in every one, and restored from there. If one can't be brought back, the restore says which, so you can get it from the store again.
- **Small extras:** the Home wallpaper and your own boot clips, when they're small enough to send with every backup.
 Pick the **Backups folder** like the saves folder (automatic: `Mirmire/backups` in your first network library).

![Backups](../screenshots/52-backups.jpg)

- **Back up automatically:** once a day; the newest 10 backups of each device are kept.
- **Restore a backup:** from this device or any other. Play history, players and collections are added to what the device has, never swapped for it. When it finishes, Mirmire lists what to enter again, because those are never in a backup: library passwords, the RetroAchievements and ScreenScraper sign-ins, AI keys, the Syncthing API key, the Home Assistant token, the Discord webhook, the parent PIN and players' PINs, and plugin sign-ins. A plugin this device didn't have that uses the internet or your servers comes back switched off, and the restore says which: turn it on in **Settings › Plugins** once you've seen what it may do. Setup shows the same list under **Restore a backup**.
- **Games that aren't listed yet:** on a new device, or while a library still waits for its password, favorites, history and choices for those games are kept and put back after the next library scan.
- **Older versions:** a device on an older Mirmire restores the parts it knows and ignores the rest, so update both devices for a full restore.
- **Include RetroArch's own settings** (on by default): also backs up `retroarch.cfg` and the core options, overrides and remaps in RetroArch's config folder. Anything tied to one device is left out: folder paths, video and audio drivers, controller button numbers and screen size. RetroArch's sign-in isn't included either. Restoring merges these into the device's own RetroArch setup. Settings sync doesn't change RetroArch's files; they only come back when you restore a backup.
- **Keep settings in sync:** changes back up a minute later, and Mirmire applies newer settings from your other devices when it opens. New themes and icon packs come over too, but not widget plugins, because they run code: restore a backup to bring those back, and Mirmire asks first. Each setting is merged on its own, so a change on one device doesn't undo a different change made on another. Screen orientation, menu style and sizes stay per device.

Passwords, keys, tokens and PINs are never backed up. That includes a plugin's own sign-in.

---


## Themes and layout

- **Themes:** choose a theme (including **Green**, **Blue**, **Neon**, **Pearl** and **Sky Console**, styled after handheld and console menus) and, under **Theme add-ons**, a console icon pack that works with any theme. **Available themes** and **Available add-ons** list what the [themes catalog](https://github.com/Mirmire-Launcher/mirmire-themes) has that you don't: **Install** shows its screenshots and what it is, and **Install** there downloads, checks and selects it. A theme made to go with a Big Picture plugin, such as **Frost** with the Frost Big Picture, asks about it before anything is downloaded: **Get both** installs and uses both, and **Just the theme** keeps your Big Picture. **Homestead** also turns its music on when you first install it (**Settings › Look** turns it off) and asks for your city, so its farm has your weather. **Paper Tiger** turns its music on too, and its menu is a ticket machine: Home is the machine's front, with a button for every page, and the ticket beside it shows the selected game or console (**A** on it resumes the game, **Y** opens its details). **Seaglass** turns its music on as well, and its Home is a boardwalk: the game you're continuing on a card, with a house for every console beside it. The sound of the shore plays under its music, and **Settings › Look › Ocean volume** sets how loud. Glass themes like Frost make cards, tiles and popups see-through, and popups blur the screen behind them on Android 12 and later. Mirmire's own special themes, Homestead, Paper Tiger and Seaglass, are listed with them but aren't open source. **Iconic** and **Console Icon Pack** are there too; their art is downloaded from their authors on your device, not from the catalog. **Add a theme ZIP** and **Add an icon pack ZIP** take one from the device, and what you added can be removed on the same page. Removing a theme whose Big Picture you also have asks whether that should go too: **Just the theme** or **Remove both**. Closing the question removes neither.
- **Look:** what styles the theme you chose: accent color, corners, animations, background (theme wallpaper, gradient, solid color, your own photo or video), and navigation sounds and music.
- **Layout:** **Text and icon size** (80–150%, like Android's display size: menus, dialogs and widgets all follow it), screen orientation, **Keep the screen on** (off, while charging, or always, while Mirmire is open), top bar or side menu (the side menu scrolls when it has more buttons than fit), consoles view, console tiles or icons only (with icon size), games view, card size, artwork type, what's shown on cards, and video previews.

Making your own theme, icon pack, widget plugin or Big Picture: try **[Theme Studio](https://mirmire-launcher.github.io/mirmire/theme-maker/)** in your browser, and see [Make your own themes and icon packs](CREATING.md) and [Make plugins](PLUGINS.md). The file format is in [THEMES.md](THEMES.md). Share a theme or an icon pack with everyone in [mirmire-themes](https://github.com/Mirmire-Launcher/mirmire-themes), and a plugin in [mirmire-plugins](https://github.com/Mirmire-Launcher/mirmire-plugins).

## Profiles

**Settings › Profiles** (or **Who's playing?** during setup) adds a player for each person. Each has their own favorites, recently played, play time, saves and save states. Switch with the player button next to Search.

| ![Profiles](../screenshots/51-profiles.jpg) | ![Content filter](../screenshots/50-profile-filter.jpg) |
|---|---|

- **Name, color and avatar:** choose from bold colors (navy, vibrant red…) or softer ones, and an avatar made with [DiceBear](https://www.dicebear.com) in one of 12 styles (Adventurer, Avataaars, Personas, Miniavs, Open Peeps, Toon Head, Big Ears, Lorelei, Critters, Clay, Voxel Art and Voxel Bot), with **Shuffle** for more faces. Each style's artist and license are shown under the faces and in **Settings › System**. Each face is made from a random code, so nothing about the player is sent; it needs the internet the first time it's shown. Without one, the player's initial shows on their color.
- **PIN:** asked when switching to that player.
- **Content filter** (for a child's profile): only the consoles you allow, without the genres you hide. A filtered player can't see hidden games and needs a parent's PIN to open Settings, so set a PIN on your own profile.

RetroAchievements uses one account for every player.

## Parental controls

**Settings › Parental controls** turns a player into a **Child profile** with age ratings, allowed games and play time limits, all kept behind a **Parent PIN**.

| ![Parental controls](../screenshots/67-parental.jpg) | ![Daily play time for a child](../screenshots/68-parental-time.jpg) |
|---|---|

- **Set a parent PIN** first. It's asked to change these settings, open Settings, or leave a child's profile, and it's entered with the D-pad or touch.
- **Highest age rating:** a child sees only games rated up to that age. Ratings come from ScreenScraper (ESRB, PEGI and CERO), from RomM's game details, and from LaunchBox if you choose **Read ratings from LaunchBox**. Where boards disagree, the strictest wins.
- **Games without a rating** can be allowed, or blocked until you allow them one by one.
- **Allowed** and blocked games override the rating, and **Set a game's age rating** fixes a rating that's missing or wrong.
- **Play time:** no limit, the same limit every day, or different limits on some days. Mirmire warns before time runs out, and a game that's already running is never closed.

A game the child can't play is hidden. If they reach it anyway, Mirmire explains why. A parent can press **Ask a grown-up**, enter the PIN, and allow the game or add 15, 30 or 60 more minutes today.

## Home Assistant

**Settings › Home Assistant** lets your home react to what you play: dim the lights when a game starts on the TV, or run a scene when you stop.

![Home Assistant](../screenshots/69-home-assistant.jpg)

1. Enter your Home Assistant **Address** and a **Long-lived access token** (in Home Assistant, open your profile › **Security**), then press **Save & test**.
2. Add actions for **game started**, **game stopped**, **TV dock on or off**, **idle**, or **back from idle**. Each one can **Fire event** (`mirmire_game_started` and so on) or **Call service**, like `light.turn_on` or `script.movie_mode`. Use **Pick from Home Assistant** to choose one.
3. Optional JSON data can use `{game}`, `{console}`, `{device}` and `{playtime_minutes}`. **Only when on TV dock** skips the action on the handheld screen.

**Test now** runs an action straight away, and each action shows how its last run went. The token is stored encrypted and never backed up.

## Stick lights

On Retroid and AYN handhelds with lights around the analog sticks (Retroid Pocket 5, 6 and Mini, AYN Odin 2, Odin 2 Portal, Odin 3 and Thor), Mirmire can set their color. Open **Settings › Device**. This section only appears on those devices, and its light options only once Mirmire has found the lights.

![Stick lights](../screenshots/36-device-lights.jpg)

**It needs the [one-time setup](#performance-modes-and-stick-lights-one-time-setup)**, the same as performance modes (or Shizuku). Mirmire then checks which light settings your device has.

**In Mirmire**, the lights can:

- **Device setting:** stay as set in your device's own settings;
- **Theme color:** follow the theme. Some themes have their own light colors (Cyberpunk, Comic, Insert Coin, and the Console themes: green for Green Console, the Retroid's own blue for Blue Console, red and blue for Neon Console); otherwise the lights use your accent color;
- **Battery level:** go from green when full, through yellow, to red when low;
- **Off:** stay off while Mirmire is open.

**While playing**, a game can start with:

- **Same as Mirmire:** the light doesn't change;
- **Console color:** for example red for NES, blue for Genesis, blue and green for N64;
- **Game's cover art:** the main colors of the game's box art, one per stick;
- **Performance mode:** green for battery saver, the theme's color for standard, red-orange for performance;
- **Off:** the lights turn off when the game starts.

| Console colors | A console's color |
|---|---|
| ![Console colors](../screenshots/37-console-colors.jpg) | ![Console color picker](../screenshots/38-console-color-picker.jpg) |

With **Console color** or **Game's cover art**, you can change any console's color in the list below. To give one game its own color, press the light button on its details page.

![Game light](../screenshots/39-game-light.jpg)

**Brightness** sets how bright the lights are. Mirmire saves your device's own light settings before its first change. **Put back my device's lights**, or setting both options back to the device's own, restores them.

Good to know:

- Lighting effects in your device's settings, such as breathing or rainbow, replace Mirmire's colors. Set the effect to solid there.
- Mirmire sets the color when you switch themes, when the battery level changes and when a game starts. It doesn't run during a game, so the light stays the same until you come back.
- Lights that react to sound aren't supported: they'd need Mirmire running and recording audio during games.

## Home screen widget

This is Mirmire's widget for your phone's own home screen (for widgets inside Mirmire, see [Home page and widgets](#home-page-and-widgets)). On a phone with its own launcher, add the **Mirmire: Continue** widget from your launcher's widget list, or from **Settings › System › Add widget to home screen**. It shows your last game with its play time and the four before it; tap one to open it.

---


## Updates

**Settings › System › App updates** shows your version and checks this repository for a newer one. When there is one, press **Download**, then **Install**. The first time, Android asks you to allow Mirmire to install apps. **Check automatically** (on by default) checks once a day; nothing downloads until you choose to.

## Android settings

**Settings › System › Android settings** opens the device's own settings, handy when Mirmire is your home screen: **Wi-Fi**, **Bluetooth**, **Display**, **Sound**, **Battery** and **Apps**.

## Troubleshooting

**A game says the emulator isn't installed.** Install it from Settings › Emulators (**Install** or **Get** beside it), or choose another emulator for that console.

**Install does nothing, or opens Android's Install unknown apps screen.** Mirmire needs permission to install apps once: turn on **Allow from this source** for Mirmire, go back and tap **Install** again.

**RetroArch says the core is missing, or a game stays on a black screen.** The console's core probably isn't installed in RetroArch. Open RetroArch, choose **Load Core › Install or Restore a Core**, and pick the core Mirmire named. Mirmire also tells you this with a notification after a launch that didn't start.

**A texture pack doesn't show in the game.** Turn texture replacement on in the emulator (the setting Mirmire showed after installing, also on the game's **Texture pack** screen), then restart the game. Check that the game still plays in the emulator the pack was installed for.

**A game shows a black screen in RetroArch with its core installed.** Switch **Graphics driver** to OpenGL in Settings › RetroArch, or turn off the screen effect or upscaling for that console.

**N64 controls don't respond.** Keep the recommended **Input polling: Early** for N64.

**Saturn crashes when quitting.** Keep **Resume where you left off** off for Saturn, as recommended.

**My library doesn't find the server.** Enter the address yourself, check the share or folder name, and make sure the device is on the same network.

**An update won't install ("signed with a different key").** That copy of Mirmire came from somewhere else. Uninstall it, then install the release APK. Your library will need to be added again.

**The stick lights don't change.** Check that the one-time setup is done (or Shizuku is running and allowed) in Settings › Device, and that the lighting effect in your device's settings is set to solid. If Mirmire says no light settings were found, turn the stick lights on once in your device's settings, then press **Check again**.

**The Retroid's own screen goes dark with the Dual Screen add-on.** Finish the [one-time setup](#performance-modes-and-stick-lights-one-time-setup) so Mirmire can keep it on, or turn off **Turn off handheld console's screen** in Retroid's Video Output settings.

**An Xbox game opens hakuX's setup instead.** Set up a games folder inside hakuX once; after that, Mirmire's games start directly.

**A game doesn't start: "BIOS".** Check **Settings › RetroArch › BIOS files** for that console.

**A game is missing from the list.** Library cleanup may show another version instead: switch the filter above the games list to **Everything**.

**Start over.** Settings › System › Reset settings resets each area on its own. Your libraries, downloaded games, saves and artwork are kept.

---

<sub><b>Legal.</b> Mirmire is a launcher only. It doesn't include or provide any games, ROMs or BIOS files: use it with games you own and have the right to play. Games appear in the screenshots for illustration only. DOOM is a registered trademark of id Software LLC, a ZeniMax Media company. Nintendo, Super Nintendo, Game Boy, Nintendo 64, SEGA, Mega Drive, Genesis, PlayStation, Xbox, Steam, RetroArch, and all other game titles, console names and trademarks belong to their respective owners. Game artwork comes from ScreenScraper and the Libretro thumbnail project and belongs to its respective owners. Mirmire is an independent project and isn't affiliated with or endorsed by any of these companies.</sub>
