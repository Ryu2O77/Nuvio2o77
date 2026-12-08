package com.nuvio.app.features.player

/**
 * Resultado de extraer una pista de subtítulo integrada en el contenedor del vídeo.
 *
 * Función experimental: solo escritorio, solo pistas de texto y depende de FFmpeg.
 */
internal sealed interface EmbeddedSubtitleExtractionResult {
    data class Success(
        val bytes: ByteArray,
        val extension: String,
    ) : EmbeddedSubtitleExtractionResult

    /** La plataforma no soporta la extracción o no hay FFmpeg disponible. */
    data object Unavailable : EmbeddedSubtitleExtractionResult

    data class Failed(
        val reason: String? = null,
    ) : EmbeddedSubtitleExtractionResult
}

/**
 * Extrae la pista de subtítulo integrada [subtitleOrdinal] (equivalente a `0:s:N` de FFmpeg)
 * del vídeo [sourceUrl], aplicando las cabeceras HTTP del stream cuando las haya.
 *
 * @param preferredAss conserva el formato ASS/SSA original en lugar de convertir a SRT.
 */
internal expect suspend fun extractEmbeddedSubtitle(
    sourceUrl: String,
    sourceHeaders: Map<String, String>,
    subtitleOrdinal: Int,
    preferredAss: Boolean,
): EmbeddedSubtitleExtractionResult

/** Los subtítulos de imagen (PGS, VobSub, DVB) no se pueden extraer como texto. */
internal fun SubtitleTrack.isEmbeddedTextSubtitle(): Boolean =
    !isExternal && (formatBadge == null || formatBadge == SubtitleFormatBadge.ASS)
