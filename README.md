This Fork was made with AI for personal use.

<div align="center">

  <img src="composeApp/src/desktopMain/resources/icons/app-icon-copper-transparent.png" alt="Nuvio2o77 Copper icon" width="140" />

  <h1>Nuvio2o77</h1>

  <p>
    <strong>A personal fork of Nuvio Desktop focused on anime, subtitles, and playback.</strong>
    <br />
    The same Nuvio base, plus the features I use every day.
  </p>

  <p>
    <a href="https://github.com/Ryu2O77/Nuvio2o77/releases/latest">
      <img src="https://img.shields.io/badge/Download-Windows%20%7C%20Linux-2ea44f?style=for-the-badge&logo=github&logoColor=white" alt="Download Nuvio2o77" />
    </a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/fork%20version-1.4.2-blue?style=flat-square" alt="Fork version 1.4.2" />
    <img src="https://img.shields.io/badge/upstream-0.1.45--beta-8957e5?style=flat-square" alt="Upstream base 0.1.45-beta" />
    <img src="https://img.shields.io/badge/platform-Windows%20%7C%20Linux-0078D6?style=flat-square" alt="Windows and Linux" />
    <img src="https://img.shields.io/badge/license-GPLv3-orange?style=flat-square" alt="GPLv3" />
  </p>

  <p>
    <a href="https://github.com/Ryu2O77/Nuvio2o77/releases/latest">Latest release</a> ·
    <a href="https://github.com/Ryu2O77/Nuvio2o77/releases">All releases</a> ·
    <a href="https://github.com/NuvioMedia/NuvioDesktop">Upstream Nuvio</a>
  </p>

</div>

## Contents

