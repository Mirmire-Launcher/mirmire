package com.mirmire.sample.bigpicture

import android.app.Activity
import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.view.Gravity
import android.view.KeyEvent
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ListView
import android.widget.TextView
import org.json.JSONObject
import kotlin.concurrent.thread

/**
 * The smallest Big Picture app for Mirmire: a list of your games, the selected one's cover beside it. A plays, Y opens
 * Mirmire's Settings, B leaves. It shows the whole of the bridge (docs/BRIDGE.md):
 *
 *  1. Mirmire opens this activity with the library's address and a grant to read it.
 *  2. The library is JSON; each game's art is another address under the same grant.
 *  3. Starting a game is asking Mirmire to: Mirmire does the save checks, downloads and play time, and brings this app
 *     back when the game ends.
 */
class BigPictureActivity : Activity() {
    private class Game(val id: Long, val title: String, val system: String, val art: String?, val local: Boolean, val favorite: Boolean)

    private var games = emptyList<Game>()
    private lateinit var list: ListView
    private lateinit var cover: ImageView
    private lateinit var status: TextView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        status = TextView(this).apply { textSize = 14f; setTextColor(Color.LTGRAY); setPadding(32, 24, 32, 12) }
        list = ListView(this).apply {
            isFocusable = true
            setOnItemClickListener { _, _, position, _ -> play(games[position]) }
            onItemSelectedListener = object : android.widget.AdapterView.OnItemSelectedListener {
                override fun onItemSelected(parent: android.widget.AdapterView<*>?, view: View?, position: Int, id: Long) = show(games[position])
                override fun onNothingSelected(parent: android.widget.AdapterView<*>?) = Unit
            }
        }
        cover = ImageView(this).apply { scaleType = ImageView.ScaleType.FIT_CENTER; setPadding(32, 32, 32, 32) }
        setContentView(LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            fitsSystemWindows = true
            setBackgroundColor(Color.rgb(14, 16, 24))
            addView(status)
            addView(LinearLayout(this@BigPictureActivity).apply {
                addView(list, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 3f))
                addView(cover, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.MATCH_PARENT, 2f))
            }, LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f))
        })
        load(intent)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        load(intent)      // Mirmire opens the app again after a game: the library may have changed
    }

    /** Step 1 and 2: the address Mirmire gave, read as JSON. Without it, the app wasn't opened by Mirmire. */
    private fun load(intent: Intent?) {
        val library = intent?.getStringExtra(EXTRA_LIBRARY)
        if (library == null) { status.text = "Open this from Mirmire: Settings › Layout › Big Picture style"; return }
        thread {
            val text = runCatching { contentResolver.openInputStream(Uri.parse(library))!!.use { it.readBytes().decodeToString() } }
            runOnUiThread {
                val json = text.mapCatching { JSONObject(it) }.getOrElse { status.text = "Couldn't read Mirmire's library: ${it.message}"; return@runOnUiThread }
                val names = json.getJSONArray("systems").let { s -> (0 until s.length()).associate { s.getJSONObject(it).let { o -> o.getString("id") to o.getString("name") } } }
                games = json.getJSONArray("games").let { g ->
                    (0 until g.length()).map { g.getJSONObject(it) }.map { o ->
                        Game(o.getLong("id"), o.getString("title"), names[o.getString("system")] ?: o.getString("system"),
                            o.optString("art").takeIf { it.isNotEmpty() && it != "null" }, o.optBoolean("local"), o.optBoolean("favorite"))
                    }.sortedBy { it.title.lowercase() }
                }
                status.text = "${games.size} games from Mirmire (bridge ${json.optInt("version")}) · A play · Y Mirmire's Settings · B leave"
                list.adapter = Rows()
                list.requestFocus()
                games.firstOrNull()?.let(::show)
            }
        }
    }

    /** A game's art: one more address under the same grant, already sized for a label. */
    private fun show(game: Game) {
        cover.setImageDrawable(null)
        val art = game.art ?: return
        thread {
            val bitmap = runCatching { contentResolver.openInputStream(Uri.parse(art))!!.use(BitmapFactory::decodeStream) }.getOrNull()
            runOnUiThread { if (list.selectedItemPosition < 0 || games.getOrNull(list.selectedItemPosition) === game) cover.setImageBitmap(bitmap) }
        }
    }

    /** Step 3: ask Mirmire to start it. */
    private fun play(game: Game) = send(Intent(ACTION_PLAY).putExtra(EXTRA_GAME_ID, game.id))

    private fun send(intent: Intent) {
        // Mirmire checks who asks: Android records which app made a PendingIntent. It is never sent anywhere.
        val sender = android.app.PendingIntent.getBroadcast(this, 0, Intent().setPackage(packageName), android.app.PendingIntent.FLAG_IMMUTABLE)
        runCatching { startActivity(intent.setPackage(MIRMIRE).putExtra(EXTRA_SENDER, sender)) }.onFailure { status.text = "Mirmire didn't answer: ${it.message}" }
    }

    override fun onKeyUp(keyCode: Int, event: KeyEvent): Boolean = when (keyCode) {
        KeyEvent.KEYCODE_BUTTON_A -> { games.getOrNull(list.selectedItemPosition)?.let(::play); true }
        KeyEvent.KEYCODE_BUTTON_Y -> { send(Intent(ACTION_OPEN).putExtra(EXTRA_SCREEN, "settings")); true }
        KeyEvent.KEYCODE_BUTTON_B -> { finish(); true }     // leaving the app leaves Big Picture
        else -> super.onKeyUp(keyCode, event)
    }

    private inner class Rows : BaseAdapter() {
        override fun getCount() = games.size
        override fun getItem(position: Int) = games[position]
        override fun getItemId(position: Int) = games[position].id
        override fun getView(position: Int, convertView: View?, parent: ViewGroup): View {
            val game = games[position]
            return ((convertView as? TextView) ?: TextView(this@BigPictureActivity).apply {
                textSize = 20f; setPadding(32, 22, 32, 22); gravity = Gravity.CENTER_VERTICAL
            }).apply {
                text = (if (game.favorite) "♥ " else "") + game.title + "   ·   " + game.system
                setTextColor(if (game.local) Color.WHITE else Color.GRAY)      // grey: Mirmire downloads it first
            }
        }
    }

    private companion object {
        const val MIRMIRE = "com.mirmire"
        const val EXTRA_LIBRARY = "com.mirmire.extra.LIBRARY"
        const val ACTION_PLAY = "com.mirmire.action.PLAY_GAME"
        const val EXTRA_GAME_ID = "com.mirmire.extra.GAME_ID"
        const val ACTION_OPEN = "com.mirmire.action.OPEN"
        const val EXTRA_SCREEN = "com.mirmire.extra.SCREEN"
        const val EXTRA_SENDER = "com.mirmire.extra.SENDER"
    }
}
