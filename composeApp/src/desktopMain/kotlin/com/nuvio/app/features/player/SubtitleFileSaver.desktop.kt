package com.nuvio.app.features.player

import java.awt.FileDialog
import java.awt.Frame
import java.io.File
import javax.swing.SwingUtilities

actual fun saveSubtitleFile(
    dialogTitle: String,
    defaultFileName: String,
    bytes: ByteArray,
): Boolean {
    // Los eventos del reproductor llegan desde otro hilo: el diálogo debe abrirse en el hilo de AWT.
    if (SwingUtilities.isEventDispatchThread()) {
        return saveSubtitleOnAwtThread(dialogTitle, defaultFileName, bytes)
    }
    var result = false
    runCatching {
        SwingUtilities.invokeAndWait {
            result = saveSubtitleOnAwtThread(dialogTitle, defaultFileName, bytes)
        }
    }
    return result
}

private fun saveSubtitleOnAwtThread(
    dialogTitle: String,
    defaultFileName: String,
    bytes: ByteArray,
): Boolean {
    val dialog = FileDialog(null as Frame?, dialogTitle, FileDialog.SAVE)
    dialog.file = defaultFileName
    dialog.isVisible = true
    val fileName = dialog.file ?: return false
    val directory = dialog.directory ?: return false
    var file = File(directory, fileName)
    if (file.extension.isBlank()) {
        val extension = defaultFileName.substringAfterLast('.', missingDelimiterValue = "")
        if (extension.isNotBlank()) file = File(directory, "$fileName.$extension")
    }
    return runCatching {
        file.parentFile?.mkdirs()
        file.writeBytes(bytes)
        true
    }.getOrDefault(false)
}
