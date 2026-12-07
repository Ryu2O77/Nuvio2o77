<div align="center">

  <img src="https://nuvio.tv/assets/nuvio-app-logo-wordmark.webp" alt="Nuvio" width="320" />

  <p>
    A free, open-source media app for Windows, macOS, and Linux.
    <br />
    Bring your own sources. Nuvio turns them into a library with artwork, ratings, subtitles, and your place saved on every screen.
  </p>

  [Website](https://nuvio.tv) · [GitHub releases](https://github.com/NuvioMedia/NuvioDesktop/releases/latest) · [Support Nuvio](https://nuvio.tv/support)

</div>

## Nuvio2o77 fork

This repository is the **Nuvio2o77** fork of Nuvio Desktop. It keeps the upstream app as its base and adds anime, subtitle, and playback improvements.

- **Fork version:** `1.0.0`
- **Upstream base:** Nuvio Desktop `0.1.41-alpha`
- **Branch:** `subtitulos-custom`
- **Downloads:** [Nuvio2o77 releases](https://github.com/Ryu2O77/Nuvio2o77/releases/latest)
  - Windows x64: MSI installer
  - Linux x86_64: AppImage

### Fork-exclusive features

**Anime4K**

- Enable and switch modes from the player's **4K** button or from **Settings → Nuvio2o77**.
- Three modes: **Fast**, **Smooth & Clear**, and **Sharp & Detailed**.
- **Left click** advances to the next mode.
- **Right click** steps back; from the first mode it disables Anime4K.
- The button label shows the active mode.

**Subtitles**

- Custom subtitle overlay styling: text color, outline, background, shadow, font, size, position, and opacity.
- SDH tag cleanup while preserving the original ASS/SSA styling where applicable.
- Load a subtitle from a file with the dedicated player button.
- **Drag and drop** subtitle files onto the player (Windows).
- Subtitles render across the whole window and are not cropped on non-16:9 videos.
- **SUBS** badge on directly playable streams: reads the file on demand and lists embedded languages, with a language filter.
- On-screen subtitle delay adjustment.

**Prefetch and next episode**

- Prefetch **Continue Watching** streams, with configurable item count and cache lifetime.
- Prefetch next-episode sources as soon as the next episode is known.
- Optional **next-episode video cache**, with a configurable start delay and automatic pause when current playback needs bandwidth.
- Compact next-episode popup: hide the thumbnail, the title, or both separately.
- Native player reuse when changing episodes (Windows).

**Search and performance**

- **Stream search by file name** in the desktop stream picker and in the player sources panel. Matches file name, title, description, and metadata, case-insensitively.
- **OpenGL** renderer enabled by default on Windows to avoid Direct3D hangs; configurable in **Settings → Advanced**.
- **Nuvio2o77** settings category grouping all fork options.
- Window title set to **Nuvio2o77**.
- “¡Rayos!” replaces the original interjection.

> **Linux limitations:** the settings for Anime4K and subtitle drag-and-drop are present, but the native Linux bridge does not apply Anime4K shaders or handle dropped subtitles yet.

### Fork versioning

The fork uses its own `MAJOR.MINOR.PATCH` version, independent of the upstream version:

- `composeApp/Configuration/DesktopVersion.properties` stores `VERSION_NAME`, `VERSION_CODE`, and `UPSTREAM_VERSION_NAME`.
- Release titles use the fork version, for example `Nuvio2o77 v1.0.0`.
- Release descriptions state the upstream base, for example `Upstream base: Nuvio Desktop 0.1.41-alpha`.
- Windows and Linux are published under the same tag (`v1.0.0`) so both installers belong to the same fork version.
- When a new upstream version is merged, update `UPSTREAM_VERSION_NAME` and bump the fork version according to the scope of the changes.

## ⚠️ Alpha Software - Slow Development - Testers Only

Nuvio Desktop is currently in alpha and is intended only for testers. It is under development and is not suitable for daily use.

Expect breaking changes with every update. Features, settings, stored data, and compatibility may change or stop working without notice. Do not rely on this build as your primary media app, and report any issues you encounter during testing.

## Get Nuvio Desktop

Download the latest build from [GitHub Releases](https://github.com/NuvioMedia/NuvioDesktop/releases/latest).

- Windows: MSI installer
- macOS: DMG installer
- Linux: DEB, RPM, Flatpak, or AppImage

## Build from source

```bash
git clone https://github.com/NuvioMedia/NuvioDesktop.git
cd NuvioDesktop
```

### Run the app

```bash
./gradlew :composeApp:run
```

On Windows PowerShell:

```powershell
.\gradlew.bat :composeApp:run
```

### Package the app

Build a release package for the current host:

```bash
./gradlew :composeApp:packageReleaseDistributionForCurrentOS
```

For platform-specific packaging:

Windows PowerShell:

```powershell
.\gradlew.bat :composeApp:packageReleaseMsi --rerun-tasks
```

macOS:

```bash
./scripts/build-macos-release-dmgs.sh --package-only
```

Linux:

```bash
./gradlew :composeApp:packageReleaseDeb
```

The shared app is built with Kotlin Multiplatform and Compose Multiplatform.

## License

[GNU General Public License v3.0](./LICENSE)
