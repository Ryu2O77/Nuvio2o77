package com.nuvio.app.features.settings

import com.nuvio.app.core.storage.DesktopStorage
import java.util.Locale

private const val OpenGlRenderer = "OPENGL"
private const val RenderApiEnvironmentVariable = "SKIKO_RENDER_API"
private const val RenderApiSystemProperty = "skiko.renderApi"

// El renderer Direct3D de Skiko puede caer con EXCEPTION_ACCESS_VIOLATION dentro de
// Direct3DRenderer.swap en algunos drivers NVIDIA (resets nvlddmkm/dxgi). OpenGL evita
// ese camino, asi que las instalaciones nuevas de Windows arrancan con el por defecto.
// El ajuste sigue disponible en Avanzado para volver a Direct3D.
private const val DefaultOpenGlRendererEnabled = true

internal actual object DesktopRendererSettings {
    private const val openGlEnabledKey = "open_gl_enabled"
    private val store by lazy { DesktopStorage.store("nuvio_desktop_renderer") }
    private var appliedStoredPreference = false

    actual val isSupported: Boolean
        get() = supportsWindowsOpenGlRenderer(
            osName = System.getProperty("os.name").orEmpty(),
            osArchitecture = System.getProperty("os.arch").orEmpty(),
        )

    actual val useOpenGl: Boolean
        get() {
            val externalRenderer = externalRendererOverride()
            return if (externalRenderer != null && !appliedStoredPreference) {
                externalRenderer == OpenGlRenderer
            } else {
                loadStoredPreference()
            }
        }

    actual val isExternallyControlled: Boolean
        get() = externalRendererOverride() != null && !appliedStoredPreference

    actual fun setUseOpenGl(enabled: Boolean) {
        store.putBoolean(openGlEnabledKey, enabled)
    }

    fun applyBeforeCompose() {
        val storedOpenGlEnabled = runCatching(::loadStoredPreference)
            .getOrDefault(DefaultOpenGlRendererEnabled)
        if (!shouldApplyStoredOpenGlRenderer(
                osName = System.getProperty("os.name").orEmpty(),
                osArchitecture = System.getProperty("os.arch").orEmpty(),
                environmentRenderer = System.getenv(RenderApiEnvironmentVariable),
                systemPropertyRenderer = System.getProperty(RenderApiSystemProperty),
                storedOpenGlEnabled = storedOpenGlEnabled,
            )
        ) {
            return
        }

        runCatching {
            System.setProperty(RenderApiSystemProperty, OpenGlRenderer)
        }.onSuccess {
            appliedStoredPreference = true
        }
    }

    private fun loadStoredPreference(): Boolean =
        store.getBoolean(openGlEnabledKey) ?: DefaultOpenGlRendererEnabled

    private fun externalRendererOverride(): String? =
        System.getenv(RenderApiEnvironmentVariable) ?: System.getProperty(RenderApiSystemProperty)
}

internal fun applyDesktopRendererPreference() {
    DesktopRendererSettings.applyBeforeCompose()
}

internal fun supportsWindowsOpenGlRenderer(
    osName: String,
    osArchitecture: String,
): Boolean {
    val normalizedOsName = osName.lowercase(Locale.ROOT)
    val normalizedArchitecture = osArchitecture.lowercase(Locale.ROOT)
    val isArm64 = normalizedArchitecture.contains("aarch64") ||
        normalizedArchitecture.contains("arm64")
    return normalizedOsName.startsWith("windows") && !isArm64
}

internal fun shouldApplyStoredOpenGlRenderer(
    osName: String,
    osArchitecture: String,
    environmentRenderer: String?,
    systemPropertyRenderer: String?,
    storedOpenGlEnabled: Boolean,
): Boolean =
    storedOpenGlEnabled &&
        environmentRenderer == null &&
        systemPropertyRenderer == null &&
        supportsWindowsOpenGlRenderer(osName, osArchitecture)
