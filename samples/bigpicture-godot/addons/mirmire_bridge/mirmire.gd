extends Node
## Mirmire's Big Picture bridge, for Godot (autoload "Mirmire"). The whole of it:
##
##     Mirmire.loaded.connect(func(): print(Mirmire.games.size(), " games"))
##     var cover: Texture2D = Mirmire.picture(game.art)     # game.art, system.icon, Mirmire.logo
##     Mirmire.play(game.id)                                # Mirmire starts it, and opens this app again afterwards
##     Mirmire.open("settings")                             # or achievements, widgets, all, recent, favorites, apps
##     Mirmire.select(game.id)                              # for a handheld's second screen
##     Mirmire.leave()                                      # Big Picture is over
##
## Everything comes from Mirmire through the address it gives when it opens this app (docs/BRIDGE.md). In the editor,
## and when the app is opened on its own, there is no Mirmire: [member connected] is false and a few sample games
## stand in, so scenes can be built and run on a computer.

## The library was read, or read again (after a game, favorites and play times have changed).
signal loaded

const PACKAGE := "com.mirmire"

## Whether Mirmire opened this app and shared its library.
var connected := false
## Why not, when it isn't: shown by the starter's scene.
var problem := ""
## The player using Mirmire now.
var profile := ""
## Consoles: { id, name, shortName, maker, icon, games, disc }
var systems: Array = []
## Games: { id, title, system, local, favorite, lastPlayed, playCount, year, genre, art }. [code]local[/code] false
## means Mirmire downloads it first.
var games: Array = []
## { buttonStyle: "xbox" | "playstation" | "nintendo", swapAB, soundLevel: 0 to 10 }
var settings := {}
## RetroAchievements, when the player is signed in: { user, points, weekUnlocks, weekPoints, avatar }. Empty otherwise.
var achievements := {}
## The address of Mirmire's logo, for [method picture].
var logo := ""

var _activity: JavaObject
var _address := ""
var _pictures := {}        # address -> Texture2D, kept so a cover is only read once


func _ready() -> void:
	if OS.get_name() == "Android" and Engine.has_singleton("AndroidRuntime"):
		_activity = Engine.get_singleton("AndroidRuntime").getActivity()
	reload()


func _notification(what: int) -> void:
	# Back in front, after a game or one of Mirmire's screens: read the library again.
	if what == NOTIFICATION_APPLICATION_RESUMED and is_node_ready():
		reload()


## Reads the library again from Mirmire.
func reload() -> void:
	var text := ""
	if _activity:
		var address = _activity.getIntent().getStringExtra("com.mirmire.extra.LIBRARY")
		if address:
			_address = address
		if _address == "":
			problem = "Open this from Mirmire: Settings › Layout › Big Picture style"
		else:
			var bytes := _read(_address)
			if bytes.is_empty():
				problem = "Couldn't read Mirmire's library"
			else:
				text = bytes.get_string_from_utf8()
	else:
		problem = "Not on Android: showing sample games"
	var data = JSON.parse_string(text) if text != "" else null
	connected = data is Dictionary
	if not connected:
		data = _sample()
	else:
		problem = ""
	profile = data.get("profile", "")
	systems = data.get("systems", [])
	games = data.get("games", [])
	settings = data.get("settings", {})
	achievements = data.get("achievements", {}) if data.get("achievements") is Dictionary else {}
	logo = data.get("logo", "") if data.get("logo") is String else ""
	loaded.emit()


## The console a game is for, or an empty Dictionary.
func system_of(game: Dictionary) -> Dictionary:
	for s in systems:
		if s.id == game.get("system"):
			return s
	return {}


## A picture Mirmire shares (a game's art, a console's icon, the logo, the avatar), or null when there is none.
## Read once and kept. A cover is a JPEG of at most 768 pixels a side, so ask for the ones on screen, not all of them.
func picture(address) -> Texture2D:
	if not (address is String) or address == "":
		return null
	if _pictures.has(address):
		return _pictures[address]
	var texture: Texture2D = null
	var bytes := _read(address)
	if not bytes.is_empty():
		var image := Image.new()
		# Art is JPEG; icons, the logo and the avatar are PNG.
		var ok := image.load_jpg_from_buffer(bytes) if "/art/" in address else image.load_png_from_buffer(bytes)
		if ok != OK:
			ok = image.load_png_from_buffer(bytes) if "/art/" in address else image.load_jpg_from_buffer(bytes)
		if ok == OK:
			image.generate_mipmaps()
			texture = ImageTexture.create_from_image(image)
	_pictures[address] = texture
	return texture


