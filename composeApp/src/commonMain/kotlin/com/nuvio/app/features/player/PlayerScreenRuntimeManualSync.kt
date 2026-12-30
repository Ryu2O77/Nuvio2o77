package com.nuvio.app.features.player

import kotlin.math.abs
import kotlin.math.roundToLong

/** Nearby subtitle lines offered as sync references after a capture before expanding the list. */
internal const val SUBTITLE_AUTO_SYNC_VISIBLE_CUES = 8

/** Nearest lines sent to the desktop UI so its list can expand and scroll past the first page. */
internal const val SUBTITLE_AUTO_SYNC_EXPANDED_CUES = 40

/**
 * Stable identity of the subtitle the manual delay belongs to: the selected addon/local subtitle
 * URL or the built-in track id. Null when subtitles are off, which uses the video-wide delay.
 */
internal val PlayerScreenRuntime.activeSubtitleDelayKey: String?
    get() {
        if (useCustomSubtitles) {
            return selectedAddonSubtitle?.selectionKey ?: selectedAddonSubtitleId?.takeIf { it.isNotBlank() }
        }
        val index = activeSubtitleIndex
        if (index < 0) return null
        val track = availableSubtitleTracks.firstOrNull { it.index == index }
        val trackId = track?.id?.takeIf { it.isNotBlank() } ?: index.toString()
        return "track:$trackId"
    }

/** Delay that aligns [cue] to a reference captured at [capturedPositionMs], reaction included. */
internal fun subtitleAutoSyncCueDelayMs(capturedPositionMs: Long, cue: SubtitleSyncCue): Int =
    (capturedPositionMs - cue.startTimeMs - SUBTITLE_AUTO_SYNC_REACTION_COMPENSATION_MS)
        .toInt()
        .coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)

/**
 * Nearby lines for the captured position: the line that was on screen comes first, then the
 * closest starts before and after it. The desktop UI uses this same order through its indexes.
 */
internal fun nearestSubtitleSyncCues(
    state: SubtitleAutoSyncUiState,
    limit: Int = SUBTITLE_AUTO_SYNC_VISIBLE_CUES,
): List<SubtitleSyncCue> {
    val capturedPositionMs = state.capturedPositionMs ?: return emptyList()
    if (limit <= 0) return emptyList()
    return state.cues
        .sortedWith(
            compareBy<SubtitleSyncCue>(
                { if (it.startTimeMs <= capturedPositionMs && capturedPositionMs <= it.endTimeMs) 0 else 1 },
                { abs(it.startTimeMs - capturedPositionMs) },
            ),
        )
        .take(limit)
}

/** Longest line text sent to the carousel; sync only needs enough to recognise the line. */
private const val SUBTITLE_CAROUSEL_MAX_TEXT_LENGTH = 220

/** Upper bound on lines sent to the desktop UI so the controls state stays small. */
private const val SUBTITLE_CAROUSEL_MAX_CUES = 6_000

/** All lines in time order with their text collapsed to one line, ready for the carousel. */
internal fun subtitleCarouselCues(cues: List<SubtitleSyncCue>): List<PlayerControlSubtitleCarouselCue> =
    cues.asSequence()
        .sortedBy { it.startTimeMs }
        .take(SUBTITLE_CAROUSEL_MAX_CUES)
        .map { cue ->
            PlayerControlSubtitleCarouselCue(
                startMs = cue.startTimeMs,
                endMs = cue.endTimeMs,
                text = cue.text
                    .replace(Regex("\\s+"), " ")
                    .trim()
                    .take(SUBTITLE_CAROUSEL_MAX_TEXT_LENGTH),
            )
        }
        .toList()

/**
 * Opens the sync carousel: pauses playback on the frame the user wants to match (unless [pause] is
 * false, as in Live mode) and makes sure the subtitle lines are loaded. Closing it resumes playback
 * only if this call paused it.
 */
internal fun PlayerScreenRuntime.openSubtitleSyncCarousel(pause: Boolean = true) {
    val isPlaying = playbackSnapshot.isPlaying && !playbackSnapshot.isLoading
    if (pause && isPlaying && !isPartyControlLocked) {
        val positionMs = currentPlaybackPositionMs()
        shouldPlay = false
        playerController?.pause()
        publishPartyPlayback(positionMs = positionMs)
        subtitleCarouselResumeAfterClose = true
    }
    loadSubtitleAutoSyncCues()
}

