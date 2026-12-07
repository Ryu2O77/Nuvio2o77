package com.nuvio.app.features.player

/**
 * Abre un diálogo para guardar los bytes de un subtítulo con [defaultFileName].
 * Solo escritorio; en otras plataformas devuelve false.
 */
expect fun saveSubtitleFile(
    dialogTitle: String,
    defaultFileName: String,
    bytes: ByteArray,
): Boolean
