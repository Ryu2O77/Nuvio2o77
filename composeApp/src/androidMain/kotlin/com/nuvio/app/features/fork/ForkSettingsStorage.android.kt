package com.nuvio.app.features.fork

import android.content.Context
import android.content.SharedPreferences

internal actual object ForkSettingsStorage {
    private const val preferencesName = "nuvio_fork_settings"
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

    private var preferences: SharedPreferences? = null

    fun initialize(context: Context) {
        preferences = context.getSharedPreferences(preferencesName, Context.MODE_PRIVATE)
    }

    actual fun loadSubtitleDragDropEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(subtitleDragDropKey)) prefs.getBoolean(subtitleDragDropKey, true) else null
        }

    actual fun saveSubtitleDragDropEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(subtitleDragDropKey, enabled)?.apply()
    }

    actual fun loadSubtitleLoadFileEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(subtitleLoadFileKey)) prefs.getBoolean(subtitleLoadFileKey, true) else null
        }

    actual fun saveSubtitleLoadFileEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(subtitleLoadFileKey, enabled)?.apply()
    }

    actual fun loadContinueWatchingPrefetchEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(prefetchEnabledKey)) prefs.getBoolean(prefetchEnabledKey, true) else null
        }

    actual fun saveContinueWatchingPrefetchEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(prefetchEnabledKey, enabled)?.apply()
    }

    actual fun loadContinueWatchingPrefetchCount(): Int? =
        preferences?.let { prefs ->
            if (prefs.contains(prefetchCountKey)) prefs.getInt(prefetchCountKey, 10) else null
        }

    actual fun saveContinueWatchingPrefetchCount(count: Int) {
        preferences?.edit()?.putInt(prefetchCountKey, count)?.apply()
    }

    actual fun loadContinueWatchingPrefetchTtlHours(): Int? =
        preferences?.let { prefs ->
            if (prefs.contains(prefetchTtlKey)) prefs.getInt(prefetchTtlKey, 12) else null
        }

    actual fun saveContinueWatchingPrefetchTtlHours(hours: Int) {
        preferences?.edit()?.putInt(prefetchTtlKey, hours)?.apply()
    }

    actual fun loadNextEpisodePrefetchEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(nextEpisodeEnabledKey)) prefs.getBoolean(nextEpisodeEnabledKey, true) else null
        }

    actual fun saveNextEpisodePrefetchEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(nextEpisodeEnabledKey, enabled)?.apply()
    }

    actual fun loadNextEpisodeVideoPrefetchEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(nextEpisodeVideoEnabledKey)) prefs.getBoolean(nextEpisodeVideoEnabledKey, false) else null
        }

    actual fun saveNextEpisodeVideoPrefetchEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(nextEpisodeVideoEnabledKey, enabled)?.apply()
    }

    actual fun loadNextEpisodePrefetchMinutes(): Int? =
        preferences?.let { prefs ->
            if (prefs.contains(nextEpisodeMinutesKey)) prefs.getInt(nextEpisodeMinutesKey, 5) else null
        }

    actual fun saveNextEpisodePrefetchMinutes(minutes: Int) {
        preferences?.edit()?.putInt(nextEpisodeMinutesKey, minutes)?.apply()
    }

    actual fun loadNextEpisodeThumbnailHidden(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(nextEpisodeThumbnailHiddenKey)) {
                prefs.getBoolean(nextEpisodeThumbnailHiddenKey, false)
            } else {
                null
            }
        }

    actual fun saveNextEpisodeThumbnailHidden(hidden: Boolean) {
        preferences?.edit()?.putBoolean(nextEpisodeThumbnailHiddenKey, hidden)?.apply()
    }

    actual fun loadNextEpisodeTitleHidden(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(nextEpisodeTitleHiddenKey)) {
                prefs.getBoolean(nextEpisodeTitleHiddenKey, false)
            } else {
                null
            }
        }

    actual fun saveNextEpisodeTitleHidden(hidden: Boolean) {
        preferences?.edit()?.putBoolean(nextEpisodeTitleHiddenKey, hidden)?.apply()
    }

    actual fun loadVideoCacheReleaseOnPlayerClose(): String? =
        preferences?.let { prefs ->
            if (prefs.contains(videoCacheReleaseKey)) prefs.getString(videoCacheReleaseKey, "") else null
        }

    actual fun saveVideoCacheReleaseOnPlayerClose(mode: String) {
        preferences?.edit()?.putString(videoCacheReleaseKey, mode)?.apply()
    }

    actual fun loadMuxedSubtitleBadgeEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(muxedSubtitleBadgeEnabledKey)) {
                prefs.getBoolean(muxedSubtitleBadgeEnabledKey, true)
            } else {
                null
            }
        }

    actual fun saveMuxedSubtitleBadgeEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(muxedSubtitleBadgeEnabledKey, enabled)?.apply()
    }

    actual fun loadMuxedSubtitleLanguages(): String? =
        preferences?.let { prefs ->
            if (prefs.contains(muxedSubtitleLanguagesKey)) prefs.getString(muxedSubtitleLanguagesKey, "") else null
        }

    actual fun saveMuxedSubtitleLanguages(codes: String) {
        preferences?.edit()?.putString(muxedSubtitleLanguagesKey, codes)?.apply()
    }

    actual fun loadEmbeddedSubtitleDownloadEnabled(): Boolean? =
        preferences?.let { prefs ->
            if (prefs.contains(embeddedSubtitleDownloadEnabledKey)) {
                prefs.getBoolean(embeddedSubtitleDownloadEnabledKey, false)
            } else {
                null
            }
        }

    actual fun saveEmbeddedSubtitleDownloadEnabled(enabled: Boolean) {
        preferences?.edit()?.putBoolean(embeddedSubtitleDownloadEnabledKey, enabled)?.apply()
    }
}
