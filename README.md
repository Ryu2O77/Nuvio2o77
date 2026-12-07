<div align="center">

  <img src="https://nuvio.tv/assets/nuvio-app-logo-wordmark.webp" alt="Nuvio" width="320" />

  <p>
    <strong>Nuvio2o77</strong> es un fork personal de Nuvio Desktop para Windows y Linux.
    <br />
    Mantiene la base de Nuvio y añade mejoras propias para anime, subtítulos y reproducción.
  </p>

  [Descargas del fork](https://github.com/Ryu2O77/Nuvio2o77/releases/latest) · [Código del fork](https://github.com/Ryu2O77/Nuvio2o77) · [Nuvio original](https://github.com/NuvioMedia/NuvioDesktop)

</div>

## 🍴 Nuvio2o77 (fork)

| | |
|---|---|
| **Versión del fork** | `1.0.0` |
| **Base upstream** | Nuvio Desktop `0.1.41-alpha` |
| **Rama** | `subtitulos-custom` |
| **Plataformas** | Windows x64 (MSI) y Linux x86_64 (AppImage) |

Descarga la última compilación desde [GitHub Releases](https://github.com/Ryu2O77/Nuvio2o77/releases/latest).

## ✨ Funciones exclusivas del fork

### Anime4K

- Activación y selección de modo desde el reproductor con el botón **4K** o desde **Ajustes → Nuvio2o77**.
- Tres modos: **Rápido**, **Suave y claro** y **Nítido y detallado**.
- **Clic izquierdo** en el botón 4K para avanzar de modo.
- **Clic derecho** para retroceder; desde el primer modo vuelve a desactivar Anime4K.
- La etiqueta del botón indica el modo activo.

> En Linux el ajuste está presente, pero el puente nativo todavía no aplica los shaders de Anime4K.

### Subtítulos

- Estilos y overlay propios: color de texto, contorno, fondo, sombra, fuente, tamaño, posición y opacidad.
- Limpieza de etiquetas SDH y conservación del estilo original en ASS/SSA.
- Botón para cargar un subtítulo desde archivo.
- **Arrastrar y soltar** archivos de subtítulos sobre el reproductor (Windows).
- Los subtítulos se dibujan sobre toda la ventana y no se recortan en vídeos que no son 16:9.
- Badge **SUBS** en cada stream con enlace directo: lee el archivo bajo demanda y lista los idiomas integrados, con filtro de idiomas.
- Ajuste del retardo de subtítulos visible en pantalla.

### Precarga y siguiente episodio

- Precarga de streams de **Continuar viendo**, con cantidad de títulos y duración de caché configurables.
- Precarga de las fuentes del siguiente episodio en cuanto se conoce.
- Caché opcional del **vídeo** del siguiente episodio, con descarga programable y pausa automática si la reproducción actual necesita ancho de banda.
- Popup de siguiente episodio compacto: permite ocultar la miniatura, el título o ambos.
- Reutilización del reproductor nativo al cambiar de episodio en Windows.

### Búsqueda y rendimiento

- **Buscador de fuentes por nombre de archivo** en la pantalla de selección de streams y en el panel de fuentes del reproductor. Filtra por nombre, título, descripción y metadatos, sin distinguir mayúsculas.
- Renderer **OpenGL** activado por defecto en Windows para evitar cuelgues de Direct3D; se puede cambiar en **Ajustes → Avanzado**.
- Categoría de ajustes **Nuvio2o77** que reúne todas las opciones del fork.
- Ventana identificada como **Nuvio2o77**.
- «¡Rayos!» en lugar del interjectivo original.

## 🏷️ Versionado del fork

El fork usa su propio versionado `MAJOR.MINOR.PATCH`, independiente de la versión de Nuvio:

- `composeApp/Configuration/DesktopVersion.properties` define `VERSION_NAME`, `VERSION_CODE` y `UPSTREAM_VERSION_NAME`.
- El **título de cada release** usa la versión del fork, por ejemplo `Nuvio2o77 v1.0.0`.
- La **descripción de cada release** indica la versión base de upstream, por ejemplo `Base upstream: Nuvio Desktop 0.1.41-alpha`.
- Windows y Linux se publican bajo el mismo tag (`v1.0.0`) para que ambos instaladores correspondan a la misma versión del fork.
- Al integrar una nueva versión de upstream se actualiza `UPSTREAM_VERSION_NAME` y se incrementa la versión del fork según el alcance de los cambios.

## ⚠️ Alpha Software - Slow Development - Testers Only

Nuvio Desktop is currently in alpha and is intended only for testers. It is under development and is not suitable for daily use.

Expect breaking changes with every update. Features, settings, stored data, and compatibility may change or stop working without notice. Do not rely on this build as your primary media app, and report any issues you encounter during testing.

## Get Nuvio Desktop

The upstream project is available at [NuvioMedia/NuvioDesktop](https://github.com/NuvioMedia/NuvioDesktop).

- Windows: MSI installer
- macOS: DMG installer
- Linux: DEB, RPM, Flatpak, or AppImage

## Build from source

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
