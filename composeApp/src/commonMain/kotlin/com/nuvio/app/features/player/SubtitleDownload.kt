package com.nuvio.app.features.player

/** Los subtítulos de un addon o de un stream remoto se pueden descargar; los locales no. */
internal fun AddonSubtitle.isDownloadableHttpSubtitle(): Boolean {
    val url = url.trim()
    return url.startsWith("http://", ignoreCase = true) || url.startsWith("https://", ignoreCase = true)
}

/** Nombre de archivo seguro para guardar el subtítulo, conservando la extensión detectada. */
internal fun AddonSubtitle.downloadFileName(extension: String): String {
    val rawBase = listOfNotNull(
        title?.takeIf { it.isNotBlank() },
        label?.takeIf { it.isNotBlank() },
        display.takeIf { it.isNotBlank() },
        language.takeIf { it.isNotBlank() },
    ).firstOrNull().orEmpty()
    val safeBase = rawBase
        .replace(Regex("""[\\/:*?"<>|\u0000-\u001F]"""), " ")
        .replace(Regex("""\s+"""), " ")
        .trim()
        .trimEnd('.')
        .take(120)
        .ifBlank { "subtitle" }
    return "$safeBase.$extension"
}