- [Download](#download)
- [Feature tour](#feature-tour)
- [Feature availability](#feature-availability)
- [Install](#install)
- [Versioning](#versioning)
- [Build from source](#build-from-source)
- [Credits](#credits)

## Download

| Platform | Package | Direct download |
|---|---|---|
| **Windows x64** | MSI installer | [Nuvio2o77-Windows-x64-1.4.2.msi](https://github.com/Ryu2O77/Nuvio2o77/releases/download/v1.4.2/Nuvio2o77-Windows-x64-1.4.2.msi) |
| **Linux x86_64** | AppImage | [Nuvio2o77-Linux-x86_64-1.4.2.AppImage](https://github.com/Ryu2O77/Nuvio2o77/releases/download/v1.4.2/Nuvio2o77-Linux-x86_64-1.4.2.AppImage) |

Checksums and release notes are on the [latest release](https://github.com/Ryu2O77/Nuvio2o77/releases/latest).

## Feature tour

Everything listed below exists only in Nuvio2o77 and is not part of upstream Nuvio Desktop.

### 🎞️ Anime4K upscaling

- Enable and switch modes from the player's **4K** button or from **Settings → Nuvio2o77**.
- Three modes: **Fast**, **Smooth & Clear**, and **Sharp & Detailed**.
- **Left click** advances to the next mode.
- **Right click** steps back; from the first mode it disables Anime4K.
- The button label shows the active mode.

> Anime4K shaders are applied on Windows and Linux. On Linux they need a GPU-backed mpv video output (the default `gpu` context).

### 💬 Subtitle tools

- Load a subtitle from a file with the dedicated player button.
- **Drag and drop** subtitle files onto the player (Windows and Linux).
- Subtitles render across the whole window and are not cropped on non-16:9 videos.
- The **bottom offset** applies to loaded subtitles too, including ASS/SSA files.
- **SUBS** badge on directly playable streams: reads the file on demand and lists embedded languages, with a language filter.
- Download the current subtitle, or any online subtitle straight from the subtitle menu without applying it (desktop).
- **Experimental:** download embedded text subtitles (SRT, ASS/SSA, WebVTT) from the subtitle menu. Desktop-only, text tracks only, and **FFmpeg is not bundled**: you install it yourself (see [Optional: FFmpeg](#optional-ffmpeg-for-embedded-subtitle-download)). Image subtitles (PGS, VobSub, DVB) are not supported. **Off by default:** enable it in **Settings → Nuvio2o77 → Embedded subtitles (experimental)** and follow the in-app guide.

### ⏱️ Subtitle sync

- **Capture-line sync:** pause on a frame, pick the subtitle line that belongs to it and the delay is set for you.
- **Editable delay field** with a ±10 minute range, plus fine ±10 ms / ±100 ms / ±1 s buttons and undo.
- **Sync carousel** (Subtitles → Auto Sync → **Carousel**): a panel docked at the top of the player to align subtitles by eye.
  - Five cards show the lines around the current frame; pick the one that matches what is on screen and press **Align line to frame** (or **Enter**).
  - Works with addon subtitles **and with a local `.ass` / `.srt` file** you loaded yourself.
  - **Live mode:** the video keeps playing and the cards follow the playhead in real time (your reaction time is compensated when aligning).
  - **Word search:** find a line by a word you hear, accent- and case-insensitive; matches are highlighted and **Enter / Shift+Enter** jump between them.
  - **Timeline strip** with the neighbouring lines around the playhead (click a block to select that line).
  - **Timeline lead** control (0–2000 ms in 50 ms steps, remembered) to run the strip ahead of the reported playhead on heavy videos; the strip keeps gliding smoothly even with large leads.
  - **Undo** (icon) and **Reset** buttons inside the carousel, which also keeps a smooth playhead clock so the strip glides instead of jumping.
  - **Go to this line** (or **G**) jumps the video to just before the line so you can check it by ear.
  - **Opacity slider** to see the video behind the panel.
  - Click **outside** the panel to give the keys back to the player: ←/→ seek the video and Space plays/pauses while the carousel stays open. Click the panel to use the carousel keys again.
  - Keys: ←/→ pick a line, PageUp/PageDown ±10, Home/End, ↑/↓ ±0.1 s (Shift ±0.01 s), Enter align, G go to line.

### 🛠️ Playback errors

- The playback error screen has a **Clear stream cache and go back** button: it forgets the saved link of that title and every cached addon stream list, so an expired link (HTTP 410) or a dead host does not keep coming back.

### 🔎 Stream search

- **Search sources by file name** in the desktop stream picker and in the player sources panel.
- Matches file name, title, description, and metadata, case-insensitively.
- Clear "no matches" state instead of an empty list.

### ⏭️ Next-episode flow

- Prefetch **Continue Watching** streams, with configurable item count and cache lifetime.
- Prefetch next-episode sources as soon as the next episode is known.
- Optional **next-episode video cache**, with a configurable start delay and automatic pause when current playback needs bandwidth.
- Configurable video-cache cleanup when the player closes: keep it, delete only the watched episode, or delete every cached video.
- Compact next-episode popup: hide the thumbnail, the title, or both separately.
- Native player reuse when changing episodes (Windows).

### 🎨 Fork experience

- **Nuvio2o77** settings category grouping all fork options, including the opt-in embedded-subtitle extractor and its FFmpeg setup guide.
- **Copper logo by default:** app icon and in-app wordmark use the copper palette so the fork is easy to tell apart; the purple *Original* icon stays available in Settings → Appearance.
- Window title set to **Nuvio2o77**.
- Fork texts (sync carousel, clear-cache button, file dialogs) follow the **app language**: English and Spanish are included, other languages fall back to English.
- Own Windows installer identity: installs to `C:\Program Files\Nuvio2o77` and can coexist with upstream Nuvio.
- Desktop updates come from this fork's GitHub releases, not upstream.
- The About page shows the fork version and the upstream base version.

## Feature availability

| Exclusive fork feature | Windows | Linux |
|---|:---:|:---:|
| Anime4K shaders | ✅ | ✅ |
| Subtitle load from file | ✅ | ✅ |
| Subtitle drag and drop | ✅ | ✅ |
| Full-window subtitle rendering | ✅ | ✅ |
| SUBS badge for embedded subtitles | ✅ | ✅ |
| Download subtitles from the menu | ✅ | ✅ |
| Subtitle sync carousel (Live, search, Go to line) | ✅ | ✅ |
| Clear stream cache from the playback error screen | ✅ | ✅ |
| Download embedded text subtitles (experimental, off by default, needs FFmpeg) | ✅ | ✅ |
| Continue Watching prefetch | ✅ | ✅ |
| Next-episode prefetch | ✅ | ✅ |
| Next-episode video cache | ✅ | ✅ |
| Video-cache cleanup when the player closes | ✅ | ✅ |
| Compact next-episode popup | ✅ | ✅ |
| Stream search by file name | ✅ | ✅ |
| Native player reuse on episode change | ✅ | — |

## Install

### Windows

1. Download the MSI and run it.
2. Follow the installer, then open **Nuvio2o77** from the Start menu.
3. Microsoft Edge WebView2 Runtime is required (included in Windows 11).

Nuvio2o77 installs to its own folder, `C:\Program Files\Nuvio2o77`, with its own Start menu entry and upgrade identity. It can coexist with upstream Nuvio Desktop and never upgrades or replaces it.

Settings and library data stay in the shared `%APPDATA%\Nuvio` profile so existing downloads and preferences are not duplicated.

The MSI is not code-signed, so SmartScreen may warn you. Choose **More info → Run anyway**.

### Linux

Ubuntu/Debian and derivatives:

```bash
sudo apt install libmpv2 libwebkit2gtk-4.1-0 libxcomposite1 libxext6 \
  gstreamer1.0-plugins-good gstreamer1.0-libav glib-networking
```

Run the AppImage:

```bash
chmod +x Nuvio2o77-Linux-x86_64-1.4.2.AppImage
./Nuvio2o77-Linux-x86_64-1.4.2.AppImage
```

Without FUSE:

```bash
./Nuvio2o77-Linux-x86_64-1.4.2.AppImage --appimage-extract-and-run
```

### Optional: FFmpeg for embedded subtitle download

Downloading embedded text subtitles is experimental and **does not ship FFmpeg**. It is **disabled by default**; turn it on in **Settings → Nuvio2o77 → Embedded subtitles (experimental)**, where the in-app guide repeats these steps. Install FFmpeg yourself; the app looks for it in this order:

1. The `NUVIO_FFMPEG` environment variable (absolute path to the executable).
2. The app folder: `C:\Program Files\Nuvio2o77\ffmpeg.exe`, `C:\Program Files\Nuvio2o77\ffmpeg\ffmpeg.exe`, or `ffmpeg` next to the `Nuvio2o77` executable or the AppImage on Linux.
3. Your system `PATH`.
4. Common install locations: `%LOCALAPPDATA%\Microsoft\WinGet\Links\ffmpeg.exe`, `C:\Program Files\ffmpeg\bin\ffmpeg.exe`, `C:\ProgramData\chocolatey\bin\ffmpeg.exe`, `C:\ffmpeg\bin\ffmpeg.exe`, `/usr/bin`, `/usr/local/bin`, `/snap/bin`, `/opt/homebrew/bin`, and `/opt/local/bin`.

Typical installs:

```powershell
# Windows (WinGet)
winget install Gyan.FFmpeg
```

```bash
# Ubuntu / Debian
sudo apt install ffmpeg

# macOS (Homebrew)
brew install ffmpeg
```

After installing, open a new terminal (or restart the app) so the updated `PATH` is picked up. If FFmpeg is missing, the player shows a message instead of failing silently. Only text subtitles can be extracted; image subtitles (PGS, VobSub, DVB) need OCR and are not supported.

## Versioning

Nuvio2o77 uses its own `MAJOR.MINOR.PATCH` version, independent of upstream:

- `composeApp/Configuration/DesktopVersion.properties` stores `VERSION_NAME`, `VERSION_CODE`, and `UPSTREAM_VERSION_NAME`.
- Release titles use the fork version, for example **Nuvio2o77 v1.4.2**.
- Release descriptions state the upstream base, for example **Nuvio Desktop 0.1.45-beta**.
- Windows and Linux share the same tag (`v1.4.2`) so both packages belong to the same fork version.
- When a new upstream version is merged, update `UPSTREAM_VERSION_NAME` and bump the fork version according to the scope of the changes.

**Current release:** fork `1.4.2`, based on upstream `0.1.45-beta`.

## Build from source

The fork code lives on the `subtitulos-custom` branch:

```bash
git clone https://github.com/Ryu2O77/Nuvio2o77.git
cd Nuvio2o77
git checkout subtitulos-custom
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

Platform-specific packaging:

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

## Credits

Nuvio2o77 is built on top of [Nuvio Desktop](https://github.com/NuvioMedia/NuvioDesktop) by NuvioMedia. This is a personal fork and is not affiliated with or endorsed by the upstream project.

- Upstream: [NuvioMedia/NuvioDesktop](https://github.com/NuvioMedia/NuvioDesktop)
- Fork: [Ryu2O77/Nuvio2o77](https://github.com/Ryu2O77/Nuvio2o77)
- License: [GNU General Public License v3.0](./LICENSE)