## Asks Mirmire to start a game. Mirmire comes to the front, does its save checks and any download, plays the game,
## and opens this app again when it ends.
func play(game_id: int) -> void:
	_send("com.mirmire.action.PLAY_GAME", func(extras): extras.putLong("com.mirmire.extra.GAME_ID", game_id))


## Opens one of Mirmire's screens over Big Picture: settings, achievements, widgets, all, recent, favorites or apps.
func open(screen: String) -> void:
	_send("com.mirmire.action.OPEN", func(extras): extras.putString("com.mirmire.extra.SCREEN", screen))


## Tells Mirmire which game the player is on (0 for none), so a handheld's second screen shows it.
func select(game_id: int) -> void:
	if not connected or not _activity:
		return
	var values = JavaClassWrapper.wrap("android.content.ContentValues").ContentValues()
	if game_id > 0:
		# As text: ContentValues has a put() for every kind of number, and Mirmire reads this one either way.
		values.put("game", str(game_id))
	var uri = JavaClassWrapper.wrap("android.net.Uri").parse(_address.replace("/library", "/selected"))
	# An empty "where" rather than none: Godot's bridge to Java can't pass null for a String.
	_activity.getContentResolver().update(uri, values, "", PackedStringArray())


## Leaves Big Picture: this app closes and Mirmire's home shows.
func leave() -> void:
	get_tree().quit()


func _send(action: String, fill: Callable) -> void:
	if not _activity:
		print("Mirmire.", action, " (only on a device, opened by Mirmire)")
		return
	var intent = JavaClassWrapper.wrap("android.content.Intent").Intent(action)
	intent.setPackage(PACKAGE)
	# Extras go in through a Bundle, where a number's type is named: Mirmire reads the game's id as a long.
	var extras = JavaClassWrapper.wrap("android.os.Bundle").Bundle()
	# Mirmire checks who asks: Android records which app made a PendingIntent. It is never sent anywhere.
	var own = JavaClassWrapper.wrap("android.content.Intent").Intent()
	own.setPackage(_activity.getPackageName())
	var sender = JavaClassWrapper.wrap("android.app.PendingIntent").getBroadcast(_activity, 0, own, 67108864)  # FLAG_IMMUTABLE
	extras.putParcelable("com.mirmire.extra.SENDER", sender)
	fill.call(extras)
	intent.putExtras(extras)
	_activity.startActivity(intent)


## Reads everything at a content:// address Mirmire shared: copied to a file in this app's cache, then read from there.
func _read(address: String) -> PackedByteArray:
	if not _activity:
		return PackedByteArray()
	var uri = JavaClassWrapper.wrap("android.net.Uri").parse(address)
	var input = _activity.getContentResolver().openInputStream(uri)
	if input == null or JavaClassWrapper.get_exception() != null:
		return PackedByteArray()
	var path: String = _activity.getCacheDir().getAbsolutePath() + "/mirmire-bridge.tmp"
	var output = JavaClassWrapper.wrap("java.io.FileOutputStream").FileOutputStream(path)
	JavaClassWrapper.wrap("android.os.FileUtils").copy(input, output)      # Android 10 and newer
	output.close()
	input.close()
	return FileAccess.get_file_as_bytes(path)


## What stands in for Mirmire on a computer.
func _sample() -> Dictionary:
	var titles := ["Tobu Tobu Girl", "µCity", "Butano Fighter", "Libbet and the Magic Floor", "Thwaite", "Concentration Room", "Blade Buster", "Nova the Squirrel"]
	var sample_games := []
	for i in titles.size():
		sample_games.append({ "id": i + 1, "title": titles[i], "system": "gb" if i < 4 else "nes", "local": i % 2 == 0, "favorite": i == 1,
			"playCount": 0, "year": str(2012 + i), "genre": "Homebrew" })
	return { "profile": "Sample", "games": sample_games, "settings": { "buttonStyle": "xbox", "swapAB": false, "soundLevel": 5 },
		"systems": [{ "id": "gb", "name": "Game Boy", "shortName": "GB", "maker": "Nintendo", "games": 4, "disc": false },
			{ "id": "nes", "name": "Nintendo Entertainment System", "shortName": "NES", "maker": "Nintendo", "games": 4, "disc": false }] }
