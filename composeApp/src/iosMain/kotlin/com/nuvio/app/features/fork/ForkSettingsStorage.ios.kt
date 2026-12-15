package com.nuvio.app.features.fork

import platform.Foundation.NSUserDefaults

internal actual object ForkSettingsStorage {
    private const val subtitleDragDropKey = "nuvio_fork_subtitle_drag_drop_enabled"
    private const val subtitleLoadFileKey = "nuvio_fork_subtitle_load_file_enabled"
    private const val prefetchEnabledKey = "nuvio_fork_continue_watching_prefetch_enabled"
    private const val prefetchCountKey = "nuvio_fork_continue_watching_prefetch_count"
    private const val prefetchTtlKey = "nuvio_fork_continue_watching_prefetch_ttl_hours"
    private const val nextEpisodeEnabledKey = "nuvio_fork_next_episode_prefetch_enabled"
    private const val nextEpisodeVideoEnabledKey = "nuvio_fork_next_episode_video_prefetch_enabled"
    private const val nextEpisodeMinutesKey = "nuvio_fork_next_episode_prefetch_minutes"
    private const val nextEpisodeThumbnailHiddenKey = "nuvio_fork_next_episode_thumbnail_hidden"
    private const val nextEpisodeTitleHiddenKey = "nuvio_fork_next_episode_title_hidden"
    private const val videoCacheReleaseKey = "nuvio_fork_video_cache_release_on_close"
    private const val muxedSubtitleBadgeEnabledKey = "nuvio_fork_muxed_subtitle_badge_enabled"
    private const val muxedSubtitleLanguagesKey = "nuvio_fork_muxed_subtitle_languages"
    private const val embeddedSubtitleDownloadEnabledKey = "nuvio_fork_embedded_subtitle_download_enabled"

    private val defaults: NSUserDefaults
        get() = NSUserDefaults.standardUserDefaults

    private fun hasKey(key: String): Boolean = defaults.objectForKey(key) != null

    actual fun loadSubtitleDragDropEnabled(): Boolean? =
        if (hasKey(subtitleDragDropKey)) defaults.boolForKey(subtitleDragDropKey) else null

    actual fun saveSubtitleDragDropEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = subtitleDragDropKey)
    }

    actual fun loadSubtitleLoadFileEnabled(): Boolean? =
        if (hasKey(subtitleLoadFileKey)) defaults.boolForKey(subtitleLoadFileKey) else null

    actual fun saveSubtitleLoadFileEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = subtitleLoadFileKey)
    }

    actual fun loadContinueWatchingPrefetchEnabled(): Boolean? =
        if (hasKey(prefetchEnabledKey)) defaults.boolForKey(prefetchEnabledKey) else null

    actual fun saveContinueWatchingPrefetchEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = prefetchEnabledKey)
    }

    actual fun loadContinueWatchingPrefetchCount(): Int? =
        if (hasKey(prefetchCountKey)) defaults.integerForKey(prefetchCountKey).toInt() else null

    actual fun saveContinueWatchingPrefetchCount(count: Int) {
        defaults.setInteger(count.toLong(), forKey = prefetchCountKey)
    }

    actual fun loadContinueWatchingPrefetchTtlHours(): Int? =
        if (hasKey(prefetchTtlKey)) defaults.integerForKey(prefetchTtlKey).toInt() else null

    actual fun saveContinueWatchingPrefetchTtlHours(hours: Int) {
        defaults.setInteger(hours.toLong(), forKey = prefetchTtlKey)
    }

    actual fun loadNextEpisodePrefetchEnabled(): Boolean? =
        if (hasKey(nextEpisodeEnabledKey)) defaults.boolForKey(nextEpisodeEnabledKey) else null

    actual fun saveNextEpisodePrefetchEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = nextEpisodeEnabledKey)
    }

    actual fun loadNextEpisodeVideoPrefetchEnabled(): Boolean? =
        if (hasKey(nextEpisodeVideoEnabledKey)) defaults.boolForKey(nextEpisodeVideoEnabledKey) else null

    actual fun saveNextEpisodeVideoPrefetchEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = nextEpisodeVideoEnabledKey)
    }

    actual fun loadNextEpisodePrefetchMinutes(): Int? =
        if (hasKey(nextEpisodeMinutesKey)) defaults.integerForKey(nextEpisodeMinutesKey).toInt() else null

    actual fun saveNextEpisodePrefetchMinutes(minutes: Int) {
        defaults.setInteger(minutes.toLong(), forKey = nextEpisodeMinutesKey)
    }

    actual fun loadNextEpisodeThumbnailHidden(): Boolean? =
        if (hasKey(nextEpisodeThumbnailHiddenKey)) {
            defaults.boolForKey(nextEpisodeThumbnailHiddenKey)
        } else {
            null
        }

    actual fun saveNextEpisodeThumbnailHidden(hidden: Boolean) {
        defaults.setBool(hidden, forKey = nextEpisodeThumbnailHiddenKey)
    }

    actual fun loadNextEpisodeTitleHidden(): Boolean? =
        if (hasKey(nextEpisodeTitleHiddenKey)) {
            defaults.boolForKey(nextEpisodeTitleHiddenKey)
        } else {
            null
        }

    actual fun saveNextEpisodeTitleHidden(hidden: Boolean) {
        defaults.setBool(hidden, forKey = nextEpisodeTitleHiddenKey)
    }

    actual fun loadVideoCacheReleaseOnPlayerClose(): String? =
        if (hasKey(videoCacheReleaseKey)) defaults.stringForKey(videoCacheReleaseKey) else null

    actual fun saveVideoCacheReleaseOnPlayerClose(mode: String) {
        defaults.setObject(mode, forKey = videoCacheReleaseKey)
    }

    actual fun loadMuxedSubtitleBadgeEnabled(): Boolean? =
        if (hasKey(muxedSubtitleBadgeEnabledKey)) defaults.boolForKey(muxedSubtitleBadgeEnabledKey) else null

    actual fun saveMuxedSubtitleBadgeEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = muxedSubtitleBadgeEnabledKey)
    }

    actual fun loadMuxedSubtitleLanguages(): String? =
        if (hasKey(muxedSubtitleLanguagesKey)) defaults.stringForKey(muxedSubtitleLanguagesKey) else null

    actual fun saveMuxedSubtitleLanguages(codes: String) {
        defaults.setObject(codes, forKey = muxedSubtitleLanguagesKey)
    }

    actual fun loadEmbeddedSubtitleDownloadEnabled(): Boolean? =
        if (hasKey(embeddedSubtitleDownloadEnabledKey)) {
            defaults.boolForKey(embeddedSubtitleDownloadEnabledKey)
        } else {
            null
        }

    actual fun saveEmbeddedSubtitleDownloadEnabled(enabled: Boolean) {
        defaults.setBool(enabled, forKey = embeddedSubtitleDownloadEnabledKey)
    }
}
