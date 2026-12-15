package com.nuvio.app.features.player

import com.nuvio.app.core.i18n.localizedNoSubtitleLinesFound
import com.nuvio.app.core.i18n.localizedSubtitleLinesLoadError
import com.nuvio.app.core.ui.NuvioToastController
import com.nuvio.app.features.addons.httpGetTextWithHeaders
import com.nuvio.app.features.addons.httpRequestRaw
import com.nuvio.app.features.autosync.AutoSyncPlayerController
import com.nuvio.app.features.fork.ForkSettingsRepository
import com.nuvio.app.features.streams.StreamLinkCacheRepository
import com.nuvio.app.isDesktop
import kotlinx.coroutines.launch
import nuvio.composeapp.generated.resources.Res
import nuvio.composeapp.generated.resources.compose_player_subtitle_download_failed
import nuvio.composeapp.generated.resources.compose_player_subtitle_download_offline
import nuvio.composeapp.generated.resources.compose_player_subtitle_download_requires_ffmpeg
import nuvio.composeapp.generated.resources.compose_player_subtitle_download_saved
import nuvio.composeapp.generated.resources.compose_player_subtitle_extracting
import nuvio.composeapp.generated.resources.compose_player_subtitle_save_dialog_title
import org.jetbrains.compose.resources.getString

internal fun PlayerScreenRuntime.fetchAddonSubtitlesForActiveItem() {
    if (activeSourceUrl.startsWith("file:") && externalSubtitles.isNotEmpty()) {
        SubtitleRepository.clear()
        return
    }
    // Without a network the addon lookup can only hang; keep the local state untouched.
    if (isNetworkOffline()) return
    val type = activeAddonSubtitleType.takeIf { it.isNotBlank() } ?: return
    val videoId = activeVideoId?.takeIf { it.isNotBlank() } ?: return
    val extras = activeSubtitleExtras
    // For P2P streams activeSourceUrl is a torrent:// sentinel — the real HTTP URL
    // comes from the local engine once the stream is resolved, mirroring NuvioTV where
    // currentStreamUrl is set to the local engine URL for torrents.
    val hashableUrl = p2pResolvedSourceUrl ?: activeSourceUrl
    if (extras?.videoHash == null && hashableUrl.isNotBlank() &&
        (hashableUrl.startsWith("http://", true) || hashableUrl.startsWith("https://", true))
    ) {
        // Compute hash lazily — same pattern as NuvioTV.
        SubtitleRepository.fetchAddonSubtitlesWithHashComputation(
            type = type,
            videoId = videoId,
            extras = extras,
            sourceUrl = hashableUrl,
            sourceHeaders = if (p2pResolvedSourceUrl != null) emptyMap() else activeSourceHeaders,
            onExtrasUpdated = { enriched ->
                activeSubtitleExtras = enriched
                persistComputedVideoHash(enriched)
            },
        )
    } else {
        SubtitleRepository.fetchAddonSubtitles(type, videoId, extras)
    }
}

/**
 * After lazy hash computation succeeds, patch the *existing* cached stream link
 * entry with the newly computed hash. Uses a read-modify-write so that we never
 * create a new entry (respecting server-stream exclusions and saveForReuse=false)
 * and never reset cachedAtMs.
 */
private fun PlayerScreenRuntime.persistComputedVideoHash(enriched: SubtitleRequestExtras) {
    if (!playerSettingsUiState.streamReuseLastLinkEnabled) return
    val vid = activeVideoId ?: return
    val cacheKey = StreamLinkCacheRepository.contentKey(
        type = contentType ?: parentMetaType,
        videoId = vid,
        parentMetaId = parentMetaId,
        season = activeSeasonNumber,
        episode = activeEpisodeNumber,
    )
    StreamLinkCacheRepository.updateVideoHash(cacheKey, enriched.videoHash, enriched.videoSize)
}

internal fun PlayerScreenRuntime.setSubtitleDelay(delayMs: Int) {
    (playerController as? AutoSyncPlayerController)?.cancelForManualSubtitleDelay() // AutoSync hook
    val clamped = delayMs.coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)
    subtitleDelayMs = clamped
    PlayerTrackPreferenceStorage.saveSubtitleDelayMs(playbackSession.videoId, clamped)
    playerController?.setSubtitleDelayMs(clamped)
}

internal fun PlayerScreenRuntime.loadSubtitleAutoSyncCues(force: Boolean = false) {
    val subtitle = selectedAddonSubtitle ?: return
    if (!force && subtitleAutoSyncState.cues.isNotEmpty()) return
    // Offline: the cue download would only hang, so skip it and leave the state as is.
    if (isNetworkOffline()) return
    subtitleAutoSyncState = subtitleAutoSyncState.copy(isLoading = true, errorMessage = null)
    scope.launch {
        val result = runCatching {
            val body = httpGetTextWithHeaders(
                url = subtitle.url,
                headers = sanitizePlaybackHeaders(activeSourceHeaders),
            )
            fixSubtitleSyncCuesForDisplay(PlayerSubtitleCueParser.parse(body, subtitle.url))
        }
        result.fold(
            onSuccess = { cues ->
                subtitleAutoSyncState = subtitleAutoSyncState.copy(
                    cues = cues,
                    isLoading = false,
                    errorMessage = if (cues.isEmpty()) localizedNoSubtitleLinesFound() else null,
                )
            },
            onFailure = { error ->
                subtitleAutoSyncState = subtitleAutoSyncState.copy(
                    isLoading = false,
                    errorMessage = error.message ?: localizedSubtitleLinesLoadError(),
                )
            },
        )
    }
}

