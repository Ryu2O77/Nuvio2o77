package com.nuvio.app.features.player

import org.junit.Test
import kotlin.test.assertEquals
import kotlin.test.assertNull

class ManualSubtitleSyncTest {
    @Test
    fun nearestCuesPutTheLineOnScreenFirstThenClosestStarts() {
        val state = SubtitleAutoSyncUiState(
            capturedPositionMs = 10_000L,
            cues = listOf(
                SubtitleSyncCue(startTimeMs = 12_000L, endTimeMs = 13_000L, text = "after-close"),
                SubtitleSyncCue(startTimeMs = 9_500L, endTimeMs = 10_500L, text = "on-screen"),
                SubtitleSyncCue(startTimeMs = 7_000L, endTimeMs = 8_000L, text = "before"),
                SubtitleSyncCue(startTimeMs = 13_000L, endTimeMs = 14_000L, text = "after-far"),
            ),
        )

        assertEquals(
            listOf("on-screen", "after-close", "before", "after-far"),
            nearestSubtitleSyncCues(state).map { it.text },
        )
    }

    @Test
    fun nearestCuesAreCappedAtEight() {
        val cues = (0 until 20).map { index ->
            SubtitleSyncCue(startTimeMs = index * 1_000L, endTimeMs = index * 1_000L + 900L, text = "line-$index")
        }
        val state = SubtitleAutoSyncUiState(capturedPositionMs = 10_000L, cues = cues)

        val nearest = nearestSubtitleSyncCues(state)

        assertEquals(SUBTITLE_AUTO_SYNC_VISIBLE_CUES, nearest.size)
        assertEquals(SUBTITLE_AUTO_SYNC_VISIBLE_CUES, 8)
        assertEquals("line-10", nearest.first().text)

        // Expanding the list exposes more nearby lines without changing their ranking.
        val expanded = nearestSubtitleSyncCues(state, limit = SUBTITLE_AUTO_SYNC_EXPANDED_CUES)
        assertEquals(20, expanded.size)
        assertEquals("line-10", expanded.first().text)
    }

    @Test
    fun delayInputRoundTripsAndAcceptsSecondsOrMilliseconds() {
        assertEquals("+1.230", formatSubtitleDelayInput(1_230))
        assertEquals("-0.500", formatSubtitleDelayInput(-500))
        assertEquals(1_230, parseSubtitleDelayInput(formatSubtitleDelayInput(1_230)))
        assertEquals(-500, parseSubtitleDelayInput(formatSubtitleDelayInput(-500)))
        assertEquals(1_230, parseSubtitleDelayInput("1.23"))
        assertEquals(1_230, parseSubtitleDelayInput("+1.23s"))
        assertEquals(1_230, parseSubtitleDelayInput("1,23"))
        assertEquals(-500, parseSubtitleDelayInput("-0.5"))
        assertEquals(250, parseSubtitleDelayInput("250ms"))
        assertEquals(250, parseSubtitleDelayInput(" 250 ms "))
        assertEquals(0, parseSubtitleDelayInput("0"))
        assertNull(parseSubtitleDelayInput(""))
        assertNull(parseSubtitleDelayInput("abc"))
        assertNull(parseSubtitleDelayInput("1.2.3"))
        assertNull(parseSubtitleDelayInput("--1"))
    }

    @Test
    fun nearestCuesAreEmptyWithoutACapture() {
        val state = SubtitleAutoSyncUiState(
            cues = listOf(SubtitleSyncCue(startTimeMs = 1_000L, text = "line")),
        )

        assertEquals(emptyList(), nearestSubtitleSyncCues(state))
    }

    @Test
    fun cueDelayAlignsLineStartWithCaptureAndSubtractsReactionTime() {
        val cue = SubtitleSyncCue(startTimeMs = 10_000L, text = "line")

        assertEquals(
            4_700,
            subtitleAutoSyncCueDelayMs(capturedPositionMs = 15_000L, cue = cue),
        )
        assertEquals(
            SUBTITLE_DELAY_MIN_MS,
            subtitleAutoSyncCueDelayMs(capturedPositionMs = 0L, cue = SubtitleSyncCue(startTimeMs = 999_000L, text = "far")),
        )
        assertEquals(
            SUBTITLE_DELAY_MAX_MS,
            subtitleAutoSyncCueDelayMs(capturedPositionMs = 999_000L, cue = SubtitleSyncCue(startTimeMs = 0L, text = "far")),
        )
        // Gaps longer than a minute between dialogue lines keep their real offset instead of
        // being capped at the old one-minute limit.
        assertEquals(
            74_700,
            subtitleAutoSyncCueDelayMs(capturedPositionMs = 75_000L, cue = SubtitleSyncCue(startTimeMs = 0L, text = "far")),
        )
        assertEquals(600_000, SUBTITLE_DELAY_MAX_MS)
        assertEquals(-600_000, SUBTITLE_DELAY_MIN_MS)
    }

    @Test
    fun delayFormattingMatchesTheQuickSyncHud() {
        assertEquals("+0.000s", formatSubtitleDelay(0))
        assertEquals("+1.230s", formatSubtitleDelay(1_230))
        assertEquals("-0.500s", formatSubtitleDelay(-500))
        assertEquals("-1.000s", formatSubtitleDelay(-1_000))
    }

    @Test
    fun perSubtitleDelayIsStoredSeparatelyFromTheVideoFallback() {
        val videoId = "manual-sync-test-${System.nanoTime()}"
        PlayerTrackPreferenceStorage.saveSubtitleDelayMs(videoId, 250)

        assertNull(PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, "https://example.com/a.srt"))

        PlayerTrackPreferenceStorage.saveSubtitleDelayMs(videoId, "https://example.com/a.srt", 1_200)
        PlayerTrackPreferenceStorage.saveSubtitleDelayMs(videoId, "https://example.com/b.srt", -400)

        assertEquals(1_200, PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, "https://example.com/a.srt"))
        assertEquals(-400, PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, "https://example.com/b.srt"))
        assertNull(PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, "https://example.com/c.srt"))
        // The unkeyed write stays as the fallback for subtitles that never had their own delay.
        assertEquals(250, PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId))

        PlayerTrackPreferenceStorage.saveSubtitleDelayMs(videoId, "  ", 900)
        assertEquals(900, PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId))
        assertEquals(1_200, PlayerTrackPreferenceStorage.loadSubtitleDelayMs(videoId, "https://example.com/a.srt"))
    }

    @Test
    fun subtitleDelayStorageIdIgnoresBlankKeys() {
        assertEquals("url", subtitleDelayStorageId(" url "))
        assertNull(subtitleDelayStorageId(null))
        assertNull(subtitleDelayStorageId("   "))
    }
}
