# A Big Picture app, in one file

The smallest app that can be Mirmire's Big Picture: a list of your games with the selected one's cover, **A** to play, **Y** for Mirmire's Settings, **B** to leave. It is the worked example for [Make a Big Picture app](../../docs/BRIDGE.md).

- [`src/main/AndroidManifest.xml`](src/main/AndroidManifest.xml): what makes an app a Big Picture.
- [`BigPictureActivity.kt`](src/main/java/com/mirmire/sample/bigpicture/BigPictureActivity.kt): reading the library and its art, starting a game, opening one of Mirmire's screens.

To try it, make an empty Android project (no activity) with the package `com.mirmire.sample.bigpicture`, minimum SDK 26, and replace its `src/main` with this one. It uses nothing beyond Android itself. Install it beside Mirmire, then pick **Plain List** in **Settings › Layout › Big Picture style**.

You may copy it into your own app under any license.

Making yours in Godot? Start from [`../bigpicture-godot`](../bigpicture-godot) instead.
