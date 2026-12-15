package com.nuvio.app.features.fork

/**
 * Ajustes exclusivos de este fork. Se guardan fuera de [com.nuvio.app.features.player.PlayerSettingsStorage]
 * para no mezclarlos con las opciones del proyecto original.
 */
internal expect object ForkSettingsStorage {
    fun loadSubtitleDragDropEnabled(): Boolean?
    fun saveSubtitleDragDropEnabled(enabled: Boolean)

    fun loadSubtitleLoadFileEnabled(): Boolean?
    fun saveSubtitleLoadFileEnabled(enabled: Boolean)

    fun loadContinueWatchingPrefetchEnabled(): Boolean?
    fun saveContinueWatchingPrefetchEnabled(enabled: Boolean)

    fun loadContinueWatchingPrefetchCount(): Int?
    fun saveContinueWatchingPrefetchCount(count: Int)

    fun loadContinueWatchingPrefetchTtlHours(): Int?
    fun saveContinueWatchingPrefetchTtlHours(hours: Int)

    fun loadNextEpisodePrefetchEnabled(): Boolean?
    fun saveNextEpisodePrefetchEnabled(enabled: Boolean)

    fun loadNextEpisodeVideoPrefetchEnabled(): Boolean?
    fun saveNextEpisodeVideoPrefetchEnabled(enabled: Boolean)

    fun loadNextEpisodePrefetchMinutes(): Int?
    fun saveNextEpisodePrefetchMinutes(minutes: Int)

    fun loadNextEpisodeThumbnailHidden(): Boolean?
    fun saveNextEpisodeThumbnailHidden(hidden: Boolean)

    fun loadNextEpisodeTitleHidden(): Boolean?
    fun saveNextEpisodeTitleHidden(hidden: Boolean)

    fun loadVideoCacheReleaseOnPlayerClose(): String?
    fun saveVideoCacheReleaseOnPlayerClose(mode: String)

    fun loadEmbeddedSubtitleDownloadEnabled(): Boolean?
    fun saveEmbeddedSubtitleDownloadEnabled(enabled: Boolean)

    fun loadMuxedSubtitleBadgeEnabled(): Boolean?
    fun saveMuxedSubtitleBadgeEnabled(enabled: Boolean)

    /** Comma-separated language labels, or an empty string for "every language". */
    fun loadMuxedSubtitleLanguages(): String?
    fun saveMuxedSubtitleLanguages(codes: String)
}
