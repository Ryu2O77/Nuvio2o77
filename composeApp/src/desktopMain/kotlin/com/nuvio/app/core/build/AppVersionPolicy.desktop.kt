package com.nuvio.app.core.build

actual object AppVersionPolicy {
    actual val displayVersionName: String = AppVersionConfig.DESKTOP_VERSION_NAME
    actual val displayVersionCode: Int = AppVersionConfig.DESKTOP_VERSION_CODE
    actual val basedOnVersionName: String? = AppVersionConfig.DESKTOP_BASE_VERSION_NAME
        .takeIf { it.isNotBlank() && it != displayVersionName }
    actual val userAgentAppName: String = "NuvioDesktop"
}
