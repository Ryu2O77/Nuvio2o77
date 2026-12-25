package com.nuvio.app.features.settings

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.nuvio.app.core.ui.DialogButton
import com.nuvio.app.core.ui.DialogButtons
import com.nuvio.app.core.ui.DialogOption
import com.nuvio.app.core.ui.DialogSurface
import com.nuvio.app.core.ui.NuvioToastController
import com.nuvio.app.features.downloads.DownloadsRepository
import com.nuvio.app.features.fork.ForkSettingsRepository
import com.nuvio.app.features.fork.VideoCacheReleaseMode
import com.nuvio.app.features.player.AnimeUpscalerMode
import com.nuvio.app.features.player.PlayerSettingsRepository
import com.nuvio.app.features.streams.ContinueWatchingStreamsPrefetcher
import com.nuvio.app.features.streams.MuxedSubtitleLanguageOptions
import com.nuvio.app.isDesktop
import nuvio.composeapp.generated.resources.Res
import nuvio.composeapp.generated.resources.action_done
import org.jetbrains.compose.resources.stringResource

private val prefetchCountOptions = listOf(5, 10, 15, 20)
private val prefetchTtlOptions = listOf(3, 6, 12, 24, 48)
private val nextEpisodeMinutesOptions = listOf(0, 1, 2, 3, 5, 10, 15, 30)

internal fun LazyListScope.forkSettingsContent(isTablet: Boolean) {
    item {
        ForkSettingsSectionContent(isTablet = isTablet)
    }
}

