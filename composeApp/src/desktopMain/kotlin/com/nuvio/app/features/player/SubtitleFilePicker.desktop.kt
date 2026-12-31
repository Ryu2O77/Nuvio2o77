package com.nuvio.app.features.player

import nuvio.composeapp.generated.resources.Res
import nuvio.composeapp.generated.resources.fork_pick_subtitle_title
import org.jetbrains.compose.resources.getString
import java.awt.FileDialog
import kotlinx.coroutines.runBlocking
import java.awt.Frame
import java.io.File
import javax.swing.SwingUtilities

private val subtitleExtensions = setOf("ass", "ssa", "srt", "vtt", "sub")

actual fun pickSubtitleFile(): String? {
    // Los eventos del reproductor llegan desde otro hilo: el diálogo debe abrirse en el hilo de AWT.
    if (SwingUtilities.isEventDispatchThread()) return pickSubtitleOnAwtThread()
    var result: String? = null
    runCatching { SwingUtilities.invokeAndWait { result = pickSubtitleOnAwtThread() } }
    return result
}

private fun pickSubtitleOnAwtThread(): String? {
    val dialog = FileDialog(null as Frame?, runBlocking { getString(Res.string.fork_pick_subtitle_title) }, FileDialog.LOAD)
    dialog.isVisible = true
    val fileName = dialog.file ?: return null
    val file = File(dialog.directory, fileName)
    if (file.extension.lowercase() !in subtitleExtensions) return null
    return file.absolutePath
}

actual fun readLocalSubtitleBytes(path: String): ByteArray? = runCatching {
    val file = if (path.startsWith("file:", ignoreCase = true)) File(java.net.URI(path)) else File(path)
    if (!file.isFile || file.length() > 20L * 1024 * 1024) null else file.readBytes()
}.getOrNull()
