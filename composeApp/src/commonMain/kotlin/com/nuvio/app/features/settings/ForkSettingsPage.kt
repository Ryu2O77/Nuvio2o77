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
import com.nuvio.app.features.player.AnimeUpscalerMode
import com.nuvio.app.features.player.PlayerSettingsRepository
import com.nuvio.app.features.streams.ContinueWatchingStreamsPrefetcher
import com.nuvio.app.features.streams.MuxedSubtitleLanguageOptions
import com.nuvio.app.isDesktop
import com.nuvio.app.isWindows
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
    var showMuxedSubtitleLanguagesDialog by remember { mutableStateOf(false) }
    var showEmbeddedSubtitleHelpDialog by remember { mutableStateOf(false) }

    Column(verticalArrangement = Arrangement.spacedBy(if (isTablet) 18.dp else 12.dp)) {
        if (isWindows) {
            SettingsSection(title = "Anime4K", isTablet = isTablet) {
                SettingsGroup(isTablet = isTablet) {
                    SettingsSwitchRow(
                        title = "Activar Anime4K",
                        description = "Mejora la imagen del anime con shaders. Usa más la GPU.",
                        checked = playerSettings.animeUpscalerEnabled,
                        isTablet = isTablet,
                        onCheckedChange = PlayerSettingsRepository::setAnimeUpscalerEnabled,
                    )
                    if (playerSettings.animeUpscalerEnabled) {
                        SettingsGroupDivider(isTablet = isTablet)
                        SettingsNavigationRow(
                            title = "Modo de Anime4K",
                            description = playerSettings.animeUpscalerMode.label,
                            isTablet = isTablet,
                            onClick = { showAnimeUpscalerDialog = true },
                        )
                    }
                }
            }
        }

        SettingsSection(title = "Subtítulos externos", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Arrastrar y soltar subtítulos",
                    description = "Permite soltar archivos de subtítulos sobre el reproductor.",
                    checked = forkSettings.subtitleDragDropEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setSubtitleDragDropEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Botón para cargar subtítulo",
                    description = "Muestra el botón de cargar subtítulo desde archivo en los controles.",
                    checked = forkSettings.subtitleLoadFileEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setSubtitleLoadFileEnabled,
                )
            }
        }

        if (isDesktop) {
            SettingsSection(title = "Subtítulos integrados (experimental)", isTablet = isTablet) {
                SettingsGroup(isTablet = isTablet) {
                    SettingsSwitchRow(
                        title = "Activar extracción de subtítulos integrados",
                        description = "Permite descargar las pistas de texto incluidas en el video. Requiere FFmpeg; desactivado por defecto.",
                        checked = forkSettings.embeddedSubtitleDownloadEnabled,
                        isTablet = isTablet,
                        onCheckedChange = ForkSettingsRepository::setEmbeddedSubtitleDownloadEnabled,
                    )
                    if (forkSettings.embeddedSubtitleDownloadEnabled) {
                        SettingsGroupDivider(isTablet = isTablet)
                        SettingsNavigationRow(
                            title = "Cómo hacerlo funcionar",
                            description = "Instala FFmpeg y permite que Nuvio2o77 lo encuentre.",
                            isTablet = isTablet,
                            onClick = { showEmbeddedSubtitleHelpDialog = true },
                        )
                    }
                }
            }
        }

        SettingsSection(title = "Subtítulos muxeados en la lista", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Botón para consultar subtítulos",
                    description = "Cada stream con enlace directo muestra un botón SUBS que lee su archivo y lista los idiomas incrustados. Nada se consulta solo.",
                    checked = forkSettings.muxedSubtitleBadgeEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setMuxedSubtitleBadgeEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Idiomas a mostrar",
                    description = muxedSubtitleFilterLabel(forkSettings.muxedSubtitleLanguages),
                    isTablet = isTablet,
                    onClick = { showMuxedSubtitleLanguagesDialog = true },
                )
            }
        }
        SettingsSection(title = "Continuar viendo", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Precargar streams de Continuar viendo",
                    description = "Descarga en segundo plano las fuentes de los primeros títulos para que abran más rápido.",
                    checked = forkSettings.continueWatchingPrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setContinueWatchingPrefetchEnabled,
                )
                if (forkSettings.continueWatchingPrefetchEnabled) {
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Cantidad de títulos",
                        description = "${forkSettings.continueWatchingPrefetchCount} títulos",
                        isTablet = isTablet,
                        onClick = { showPrefetchCountDialog = true },
                    )
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Duración de la caché",
                        description = "${forkSettings.continueWatchingPrefetchTtlHours} horas",
                        isTablet = isTablet,
                        onClick = { showPrefetchTtlDialog = true },
                    )
                }
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Borrar caché de streams",
                    description = "Elimina las respuestas de addons guardadas.",
                    isTablet = isTablet,
                    onClick = {
                        ContinueWatchingStreamsPrefetcher.clearCache()
                        NuvioToastController.show("Caché de streams borrada")
                    },
                )
            }
        }
        SettingsSection(title = "Siguiente episodio", isTablet = isTablet) {
            SettingsGroup(isTablet = isTablet) {
                SettingsSwitchRow(
                    title = "Precargar las fuentes del siguiente episodio",
                    description = "Consulta las fuentes en cuanto se conoce el próximo episodio para que el panel abra al instante.",
                    checked = forkSettings.nextEpisodePrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodePrefetchEnabled,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Ocultar miniatura del popup",
                    description = "El aviso de siguiente episodio al final del video muestra solo el título y el botón de reproducir.",
                    checked = forkSettings.nextEpisodeThumbnailHidden,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeThumbnailHidden,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Ocultar título del popup",
                    description = "El aviso de siguiente episodio oculta el nombre del episodio y deja la cabecera y el botón de reproducir.",
                    checked = forkSettings.nextEpisodeTitleHidden,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeTitleHidden,
                )
                SettingsGroupDivider(isTablet = isTablet)
                SettingsSwitchRow(
                    title = "Cachear también el video",
                    description = "Descarga el video del próximo episodio en segundo plano. Se pausa sola si la reproducción actual necesita ancho de banda. Puede ocupar varios GB.",
                    checked = forkSettings.nextEpisodeVideoPrefetchEnabled,
                    isTablet = isTablet,
                    onCheckedChange = ForkSettingsRepository::setNextEpisodeVideoPrefetchEnabled,
                )
                if (forkSettings.nextEpisodeVideoPrefetchEnabled) {
                    SettingsGroupDivider(isTablet = isTablet)
                    SettingsNavigationRow(
                        title = "Empezar a descargar el video",
                        description = if (forkSettings.nextEpisodePrefetchMinutes == 0) {
                            "Inmediatamente"
                        } else {
                            "${forkSettings.nextEpisodePrefetchMinutes} minutos después de empezar"
                        },
                        isTablet = isTablet,
                        onClick = { showNextEpisodeMinutesDialog = true },
                    )
                }
                SettingsGroupDivider(isTablet = isTablet)
                SettingsNavigationRow(
                    title = "Borrar caché de video",
                    description = "Elimina los videos precargados del próximo episodio.",
                    isTablet = isTablet,
                    onClick = {
                        ContinueWatchingStreamsPrefetcher.cancelVideoPrefetch()
                        DownloadsRepository.clearPrefetchCache()
                        NuvioToastController.show("Caché de video borrada")
                    },
                )
            }
        }
    }

    if (showNextEpisodeMinutesDialog) {
        DialogSurface(
            onDismissRequest = { showNextEpisodeMinutesDialog = false },
            title = "Empezar a descargar el video",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                nextEpisodeMinutesOptions.forEach { minutes ->
                    DialogOption(
                        text = if (minutes == 0) "Inmediatamente" else "$minutes minutos después de empezar",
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

    if (showAnimeUpscalerDialog) {
        DialogSurface(
            onDismissRequest = { showAnimeUpscalerDialog = false },
            title = "Modo de Anime4K",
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
            title = "Cantidad de títulos",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                prefetchCountOptions.forEach { count ->
                    DialogOption(
                        text = "$count títulos",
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
            title = "Duración de la caché",
        ) {
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                prefetchTtlOptions.forEach { hours ->
                    DialogOption(
                        text = "$hours horas",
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
            title = "Idiomas a mostrar",
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 380.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                DialogOption(
                    text = "Todos los idiomas",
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
            title = "Hacer funcionar la extracción",
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .heightIn(max = 420.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                Text(
                    text = "Nuvio2o77 no incluye FFmpeg. La extracción solo funciona si FFmpeg está instalado y la app puede encontrarlo.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "1. Instala FFmpeg:\n• Windows: winget install --id Gyan.FFmpeg -e\n• Linux (Ubuntu/Debian): sudo apt install ffmpeg",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "2. Comprueba que responde ejecutando: ffmpeg -version",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "3. Reinicia Nuvio2o77. Busca FFmpeg en la variable NUVIO_FFMPEG, junto al ejecutable (o en una carpeta ffmpeg), en el PATH y en las rutas habituales de WinGet, Chocolatey y Program Files.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "4. Abre el menú de subtítulos del reproductor y usa el botón de descarga en una pista integrada.",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Text(
                    text = "Solo se extraen pistas de texto (SRT, ASS/SSA y WebVTT). Las pistas de imagen como PGS, VobSub o DVB necesitan OCR y no son compatibles.",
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
    if (selected.isEmpty()) return "Todos los idiomas"
    return MuxedSubtitleLanguageOptions
        .filter { it.code in selected }
        .joinToString(", ") { it.label }
        .ifBlank { selected.sorted().joinToString(", ") }
}