@Composable
private fun ForkSettingsSectionContent(isTablet: Boolean) {
    LaunchedEffect(Unit) {
        ForkSettingsRepository.ensureLoaded()
        PlayerSettingsRepository.ensureLoaded()
    }

    val forkSettings by ForkSettingsRepository.uiState.collectAsStateWithLifecycle()
    val playerSettings by PlayerSettingsRepository.uiState.collectAsStateWithLifecycle()
    var showAnimeUpscalerDialog by remember { mutableStateOf(false) }
    var showPrefetchCountDialog by remember { mutableStateOf(false) }
    var showPrefetchTtlDialog by remember { mutableStateOf(false) }
    var showNextEpisodeMinutesDialog by remember { mutableStateOf(false) }
    var showVideoCacheReleaseDialog by remember { mutableStateOf(false) }
    var showMuxedSubtitleLanguagesDialog by remember { mutableStateOf(false) }
    var showEmbeddedSubtitleHelpDialog by remember { mutableStateOf(false) }

    Column(verticalArrangement = Arrangement.spacedBy(if (isTablet) 18.dp else 12.dp)) {
        if (isDesktop) {
            SettingsSection(title = "Anime4K", isTablet = isTablet) {
                SettingsGroup(isTablet = isTablet) {
                    SettingsSwitchRow(
                        title = "Enable Anime4K",
                        description = "Upscales anime with shaders. Uses more GPU.",
                        checked = playerSettings.animeUpscalerEnabled,
                        isTablet = isTablet,
                        onCheckedChange = PlayerSettingsRepository::setAnimeUpscalerEnabled,
                    )
                    if (playerSettings.animeUpscalerEnabled) {
                        SettingsGroupDivider(isTablet = isTablet)
                        SettingsNavigationRow(
                            title = "Anime4K mode",
                            description = playerSettings.animeUpscalerMode.label,
                            isTablet = isTablet,
                            onClick = { showAnimeUpscalerDialog = true },
                        )
                    }
                }
            }
        }

        SettingsSection(title = "External subtitles", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Subtitle drag and drop",
                    description = "Lets you drop subtitle files onto the player.",
                    checked = forkSettings.subtitleDragDropEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setSubtitleDragDropEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Load subtitle button",
                    description = "Shows the load-subtitle-from-file button in the player controls.",
                    checked = forkSettings.subtitleLoadFileEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setSubtitleLoadFileEnabled,
                )
            }
        }

        if (isDesktop) {
            SettingsSection(title = "Embedded subtitles (experimental)", isTablet = isTablet) {
                SettingsGroup(isTablet = isTablet) {
                    SettingsSwitchRow(
                        title = "Enable embedded subtitle extraction",
                        description = "Lets you download the text tracks included in the video. Requires FFmpeg; off by default.",
                        checked = forkSettings.embeddedSubtitleDownloadEnabled,
                        isTablet = isTablet,
                        onCheckedChange = ForkSettingsRepository::setEmbeddedSubtitleDownloadEnabled,
                    )
                    if (forkSettings.embeddedSubtitleDownloadEnabled) {
                        SettingsGroupDivider(isTablet = isTablet)
                        SettingsNavigationRow(
                            title = "How to make it work",
                            description = "Install FFmpeg, place it where Nuvio2o77 can find it, and restart the app.",
                            isTablet = isTablet,
                            onClick = { showEmbeddedSubtitleHelpDialog = true },
                        )
                    }
                }
            }
        }

        SettingsSection(title = "Muxed subtitles in the stream list", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Probe subtitles button",
                    description = "Every stream with a direct link shows a SUBS button that reads its file and lists the embedded languages. Nothing is probed automatically.",
                    checked = forkSettings.muxedSubtitleBadgeEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setMuxedSubtitleBadgeEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Languages to show",
                    description = muxedSubtitleFilterLabel(forkSettings.muxedSubtitleLanguages),
                    isTablet = isTablet,
                    onClick = { showMuxedSubtitleLanguagesDialog = true },
                )
            }
        }
        SettingsSection(title = "Continue Watching", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Prefetch Continue Watching streams",
                    description = "Downloads the sources for the first titles in the background so they open faster.",
                    checked = forkSettings.continueWatchingPrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setContinueWatchingPrefetchEnabled,
                )
                if (forkSettings.continueWatchingPrefetchEnabled) {
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Number of titles",
                        description = "${forkSettings.continueWatchingPrefetchCount} titles",
                        isTablet = isTablet,
                        onClick = { showPrefetchCountDialog = true },
                    )
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Cache duration",
                        description = "${forkSettings.continueWatchingPrefetchTtlHours} hours",
                        isTablet = isTablet,
                        onClick = { showPrefetchTtlDialog = true },
                    )
                }
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Clear stream cache",
                    description = "Removes the saved addon responses.",
                    isTablet = isTablet,
                    onClick = {
                        ContinueWatchingStreamsPrefetcher.clearCache()
                        NuvioToastController.show("Stream cache cleared")
                    },
                )
            }
        }
        SettingsSection(title = "Next episode", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Prefetch next episode sources",
                    description = "Queries the sources as soon as the next episode is known so the panel opens instantly.",
                    checked = forkSettings.nextEpisodePrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodePrefetchEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Hide popup thumbnail",
                    description = "The next-episode prompt at the end of the video shows only the title and the play button.",
                    checked = forkSettings.nextEpisodeThumbnailHidden,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeThumbnailHidden,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Hide popup title",
                    description = "The next-episode prompt hides the episode name and keeps the header and play button.",
                    checked = forkSettings.nextEpisodeTitleHidden,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeTitleHidden,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Also cache the video",
                    description = "Downloads the next episode's video in the background. It pauses itself when the current playback needs bandwidth. It can take several GB.",
                    checked = forkSettings.nextEpisodeVideoPrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeVideoPrefetchEnabled,
                )
                if (forkSettings.nextEpisodeVideoPrefetchEnabled) {
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Start downloading the video",
                        description = if (forkSettings.nextEpisodePrefetchMinutes == 0) {
                            "Immediately"
                        } else {
                            "${forkSettings.nextEpisodePrefetchMinutes} minutes after playback starts"
                        },
                        isTablet = isTablet,
                        onClick = { showNextEpisodeMinutesDialog = true },
                    )
                }
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Release video cache on close",
                    description = forkSettings.videoCacheReleaseOnPlayerClose.description,
                    isTablet = isTablet,
                    onClick = { showVideoCacheReleaseDialog = true },
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Clear video cache",
                    description = "Removes the prefetched next-episode videos.",
                    isTablet = isTablet,
                    onClick = {
                        ContinueWatchingStreamsPrefetcher.cancelVideoPrefetch()
                        DownloadsRepository.clearPrefetchCache()
                        NuvioToastController.show("Video cache cleared")
                    },
                )
            }
        }
    }

    if (showNextEpisodeMinutesDialog) {
        DialogSurface(
            onDismissRequest = { showNextEpisodeMinutesDialog = false },
            title = "Start downloading the video",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                nextEpisodeMinutesOptions.forEach { minutes ->
                    DialogOption(
                        text = if (minutes == 0) "Immediately" else "$minutes minutes after playback starts",
                        selected = forkSettings.nextEpisodePrefetchMinutes == minutes,
                        onClick = {
                            ForkSettingsRepository.setNextEpisodePrefetchMinutes(minutes)
                            showNextEpisodeMinutesDialog = false
                        },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showNextEpisodeMinutesDialog = false },
                )
            }
        }
    }

    if (showVideoCacheReleaseDialog) {
        DialogSurface(
            onDismissRequest = { showVideoCacheReleaseDialog = false },
            title = "Release video cache on close",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                VideoCacheReleaseMode.entries.forEach { mode ->
                    DialogOption(
                        text = mode.label,
                        description = mode.description,
                        selected = forkSettings.videoCacheReleaseOnPlayerClose == mode,
                        onClick = {
                            ForkSettingsRepository.setVideoCacheReleaseOnPlayerClose(mode)
                            showVideoCacheReleaseDialog = false
                        },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showVideoCacheReleaseDialog = false },
                )
            }
        }
    }

    if (showAnimeUpscalerDialog) {
        DialogSurface(
            onDismissRequest = { showAnimeUpscalerDialog = false },
            title = "Anime4K mode",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                AnimeUpscalerMode.entries.forEach { mode ->
                    DialogOption(
                        text = mode.label,
                        description = mode.description,
                        selected = playerSettings.animeUpscalerMode == mode,
                        onClick = {
                            PlayerSettingsRepository.setAnimeUpscalerMode(mode)
                            showAnimeUpscalerDialog = false
                        },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showAnimeUpscalerDialog = false },
                )
            }
        }
    }

    if (showPrefetchCountDialog) {
        DialogSurface(
            onDismissRequest = { showPrefetchCountDialog = false },
            title = "Number of titles",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                prefetchCountOptions.forEach { count ->
                    DialogOption(
                        text = "$count titles",
                        selected = forkSettings.continueWatchingPrefetchCount == count,
                        onClick = {
                            ForkSettingsRepository.setContinueWatchingPrefetchCount(count)
                            showPrefetchCountDialog = false
                        },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showPrefetchCountDialog = false },
                )
            }
        }
    }

    if (showPrefetchTtlDialog) {
        DialogSurface(
            onDismissRequest = { showPrefetchTtlDialog = false },
            title = "Cache duration",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                prefetchTtlOptions.forEach { hours ->
                    DialogOption(
                        text = "$hours hours",
                        selected = forkSettings.continueWatchingPrefetchTtlHours == hours,
                        onClick = {
                            ForkSettingsRepository.setContinueWatchingPrefetchTtlHours(hours)
                            showPrefetchTtlDialog = false
                        },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showPrefetchTtlDialog = false },
                )
            }
        }
    }

    if (showMuxedSubtitleLanguagesDialog) {
        DialogSurface(
            onDismissRequest = { showMuxedSubtitleLanguagesDialog = false },
            title = "Languages to show",
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 380.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                DialogOption(
                    text = "All languages",
                    selected = forkSettings.muxedSubtitleLanguages.isEmpty(),
                    onClick = ForkSettingsRepository::clearMuxedSubtitleLanguages,
                )
                MuxedSubtitleLanguageOptions.forEach { option ->
                    DialogOption(
                        text = option.label,
                        selected = option.code in forkSettings.muxedSubtitleLanguages,
                        role = Role.Checkbox,
                        onClick = { ForkSettingsRepository.toggleMuxedSubtitleLanguage(option.code) },
                    )
                }
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showMuxedSubtitleLanguagesDialog = false },
                )
            }
        }
    }

    if (showEmbeddedSubtitleHelpDialog) {
        DialogSurface(
            onDismissRequest = { showEmbeddedSubtitleHelpDialog = false },
            title = "Making extraction work",
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 420.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text(
                    text = "Nuvio2o77 does not bundle FFmpeg. Extraction only works if FFmpeg is installed and the app can find it. Only text tracks are supported (SRT, ASS/SSA, WebVTT).",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "1. Install FFmpeg:\n• Windows: winget install --id Gyan.FFmpeg -e\n• Linux (Ubuntu/Debian): sudo apt install ffmpeg",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "2. Check that it responds by running in a terminal:\nffmpeg -version",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "3. Where to place it (Nuvio2o77 checks these in order):\n" +
                        "• NUVIO_FFMPEG environment variable with the full path to the executable, e.g. C:\\ffmpeg\\bin\\ffmpeg.exe.\n" +
                        "• The app folder: C:\\Program Files\\Nuvio2o77\\ffmpeg.exe or C:\\Program Files\\Nuvio2o77\\ffmpeg\\ffmpeg.exe. On Linux, next to the Nuvio2o77 executable or the AppImage.\n" +
                        "• Your system PATH.\n" +
                        "• Usual installs: %LOCALAPPDATA%\\Microsoft\\WinGet\\Links\\ffmpeg.exe, C:\\Program Files\\ffmpeg\\bin\\ffmpeg.exe, C:\\ProgramData\\chocolatey\\bin\\ffmpeg.exe, C:\\ffmpeg\\bin\\ffmpeg.exe. On Linux: /usr/bin, /usr/local/bin, /snap/bin, /opt/homebrew/bin and /opt/local/bin.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "4. Restart Nuvio2o77 after installing, moving or updating FFmpeg so it picks up the new location.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "5. Open the player's subtitle menu and use the download button on an embedded track.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "Image tracks such as PGS, VobSub or DVB need OCR and are not supported.",
                    style = MaterialTheme.typography.bodyMedium,
                )
            }

            DialogButtons {
                DialogButton(
                    text = stringResource(Res.string.action_done),
                    onClick = { showEmbeddedSubtitleHelpDialog = false },
                )
            }
        }
    }
}

private fun muxedSubtitleFilterLabel(selected: Set<String>): String {
    if (selected.isEmpty()) return "All languages"
    return MuxedSubtitleLanguageOptions
        .filter { it.code in selected }
        .joinToString(", ") { it.label }
        .ifBlank { selected.sorted().joinToString(", ") }
}
