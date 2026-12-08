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
    return buildSubtitleDownloadFileName(rawBase, extension)
}

/** Nombre seguro para un subtítulo extraído, a partir del vídeo y el idioma de la pista. */
internal fun embeddedSubtitleDownloadFileName(
    sourceName: String,
    language: String?,
    extension: String,
): String {
    val trimmed = sourceName.trim()
    val nameExtension = trimmed.substringAfterLast('.', missingDelimiterValue = "").lowercase()
    val base = if (nameExtension in mediaExtensions) trimmed.substringBeforeLast('.') else trimmed
    val raw = listOfNotNull(
        base.takeIf { it.isNotBlank() },
        language?.trim()?.takeIf { it.isNotBlank() },
    ).joinToString(" ")
    return buildSubtitleDownloadFileName(raw, extension)
}

private val mediaExtensions = setOf(
    "mkv", "mp4", "m4v", "mov", "avi", "webm", "ts", "m2ts", "mpg", "mpeg", "wmv", "flv", "ogv",
)

private fun buildSubtitleDownloadFileName(rawBase: String, extension: String): String {
    val safeBase = rawBase
        .replace(Regex("""[\\/:*?"<>|\u0000-\u001F]"""), " ")
        .replace(Regex("""\s+"""), " ")
        .trim()
        .trimEnd('.')
        .take(120)
        .ifBlank { "subtitle" }
    return "$safeBase.$extension"
}
