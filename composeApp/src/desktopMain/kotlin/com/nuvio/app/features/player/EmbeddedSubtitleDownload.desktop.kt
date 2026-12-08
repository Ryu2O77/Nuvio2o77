package com.nuvio.app.features.player

import com.nuvio.app.features.player.desktop.NativePlayerController
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.io.File
import java.net.URI
import java.util.concurrent.TimeUnit

private const val FFMPEG_TIMEOUT_MINUTES = 10L
private const val MAX_CAPTURED_ERROR_CHARS = 4_000

private val isWindows: Boolean =
    System.getProperty("os.name").orEmpty().lowercase().contains("win")

private val isMac: Boolean =
    System.getProperty("os.name").orEmpty().lowercase().let { it.contains("mac") || it.contains("darwin") }

/**
 * Solo se cachea el acierto: si FFmpeg no está instalado, el siguiente intento
 * vuelve a buscarlo (por ejemplo tras instalarlo con WinGet sin reiniciar).
 * El PATH del proceso no cambia, pero sí las rutas habituales.
 */
private val ffmpegExecutableLock = Any()
private var ffmpegExecutableCache: File? = null

private fun resolveFfmpegExecutable(): File? {
    ffmpegExecutableCache?.let { return it }
    synchronized(ffmpegExecutableLock) {
        ffmpegExecutableCache?.let { return it }
        return locateFfmpeg()?.also { ffmpegExecutableCache = it }
    }
}

internal actual suspend fun extractEmbeddedSubtitle(
    sourceUrl: String,
    sourceHeaders: Map<String, String>,
    subtitleOrdinal: Int,
    preferredAss: Boolean,
): EmbeddedSubtitleExtractionResult {
    val ffmpeg = resolveFfmpegExecutable() ?: return EmbeddedSubtitleExtractionResult.Unavailable
    if (subtitleOrdinal < 0) return EmbeddedSubtitleExtractionResult.Failed("invalid subtitle ordinal")

    return withContext(Dispatchers.IO) {
        val extension = if (preferredAss) "ass" else "srt"
        val output = runCatching { File.createTempFile("nuvio-embedded-subtitle-", ".$extension") }
            .getOrElse { return@withContext EmbeddedSubtitleExtractionResult.Failed(it.message) }
        try {
            val command = buildFfmpegCommand(
                ffmpeg = ffmpeg,
                sourceUrl = sourceUrl,
                sourceHeaders = sourceHeaders,
                subtitleOrdinal = subtitleOrdinal,
                preferredAss = preferredAss,
                output = output,
            )
            val process = runCatching { ProcessBuilder(command).redirectErrorStream(true).start() }
                .getOrElse { return@withContext EmbeddedSubtitleExtractionResult.Failed(it.message) }
            val capturedError = StringBuilder()
            val drain = Thread {
                runCatching {
                    process.inputStream.bufferedReader(Charsets.UTF_8).useLines { lines ->
                        lines.forEach { line ->
                            if (capturedError.length < MAX_CAPTURED_ERROR_CHARS) {
                                capturedError.append(line).append('\n')
                            }
                        }
                    }
                }
            }.apply {
                isDaemon = true
                name = "nuvio-ffmpeg-output"
            }
            drain.start()
            val finished = process.waitFor(FFMPEG_TIMEOUT_MINUTES, TimeUnit.MINUTES)
            if (!finished) {
                process.destroyForcibly()
                return@withContext EmbeddedSubtitleExtractionResult.Failed("ffmpeg timeout")
            }
            drain.join(2_000)
            val errorText = capturedError.toString().trim().ifBlank { null }
            if (process.exitValue() != 0) {
                return@withContext EmbeddedSubtitleExtractionResult.Failed(errorText)
            }
            val bytes = runCatching { output.readBytes() }
                .getOrElse { return@withContext EmbeddedSubtitleExtractionResult.Failed(it.message) }
            if (bytes.isEmpty()) {
                return@withContext EmbeddedSubtitleExtractionResult.Failed(errorText ?: "empty output")
            }
            EmbeddedSubtitleExtractionResult.Success(bytes = bytes, extension = extension)
        } finally {
            output.delete()
        }
    }
}

