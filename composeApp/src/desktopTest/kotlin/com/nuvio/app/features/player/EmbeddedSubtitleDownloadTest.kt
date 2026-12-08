package com.nuvio.app.features.player

import kotlinx.coroutines.runBlocking
import java.io.File
import java.nio.file.Files
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue

/**
 * Integration test for the experimental embedded-subtitle extraction.
 *
 * It needs FFmpeg: set `NUVIO_FFMPEG` to the executable before running the test task.
 * Without it the test is a no-op so regular test runs stay independent from FFmpeg.
 */
class EmbeddedSubtitleDownloadTest {
    private val ffmpeg: File? = (System.getProperty("nuvio.ffmpeg") ?: System.getenv("NUVIO_FFMPEG"))
        ?.trim()
        ?.takeIf { it.isNotEmpty() }
        ?.let(::File)
        ?.takeIf { it.isFile }

    @Test
    fun extracts_embedded_text_track_as_srt() = runBlocking {
        val ffmpeg = ffmpeg ?: return@runBlocking
        val workDir = Files.createTempDirectory("nuvio-embedded-subtitle").toFile()
        try {
            val video = createVideoWithSubtitle(ffmpeg, workDir, "out_srt.mkv", "srt")
            val result = extractEmbeddedSubtitle(
                sourceUrl = video.toURI().toString(),
                sourceHeaders = emptyMap(),
                subtitleOrdinal = 0,
                preferredAss = false,
            )
            assertTrue(result is EmbeddedSubtitleExtractionResult.Success, "expected success, got $result")
            result as EmbeddedSubtitleExtractionResult.Success
            assertEquals("srt", result.extension)
            assertTrue(
                result.bytes.decodeToString().contains("Hello embedded subtitle"),
                "extracted subtitle does not contain the cue text",
            )
        } finally {
            workDir.deleteRecursively()
        }
    }

    @Test
    fun keeps_ass_track_when_requested() = runBlocking {
        val ffmpeg = ffmpeg ?: return@runBlocking
        val workDir = Files.createTempDirectory("nuvio-embedded-subtitle").toFile()
        try {
            val video = createVideoWithSubtitle(ffmpeg, workDir, "out_ass.mkv", "ass")
            val result = extractEmbeddedSubtitle(
                sourceUrl = video.toURI().toString(),
                sourceHeaders = emptyMap(),
                subtitleOrdinal = 0,
                preferredAss = true,
            )
            assertTrue(result is EmbeddedSubtitleExtractionResult.Success, "expected success, got $result")
            result as EmbeddedSubtitleExtractionResult.Success
            assertEquals("ass", result.extension)
            assertTrue(
                result.bytes.decodeToString().contains("[Script Info]"),
                "extracted ASS file has no script header",
            )
        } finally {
            workDir.deleteRecursively()
        }
    }

    private fun createVideoWithSubtitle(
        ffmpeg: File,
        workDir: File,
        outputName: String,
        subtitleCodec: String,
    ): File {
        val subtitle = File(workDir, "subs.srt")
        subtitle.writeText(
            """
            1
            00:00:00,500 --> 00:00:02,000
            Hello embedded subtitle

            2
            00:00:02,500 --> 00:00:04,000
            Second line
            """.trimIndent(),
        )
        val video = File(workDir, "video.mp4")
        run(
            ffmpeg.absolutePath,
            "-hide_banner", "-loglevel", "error", "-y",
            "-f", "lavfi", "-i", "color=c=black:s=320x240:d=5:r=10",
            "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
            "-t", "5",
            "-c:v", "libx264", "-preset", "ultrafast",
            "-c:a", "aac", "-shortest",
            video.absolutePath,
        )
        val muxed = File(workDir, outputName)
        run(
            ffmpeg.absolutePath,
            "-hide_banner", "-loglevel", "error", "-y",
            "-i", video.absolutePath,
            "-i", subtitle.absolutePath,
            "-map", "0", "-map", "1",
            "-c:v", "copy", "-c:a", "copy",
            "-c:s", subtitleCodec,
            "-metadata:s:s:0", "language=eng",
            muxed.absolutePath,
        )
        return muxed
    }

    private fun run(vararg command: String) {
        val process = ProcessBuilder(*command)
            .redirectErrorStream(true)
            .start()
        val output = process.inputStream.bufferedReader().readText()
        check(process.waitFor() == 0) { "command failed: ${command.joinToString(" ")}\n$output" }
    }
}