internal fun PlayerScreenRuntime.closeSubtitleSyncCarousel() {
    if (!subtitleCarouselResumeAfterClose) return
    subtitleCarouselResumeAfterClose = false
    if (isPartyControlLocked) return
    shouldPlay = true
    playerController?.play()
    publishPartyPlayback(positionMs = currentPlaybackPositionMs())
}

/**
 * "Go to this line": jumps the video to [targetMs] and plays from there, so the line can be
 * checked by ear. The carousel stays open and the video is no longer paused by it.
 */
internal fun PlayerScreenRuntime.seekSubtitleSyncCarousel(targetMs: Long) {
    if (isPartyControlLocked) return
    val durationMs = playbackSnapshot.durationMs
    val seekMs = if (durationMs > 0L) targetMs.coerceIn(0L, durationMs - 1) else targetMs.coerceAtLeast(0L)
    subtitleCarouselResumeAfterClose = false
    playerController?.seekTo(seekMs)
    shouldPlay = true
    playerController?.play()
    scheduleProgressSyncAfterSeek()
    publishPartyPlayback(positionMs = seekMs)
}

internal fun formatSubtitleDelay(delayMs: Int): String {
    val sign = if (delayMs >= 0) "+" else "-"
    val absoluteMs = abs(delayMs)
    val seconds = absoluteMs / 1000
    val millis = absoluteMs % 1000
    return "$sign$seconds.${millis.toString().padStart(3, '0')}s"
}

/** Editable text shown while the delay field is focused: seconds with a sign, no unit suffix. */
internal fun formatSubtitleDelayInput(delayMs: Int): String =
    formatSubtitleDelay(delayMs).removeSuffix("s")

private val SUBTITLE_DELAY_INPUT_REGEX = Regex("""^-?(\d+(\.\d*)?|\.\d+)$""")

/**
 * Parses what the user typed into the delay field. Bare numbers are seconds (the same unit the
 * field shows), a trailing `s` is also accepted, and `ms` switches to milliseconds. Commas work
 * as decimal separators. Returns null when the text is not a valid number.
 */
internal fun parseSubtitleDelayInput(raw: String): Int? {
    var text = raw.trim().lowercase().replace(',', '.')
    if (text.isEmpty()) return null
    val multiplier: Double
    when {
        text.endsWith("ms") -> {
            multiplier = 1.0
            text = text.dropLast(2).trim()
        }
        text.endsWith("s") -> {
            multiplier = 1_000.0
            text = text.dropLast(1).trim()
        }
        else -> multiplier = 1_000.0
    }
    if (text.startsWith("+")) text = text.substring(1)
    if (!SUBTITLE_DELAY_INPUT_REGEX.matches(text)) return null
    val value = text.toDoubleOrNull()?.takeIf { it.isFinite() } ?: return null
    val millis = value * multiplier
    if (!millis.isFinite() || millis < Int.MIN_VALUE || millis > Int.MAX_VALUE) return null
    return millis.roundToLong().toInt()
}

/** AutoSync's delay for the subtitle it chose, or 0 when the user switched to another one. */
internal val PlayerScreenRuntime.activeSubtitleAutoSyncBaseDelayMs: Int
    get() = if (subtitleAutoSyncBaseDelayKey == activeSubtitleDelayKey) subtitleAutoSyncBaseDelayMs else 0

/** AutoSync's own delay plus the user's manual offset, clamped to the player's delay range. */
internal val PlayerScreenRuntime.totalSubtitleDelayMs: Int
    get() = (activeSubtitleAutoSyncBaseDelayMs + subtitleDelayMs)
        .coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)

/** Pushes the combined delay to the player without cancelling any AutoSync run in progress. */
internal fun PlayerScreenRuntime.applyActiveSubtitleDelay() {
    playerController?.setSubtitleDelayMs(totalSubtitleDelayMs)
}

/** Saves the manual delay for the active subtitle (or the video-wide fallback when none is active). */
internal fun PlayerScreenRuntime.persistSubtitleDelay(delayMs: Int) {
    val clamped = delayMs.coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)
    PlayerTrackPreferenceStorage.saveSubtitleDelayMs(
        playbackSession.videoId,
        activeSubtitleDelayKey,
        clamped,
    )
}

/** Restores the saved delay of the active subtitle, falling back to the video-wide delay. */
internal fun PlayerScreenRuntime.restoreSubtitleDelayForActiveSubtitle() {
    val videoId = playbackSession.videoId
    val key = activeSubtitleDelayKey
    val stored = key?.let { PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, it) }
        ?: PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId)
        ?: 0
    subtitleDelayMs = stored.coerceIn(SUBTITLE_DELAY_MIN_MS, SUBTITLE_DELAY_MAX_MS)
}
