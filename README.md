# Video Vertical 9:16 — Estilo 2D Cartoon (Navidad • 3.000 Bs)

Proyecto limpio en **TypeScript + Remotion** y **Edge TTS** en español para generar un video vertical `1080×1920` (9:16, ~35s) en estilo **2D cartoon** con:

- Contornos negros gruesos, colores planos limpios con sombras suaves y arquitectura detallada.
- Personaje 2D animado con parpadeo, respiración, lip-sync y poses por escena (incluyendo cierre limpio sin bucle señalando hacia abajo).
- Movimientos dinámicos de cámara (zooms, paneos, sacudida de impacto y transiciones ágiles).
- Efectos de sonido (SFX) cortos generados localmente en `public/sfx/*.wav`.
- Subtítulos **karaoke** centrados en mayúsculas gruesas con contorno negro nítido, píldora activa de colores vivos (amarillo, rojo, verde, azul), píldora pequeña superior con título de escena y barra fina de progreso.
- Narración con **Edge TTS** por escena separada, eliminando puntos y comas finales y uniendo con un respiro corto de `0.2s`.
- Workflow listo en `.github/workflows/render-video.yml` para renderizar el MP4 en **GitHub Actions** y subirlo en **Artifacts**.

## Configuración rápida de voz y velocidad

La configuración central vive en [`config/scenes.json`](config/scenes.json):

```json
{
  "voice": "es-CO-GonzaloNeural",
  "rate": "+13%",
  "pauseBetweenScenesSeconds": 0.2
}
```

También puedes cambiar directamente las variables por defecto al inicio de [`scripts/generate_audio.py`](scripts/generate_audio.py) (`DEFAULT_VOICE` y `DEFAULT_RATE`) o pasarlas como *inputs* al lanzar el workflow manualmente desde GitHub Actions.

## Uso local

```bash
npm install
python3 -m pip install edge-tts
npm run audio      # Genera SFX y audio Edge TTS por escena + timeline karaoke
npm run typecheck  # Verifica TypeScript
npm run render     # Exporta out/video-navidad-ia.mp4 (1080x1920, H.264, AAC)
```

## Estructura

```
config/scenes.json                 # Fuente única de voz, velocidad, pausa y escenas exactas
scripts/generate_sfx.py            # Síntesis Python stdlib de SFX (pop, whoosh, chime, slash, click, rise)
scripts/generate_audio.py          # Edge TTS por escena + unión ffmpeg con 0.2s + WordBoundary karaoke
src/components/                    # Theme, CameraRig, Character2D, VenezuelaMap, ArchitectureDecor, KaraokeSubtitles, BottomBadge
src/scenes/                        # Scene1Studio, Scene2Offer, Scene3Showcase, Scene4CTA
src/Video.tsx                      # Composición principal Remotion
.github/workflows/render-video.yml # Render automático en GitHub Actions + upload Artifact
```