internal fun PlayerScreenRuntime.captureSubtitleAutoSyncTime() {
    subtitleAutoSyncState = subtitleAutoSyncState.copy(
        capturedPositionMs = playbackSnapshot.positionMs.coerceAtLeast(0L),
        errorMessage = null,
    )
    loadSubtitleAutoSyncCues()
}

internal fun PlayerScreenRuntime.applySubtitleAutoSyncCue(cue: SubtitleSyncCue) {
    val capturedPositionMs = subtitleAutoSyncState.capturedPositionMs ?: return
    val newDelayMs = (capturedPositionMs - cue.startTimeMs - SUBTITLE_AUTO_SYNC_REACTION_COMPENSATION_MS)
        .toInt()
        .coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)
    setSubtitleDelay(newDelayMs)
}

private const val SUBTITLE_DOWNLOAD_MAX_BYTES = 16 * 1024 * 1024

private fun PlayerScreenRuntime.subtitleDownloadHeaders(subtitle: AddonSubtitle): Map<String, String> {
    val streamHeaders = externalSubtitles.firstOrNull { it.url == subtitle.url }?.headers
    return sanitizePlaybackHeaders(streamHeaders ?: activeSourceHeaders)
}

/**
 * Descarga un subtítulo del addon (o de un stream remoto) sin aplicarlo.
 * Los bytes se guardan con un diálogo de escritorio; en móvil no se ofrece la acción.
 */
internal fun PlayerScreenRuntime.downloadAddonSubtitle(subtitle: AddonSubtitle) {
    if (!isDesktop || !subtitle.isDownloadableHttpSubtitle()) return
    val downloadId = subtitle.selectionKey
    if (downloadId in downloadingSubtitleIds) return
    if (isNetworkOffline()) {
        scope.launch {
            NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_offline))
        }
        return
    }
    downloadingSubtitleIds = downloadingSubtitleIds + downloadId
    scope.launch {
        val downloaded = runCatching {
            val response = httpRequestRaw(
                method = "GET",
                url = subtitle.url,
                headers = subtitleDownloadHeaders(subtitle),
                body = "",
                maxResponseBodyBytes = SUBTITLE_DOWNLOAD_MAX_BYTES,
            )
            if (response.status !in 200..299 || response.bodyBytes.isEmpty()) {
                error("HTTP ${response.status}")
            }
            response
        }
        downloadingSubtitleIds = downloadingSubtitleIds - downloadId
        downloaded.fold(
            onSuccess = { response ->
                val extension = PlayerSubtitleCueParser.fileExtension(response.body, subtitle.url)
                val saved = saveSubtitleFile(
                    dialogTitle = getString(Res.string.compose_player_subtitle_save_dialog_title),
                    defaultFileName = subtitle.downloadFileName(extension),
                    bytes = response.bodyBytes,
                )
                if (saved) {
                    NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_saved))
                }
            },
            onFailure = {
                NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_failed))
            },
        )
    }
}

/**
 * Extracción experimental de un subtítulo integrado (built-in) en el contenedor.
 * Solo escritorio y solo pistas de texto; requiere FFmpeg disponible en el sistema
 * o junto al ejecutable.
 */
internal fun PlayerScreenRuntime.downloadEmbeddedSubtitle(track: SubtitleTrack) {
    if (!isDesktop || !track.isEmbeddedTextSubtitle()) return
    ForkSettingsRepository.ensureLoaded()
    if (!ForkSettingsRepository.uiState.value.embeddedSubtitleDownloadEnabled) return
    val downloadId = "embedded:${track.index}"
    if (downloadId in downloadingSubtitleIds) return
    if (isNetworkOffline()) {
        scope.launch {
            NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_offline))
        }
        return
    }
    // Los torrents se reproducen desde el motor local ya resuelto.
    val sourceUrl = (p2pResolvedSourceUrl ?: activeSourceUrl).trim()
    if (sourceUrl.isBlank() || sourceUrl.startsWith("torrent", ignoreCase = true)) {
        scope.launch {
            NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_failed))
        }
        return
    }
    val headers = if (p2pResolvedSourceUrl != null) {
        emptyMap()
    } else {
        sanitizePlaybackHeaders(activeSourceHeaders)
    }
    downloadingSubtitleIds = downloadingSubtitleIds + downloadId
    scope.launch {
        NuvioToastController.show(getString(Res.string.compose_player_subtitle_extracting))
        val result = runCatching {
            extractEmbeddedSubtitle(
                sourceUrl = sourceUrl,
                sourceHeaders = headers,
                subtitleOrdinal = track.index,
                preferredAss = track.formatBadge == SubtitleFormatBadge.ASS,
            )
        }.getOrElse { EmbeddedSubtitleExtractionResult.Failed(it.message) }
        downloadingSubtitleIds = downloadingSubtitleIds - downloadId
        when (result) {
            is EmbeddedSubtitleExtractionResult.Success -> {
                val saved = saveSubtitleFile(
                    dialogTitle = getString(Res.string.compose_player_subtitle_save_dialog_title),
                    defaultFileName = embeddedSubtitleDownloadFileName(
                        sourceName = activeSourceFilename?.takeIf { it.isNotBlank() }
                            ?: activeStreamTitle.orEmpty(),
                        language = track.language,
                        extension = result.extension,
                    ),
                    bytes = result.bytes,
                )
                if (saved) {
                    NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_saved))
                }
            }

            EmbeddedSubtitleExtractionResult.Unavailable ->
                NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_requires_ffmpeg))

            is EmbeddedSubtitleExtractionResult.Failed ->
                NuvioToastController.show(getString(Res.string.compose_player_subtitle_download_failed))
        }
    }
}