private fun buildFfmpegCommand(
    ffmpeg: File,
    sourceUrl: String,
    sourceHeaders: Map<String, String>,
    subtitleOrdinal: Int,
    preferredAss: Boolean,
    output: File,
): List<String> = buildList {
    add(ffmpeg.absolutePath)
    add("-hide_banner")
    add("-nostdin")
    add("-loglevel")
    add("error")
    add("-y")
    val input = normalizeInput(sourceUrl)
    if (input.startsWith("http://", ignoreCase = true) || input.startsWith("https://", ignoreCase = true)) {
        val headerLines = sourceHeaders.entries
            .filter { (key, value) ->
                key.isNotBlank() && value.isNotBlank() && !key.equals("User-Agent", ignoreCase = true)
            }
            .joinToString("\r\n") { (key, value) -> "$key: $value" }
        if (headerLines.isNotBlank()) {
            add("-headers")
            add("$headerLines\r\n")
        }
        sourceHeaders.entries
            .firstOrNull { it.key.equals("User-Agent", ignoreCase = true) && it.value.isNotBlank() }
            ?.let { (_, value) ->
                add("-user_agent")
                add(value)
            }
        add("-reconnect")
        add("1")
        add("-reconnect_streamed")
        add("1")
        add("-rw_timeout")
        add("15000000")
    }
    add("-i")
    add(input)
    add("-map")
    add("0:s:$subtitleOrdinal")
    add("-c:s")
    add(if (preferredAss) "copy" else "srt")
    add("-f")
    add(if (preferredAss) "ass" else "srt")
    add(output.absolutePath)
}

private fun normalizeInput(url: String): String {
    val trimmed = url.trim()
    if (!trimmed.startsWith("file:", ignoreCase = true)) return trimmed
    return runCatching { File(URI(trimmed)).absolutePath }.getOrDefault(trimmed)
}

private fun locateFfmpeg(): File? {
    val names = if (isWindows) listOf("ffmpeg.exe", "ffmpeg") else listOf("ffmpeg")

    sequenceOf(
        System.getenv("NUVIO_FFMPEG"),
        System.getProperty("nuvio.ffmpeg"),
    )
        .filterNotNull()
        .map { it.trim() }
        .filter { it.isNotEmpty() }
        .map(::File)
        .firstOrNull { it.isFile }
        ?.let { return it }

    applicationDirectories().forEach { directory ->
        names.forEach { name ->
            File(directory, name).takeIf { it.isFile }?.let { return it }
            File(directory, "ffmpeg/$name").takeIf { it.isFile }?.let { return it }
        }
    }

    val path = System.getenv("PATH").orEmpty()
    path.split(File.pathSeparatorChar)
        .asSequence()
        .map { it.trim() }
        .filter { it.isNotEmpty() }
        .forEach { entry ->
            names.forEach { name ->
                File(entry, name).takeIf { it.isFile }?.let { return it }
            }
        }

    knownFfmpegLocations().firstOrNull { it.isFile }?.let { return it }

    return null
}

private fun applicationDirectories(): List<File> {
    val directories = LinkedHashSet<File>()
    System.getProperty("jpackage.app-path")
        ?.takeIf { it.isNotBlank() }
        ?.let { File(it).parentFile }
        ?.let(directories::add)
    System.getProperty("compose.application.resources.dir")
        ?.takeIf { it.isNotBlank() }
        ?.let(::File)
        ?.let(directories::add)
    runCatching {
        File(NativePlayerController::class.java.protectionDomain.codeSource.location.toURI())
            .let { if (it.isFile) it.parentFile else it }
            ?.let(directories::add)
    }
    runCatching { File(System.getProperty("user.dir").orEmpty()) }
        .getOrNull()
        ?.let(directories::add)
    if (isMac) {
        directories.add(File("/Applications/Nuvio.app/Contents/MacOS"))
        directories.add(File("/Applications/Nuvio.app/Contents/Resources"))
    }
    return directories.filter { it.isDirectory }
}

private fun knownFfmpegLocations(): List<File> {
    val locations = mutableListOf<File>()
    if (isWindows) {
        System.getenv("LOCALAPPDATA")
            ?.takeIf { it.isNotBlank() }
            ?.let { locations.add(File(it, "Microsoft/WinGet/Links/ffmpeg.exe")) }
        System.getenv("ProgramFiles")
            ?.takeIf { it.isNotBlank() }
            ?.let { locations.add(File(it, "ffmpeg/bin/ffmpeg.exe")) }
        System.getenv("ProgramData")
            ?.takeIf { it.isNotBlank() }
            ?.let { locations.add(File(it, "chocolatey/bin/ffmpeg.exe")) }
        locations.add(File("C:/ffmpeg/bin/ffmpeg.exe"))
    } else {
        locations.add(File("/usr/bin/ffmpeg"))
        locations.add(File("/usr/local/bin/ffmpeg"))
        locations.add(File("/snap/bin/ffmpeg"))
        locations.add(File("/opt/homebrew/bin/ffmpeg"))
        locations.add(File("/opt/local/bin/ffmpeg"))
    }
    return locations
}
