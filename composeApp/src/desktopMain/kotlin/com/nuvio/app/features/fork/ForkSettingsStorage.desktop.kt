package com.nuvio.app.features.fork

import com.nuvio.app.core.storage.DesktopStorage

internal actual object ForkSettingsStorage {
    private const val subtitleDragDropKey = "subtitle_drag_drop_enabled"
    private const val subtitleLoadFileKey = "subtitle_load_file_enabled"
    private const val prefetchEnabledKey = "continue_watching_prefetch_enabled"
    private const val prefetchCountKey = "continue_watching_prefetch_count"
    private const val prefetchTtlKey = "continue_watching_prefetch_ttl_hours"
    private const val nextEpisodeEnabledKey = "next_episode_prefetch_enabled"
    private const val nextEpisodeVideoEnabledKey = "next_episode_video_prefetch_enabled"
    private const val nextEpisodeMinutesKey = "next_episode_prefetch_minutes"
    private const val nextEpisodeThumbnailHiddenKey = "next_episode_thumbnail_hidden"
    private const val nextEpisodeTitleHiddenKey = "next_episode_title_hidden"
    private const val videoCacheReleaseKey = "video_cache_release_on_close"
    private const val muxedSubtitleBadgeEnabledKey = "muxed_subtitle_badge_enabled"
    private const val muxedSubtitleLanguagesKey = "muxed_subtitle_languages"
    private const val embeddedSubtitleDownloadEnabledKey = "embedded_subtitle_download_enabled"

    private val store = DesktopStorage.store("nuvio_fork_settings")

    actual fun loadSubtitleDragDropEnabled(): Boolean? =
        if (store.contains(subtitleDragDropKey)) store.getBoolean(subtitleDragDropKey) else null

    actual fun saveSubtitleDragDropEnabled(enabled: Boolean) {
        store.putBoolean(subtitleDragDropKey, enabled)
    }

    actual fun loadSubtitleLoadFileEnabled(): Boolean? =
        if (store.contains(subtitleLoadFileKey)) store.getBoolean(subtitleLoadFileKey) else null

    actual fun saveSubtitleLoadFileEnabled(enabled: Boolean) {
        store.putBoolean(subtitleLoadFileKey, enabled)
    }

    actual fun loadContinueWatchingPrefetchEnabled(): Boolean? =
        if (store.contains(prefetchEnabledKey)) store.getBoolean(prefetchEnabledKey) else null

    actual fun saveContinueWatchingPrefetchEnabled(enabled: Boolean) {
        store.putBoolean(prefetchEnabledKey, enabled)
    }

    actual fun loadContinueWatchingPrefetchCount(): Int? =
        if (store.contains(prefetchCountKey)) store.getInt(prefetchCountKey) else null

    actual fun saveContinueWatchingPrefetchCount(count: Int) {
        store.putInt(prefetchCountKey, count)
    }

    actual fun loadContinueWatchingPrefetchTtlHours(): Int? =
        if (store.contains(prefetchTtlKey)) store.getInt(prefetchTtlKey) else null

    actual fun saveContinueWatchingPrefetchTtlHours(hours: Int) {
        store.putInt(prefetchTtlKey, hours)
    }

    actual fun loadNextEpisodePrefetchEnabled(): Boolean? =
        if (store.contains(nextEpisodeEnabledKey)) store.getBoolean(nextEpisodeEnabledKey) else null

    actual fun saveNextEpisodePrefetchEnabled(enabled: Boolean) {
        store.putBoolean(nextEpisodeEnabledKey, enabled)
    }

    actual fun loadNextEpisodeVideoPrefetchEnabled(): Boolean? =
        if (store.contains(nextEpisodeVideoEnabledKey)) store.getBoolean(nextEpisodeVideoEnabledKey) else null

    actual fun saveNextEpisodeVideoPrefetchEnabled(enabled: Boolean) {
        store.putBoolean(nextEpisodeVideoEnabledKey, enabled)
    }

    actual fun loadNextEpisodePrefetchMinutes(): Int? =
        if (store.contains(nextEpisodeMinutesKey)) store.getInt(nextEpisodeMinutesKey) else null

    actual fun saveNextEpisodePrefetchMinutes(minutes: Int) {
        store.putInt(nextEpisodeMinutesKey, minutes)
    }

    actual fun loadNextEpisodeThumbnailHidden(): Boolean? =
        if (store.contains(nextEpisodeThumbnailHiddenKey)) {
            store.getBoolean(nextEpisodeThumbnailHiddenKey)
        } else {
            null
        }

    actual fun saveNextEpisodeThumbnailHidden(hidden: Boolean) {
        store.putBoolean(nextEpisodeThumbnailHiddenKey, hidden)
    }

    actual fun loadNextEpisodeTitleHidden(): Boolean? =
        if (store.contains(nextEpisodeTitleHiddenKey)) {
            store.getBoolean(nextEpisodeTitleHiddenKey)
        } else {
            null
        }

    actual fun saveNextEpisodeTitleHidden(hidden: Boolean) {
        store.putBoolean(nextEpisodeTitleHiddenKey, hidden)
    }

    actual fun loadVideoCacheReleaseOnPlayerClose(): String? =
        if (store.contains(videoCacheReleaseKey)) store.getString(videoCacheReleaseKey) else null

    actual fun saveVideoCacheReleaseOnPlayerClose(mode: String) {
        store.putString(videoCacheReleaseKey, mode)
    }

    actual fun loadMuxedSubtitleBadgeEnabled(): Boolean? =
        if (store.contains(muxedSubtitleBadgeEnabledKey)) store.getBoolean(muxedSubtitleBadgeEnabledKey) else null

    actual fun saveMuxedSubtitleBadgeEnabled(enabled: Boolean) {
        store.putBoolean(muxedSubtitleBadgeEnabledKey, enabled)
    }

    actual fun loadMuxedSubtitleLanguages(): String? =
        if (store.contains(muxedSubtitleLanguagesKey)) store.getString(muxedSubtitleLanguagesKey) else null

    actual fun saveMuxedSubtitleLanguages(codes: String) {
        store.putString(muxedSubtitleLanguagesKey, codes)
    }

    actual fun loadEmbeddedSubtitleDownloadEnabled(): Boolean? =
        if (store.contains(embeddedSubtitleDownloadEnabledKey)) {
            store.getBoolean(embeddedSubtitleDownloadEnabledKey)
        } else {
            null
        }

    actual fun saveEmbeddedSubtitleDownloadEnabled(enabled: Boolean) {
        store.putBoolean(embeddedSubtitleDownloadEnabledKey, enabled)
    }
}
