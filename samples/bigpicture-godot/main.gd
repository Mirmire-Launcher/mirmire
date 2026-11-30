extends Node3D
## The starter's one scene: your games as a row of covers standing in 3D. Left and Right move, A plays, Y opens
## Mirmire's Settings, B leaves; by touch, tap a side to move, the middle to play, and the buttons in the corner. Replace it with your own; keep the Mirmire autoload.

const SPACING := 1.0       # between covers, in metres
const TALL := 1.05         # the most a cover stands, and
const WIDE := 0.86         # the most it spreads: a wide screenshot fits the same space as an upright box
const NEAR := 7            # covers kept each side of the selected one; the rest don't exist, so any library is quick

var _games: Array = []
var _index := 0
var _cards := {}           # position in the list -> its Sprite3D
var _placeholder: Texture2D

@onready var _row: Node3D = $Row
@onready var _title: Label = $UI/Title
@onready var _facts: Label = $UI/Facts
@onready var _status: Label = $UI/Status


func _ready() -> void:
	_placeholder = _blank()
	# For fingers: two buttons, and taps on the row (see _unhandled_input).
	$UI/Buttons/Settings.pressed.connect(func(): Mirmire.open("settings"))
	$UI/Buttons/Leave.pressed.connect(Mirmire.leave)
	Mirmire.loaded.connect(_on_loaded)
	_on_loaded()


func _on_loaded() -> void:
	var keep = _games[_index].id if _index < _games.size() else -1
	_games = Mirmire.games.duplicate()
	_games.sort_custom(func(a, b): return a.title.naturalnocasecmp_to(b.title) < 0)
	_index = 0
	for i in _games.size():
		if _games[i].id == keep:
			_index = i
	for card in _cards.values():
		card.queue_free()
	_cards.clear()
	_status.text = Mirmire.problem if Mirmire.problem != "" else "%d games · %s" % [_games.size(), Mirmire.profile]
	_show()


func _unhandled_input(event: InputEvent) -> void:
	if event.is_action_pressed("ui_left", true):
		_move(-1)
	elif event.is_action_pressed("ui_right", true):
		_move(1)
	elif event.is_action_pressed("ui_page_up"):
		_move(-10)
	elif event.is_action_pressed("ui_page_down"):
		_move(10)
	elif event.is_action_pressed("ui_accept"):
		if _index < _games.size():
			Mirmire.play(_games[_index].id)
	elif event is InputEventJoypadButton and event.pressed and event.button_index == JOY_BUTTON_Y:
		Mirmire.open("settings")
	elif event.is_action_pressed("ui_cancel"):
		Mirmire.leave()            # always a way out
	elif event is InputEventScreenTouch and not event.pressed:
		# A tap on the middle of the screen plays the selected game; one to either side moves that way.
		var x: float = event.position.x / get_viewport().get_visible_rect().size.x
		if x < 0.38:
			_move(-1)
		elif x > 0.62:
			_move(1)
		elif _index < _games.size():
			Mirmire.play(_games[_index].id)


func _move(by: int) -> void:
	if _games.is_empty():
		return
	_index = clampi(_index + by, 0, _games.size() - 1)
	_show()


## Makes the covers near the selected one, drops the others, and slides the row so the selected one is in the middle.
func _show() -> void:
	if _games.is_empty():
		_title.text = "No games yet"
		_facts.text = ""
		return
	for i in _cards.keys():
		if abs(i - _index) > NEAR:
			_cards[i].queue_free()
			_cards.erase(i)
	for i in range(maxi(0, _index - NEAR), mini(_games.size(), _index + NEAR + 1)):
		if not _cards.has(i):
			_cards[i] = _card(i)
		var card: Sprite3D = _cards[i]
		var on := i == _index
		var tween := create_tween().set_parallel().set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)
		# The selected cover steps forward and faces you; the others stand back, turned towards it, a little apart from it.
		var side := signf(i - _index)
		tween.tween_property(card, "position", Vector3(i * SPACING + side * 0.35, 0.0, 0.5 if on else -0.25), 0.25)
		tween.tween_property(card, "rotation_degrees:y", 0.0 if on else -42.0 * side, 0.25)
		card.modulate = Color.WHITE if _games[i].get("local", true) else Color(0.55, 0.55, 0.6)      # dimmed: still to download
	create_tween().set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT).tween_property(_row, "position:x", -_index * SPACING, 0.25)
	var game: Dictionary = _games[_index]
	_title.text = ("♥ " if game.get("favorite", false) else "") + game.title
	var facts := [Mirmire.system_of(game).get("name", game.system), game.get("year"), game.get("genre"), "%d of %d" % [_index + 1, _games.size()]]
	_facts.text = "  ·  ".join(facts.filter(func(f): return f != null and str(f) != ""))
	Mirmire.select(game.id)


func _card(i: int) -> Sprite3D:
	var card := Sprite3D.new()
	var cover := Mirmire.picture(_games[i].get("art"))
	card.texture = cover if cover else _placeholder
	# Every cover fits the same space, whatever its picture's size or shape.
	card.pixel_size = minf(TALL / card.texture.get_height(), WIDE / card.texture.get_width())
	card.position = Vector3(i * SPACING, 0, 0)
	card.shaded = false
	card.texture_filter = BaseMaterial3D.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS
	_row.add_child(card)
	return card


func _blank() -> Texture2D:
	var image := Image.create(96, 128, false, Image.FORMAT_RGB8)
	image.fill(Color(0.2, 0.22, 0.3))
	return ImageTexture.create_from_image(image)
