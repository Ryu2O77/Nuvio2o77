package com.nuvio.app.features.player

internal actual suspend fun extractEmbeddedSubtitle(
    sourceUrl: String,
    sourceHeaders: Map<String, String>,
    subtitleOrdinal: Int,
    preferredAss: Boolean,
): EmbeddedSubtitleExtractionResult = EmbeddedSubtitleExtractionResult.Unavailable
