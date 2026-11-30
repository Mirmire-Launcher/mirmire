# A Big Picture for Mirmire, in Godot

A Godot 4 project that is a Mirmire Big Picture: your games as a row of covers standing in 3D. It's a starting point: keep the `addons/mirmire_bridge` folder, replace the scene with your own.

It is the Godot counterpart of [`../bigpicture-app`](../bigpicture-app) and follows [Make a Big Picture app](../../docs/BRIDGE.md).

## What's in it

| File | What it is |
|---|---|
| `addons/mirmire_bridge/mirmire.gd` | The **Mirmire** autoload: the library, pictures, and asking Mirmire to start a game or open a screen. All of the bridge, in GDScript; no Android plugin to build. |
| `addons/mirmire_bridge/plugin.gd` | Adds the manifest entries Mirmire looks for when you export for Android. |
| `main.tscn`, `main.gd` | The example scene: a row of covers. Left and Right move, A plays, Y opens Mirmire's Settings, B leaves; by touch, tap a side to move and the middle to play, with buttons for Settings and Leave. Replace it. |
| `export_presets.cfg` | An Android preset with Gradle build on, which the manifest entries need. |

## Using the bridge

```gdscript
func _ready() -> void:
    Mirmire.loaded.connect(_on_loaded)     # now, and again each time the app comes back from a game
    _on_loaded()

func _on_loaded() -> void:
    for game in Mirmire.games:             # { id, title, system, local, favorite, year, genre, art, ... }
        print(game.title, " on ", Mirmire.system_of(game).get("name", ""))

var cover: Texture2D = Mirmire.picture(game.art)   # also system.icon, Mirmire.logo; null when there is none
Mirmire.play(game.id)        # Mirmire starts it and opens this app again afterwards
Mirmire.open("settings")     # or achievements, widgets, all, recent, favorites, apps
Mirmire.select(game.id)      # which game the player is on, for a handheld's second screen
Mirmire.leave()              # Big Picture is over
```

`Mirmire.settings` has the player's button style (`xbox`, `playstation`, `nintendo`), whether A and B are swapped, and their menu sound level. Follow them.

On a computer there is no Mirmire, so the autoload fills in a few sample games and `Mirmire.connected` is false: you can build and run your scenes in the editor as usual.

## Try it

1. Open the project in **Godot 4.4 or newer** (it was made with 4.7). The bridge uses `JavaClassWrapper` and the `AndroidRuntime` singleton, which older versions don't have.
2. **Project › Install Android Build Template**, once. The manifest entries are added by a Gradle build.
3. In **Project › Export**, pick the **Android** preset and set your own **Package › Unique Name**. Export an APK.
4. Install it on a device that has Mirmire. It appears by its name under **Settings › Layout › Big Picture style**; Mirmire asks before sharing the library with it.

From a terminal: `godot --headless --path . --install-android-build-template --export-debug Android build/cover-row.apk`.

## Good to know

- **Android 10 or newer.** Reading what Mirmire shares uses `android.os.FileUtils`, added in Android 10.
- **Ask only for the pictures on screen.** `Mirmire.picture()` reads and decodes on the calling thread and keeps the result. The example keeps covers only for the games near the selected one.
- **Always leave a way out.** B on your first screen should call `Mirmire.leave()`, and there should be something a finger can tap.
- **The engine is most of the download.** An exported APK is about 80 MB before your own art.

You may use this starter under any license.
