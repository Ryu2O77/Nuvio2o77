package com.nuvio.app.features.player

data class PersistedPlayerTrackPreference(
    val subtitleType: String? = null,
    val subtitleLanguage: String? = null,
    val subtitleName: String? = null,
    val subtitleTrackId: String? = null,
    val addonSubtitleId: String? = null,
    val addonSubtitleUrl: String? = null,
    val addonSubtitleItemId: String? = null,
    val addonSubtitleAddonName: String? = null,
    val audioLanguage: String? = null,
    val audioName: String? = null,
    val audioTrackId: String? = null,
    val subtitleIsForced: Boolean? = null,
)

object PersistedSubtitleSelectionType {
    const val INTERNAL = "INTERNAL"
    const val ADDON = "ADDON"
    const val DISABLED = "DISABLED"
}

/** Normalizes the subtitle identity used to store its own delay; null means the video-wide delay. */
internal fun subtitleDelayStorageId(subtitleKey: String?): String? =
    subtitleKey?.trim()?.takeIf { it.isNotBlank() }

internal expect object PlayerTrackPreferenceStorage {
    fun load(contentId: String): PersistedPlayerTrackPreference?
    fun save(contentId: String, preference: PersistedPlayerTrackPreference)

    /** Video-wide delay, used when the active subtitle has no delay of its own. */
    fun loadSubtitleDelayMs(videoId: String): Int?
    fun saveSubtitleDelayMs(videoId: String, delayMs: Int)

    /** Delay saved for [subtitleKey] inside [videoId], or null when that subtitle has none yet. */
    fun loadSubtitleDelayMs(videoId: String, subtitleKey: String): Int?

    /** Saves the delay for [subtitleKey]; a blank key writes the video-wide fallback instead. */
    fun saveSubtitleDelayMs(videoId: String, subtitleKey: String?, delayMs: Int)
    fun loadAudioDelayMs(audioOutputKey: String): Int?
    fun saveAudioDelayMs(audioOutputKey: String, delayMs: Int)
}
