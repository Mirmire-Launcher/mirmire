@tool
extends EditorPlugin
## Adds what an Android export needs to be a Mirmire Big Picture. The Mirmire autoload itself is set in project.godot.

var _export := MirmireManifest.new()


func _enter_tree() -> void:
	add_export_plugin(_export)


func _exit_tree() -> void:
	remove_export_plugin(_export)


## The manifest entries from "Make a Big Picture app": the activity Mirmire opens, and the permission and visibility
## to ask Mirmire to start games. They need Gradle build turned on in the Android export preset.
class MirmireManifest extends EditorExportPlugin:
	func _get_name() -> String:
		return "MirmireBridge"

	func _supports_platform(platform: EditorExportPlatform) -> bool:
		return platform is EditorExportPlatformAndroid

	func _get_android_manifest_activity_element_contents(_platform: EditorExportPlatform, _debug: bool) -> String:
		return """
			<intent-filter>
				<action android:name="com.mirmire.action.BIG_PICTURE" />
				<category android:name="android.intent.category.DEFAULT" />
			</intent-filter>
		"""

	func _get_android_manifest_element_contents(_platform: EditorExportPlatform, _debug: bool) -> String:
		return """
			<uses-permission android:name="com.mirmire.permission.PLAY_GAMES" />
			<queries>
				<package android:name="com.mirmire" />
			</queries>
		"""
