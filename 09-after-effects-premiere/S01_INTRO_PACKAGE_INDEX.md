# Paquete de producción — S01_INTRO

**Estado:** paquete de trabajo preparado localmente para el usuario.  
**Duración de escena:** 7 segundos.  
**Formato:** 1920×1080, 24 fps.  
**Composición maestra:** 110 segundos (1:50), dentro del rango exigido por la pauta de clase.

## Qué contiene el paquete local

La carpeta descargable `COTE_S01_INTRO_PACKAGE.zip` contiene:
- Logo y emblema proporcionados por el usuario.
- Referencias de personajes recibidas para Ayanokoji, Horikita, Kushida y Ryuen.
- Fotograma de Ayanokoji extraído del anime proporcionado por el usuario.
- Clip de 7 segundos para la introducción.
- Clip de aula para el siguiente bloque.
- Composición editable `S01_INTRO.svg` y vista previa PNG/MP4.
- Script de Illustrator que crea un AI con capas y recursos colocados automáticamente.
- Script de After Effects que importa el AI, usa el clip animado y crea la composición maestra.

## Fuentes del material audiovisual

| Recurso | Fuente | Timecode original | Duración | Uso |
|---|---|---:|---:|---|
| `S01_AYANOKOJI_Clip_T1E01_04m27-04m34.mp4` | Video del usuario: Temporada 1, episodio 1 | 04:27–04:34 | 7 s | Primer plano de Ayanokoji para la introducción |
| `S02_Aula_Referencia_T1E01_06m58-07m04.mp4` | Video del usuario: Temporada 1, episodio 1 | 06:58–07:04 | 6 s | Plano general del aula como referencia para el bloque 2 |

Los clips se extrajeron sin audio para reservar la mezcla y la voz en off para una etapa posterior.

## Capas de Illustrator

1. `01_BG_BASE`
2. `02_VIDEO_STILL`
3. `03_FRAME_ACCENTS`
4. `04_EMBLEMA`
5. `05_LOGO`
6. `06_TITULOS`
7. `07_GRAFICOS`

El script de After Effects oculta el fondo y el fotograma fijo del AI, coloca el clip de anime como video en movimiento y conserva los elementos gráficos encima.

## Cómo abrir

1. Extraer `COTE_S01_INTRO_PACKAGE.zip`.
2. Ejecutar `Illustrator/S01_INTRO_Illustrator.jsx` desde Illustrator y seleccionar la carpeta raíz del paquete.
3. Se crea `Illustrator/S01_INTRO.ai` con logo, escudo, fotograma y gráficos colocados.
4. Ejecutar `AfterEffects/S01_INTRO_AfterEffects.jsx` y seleccionar la carpeta raíz.
5. Se crean `S01_INTRO_7S` y `COTE_MASTER_110S`.

## Derechos y almacenamiento

Los clips proceden de videos aportados por el usuario y las imágenes de identidad/personajes fueron aportadas por el usuario. El paquete se entrega para su flujo de trabajo. No se suben los binarios al repositorio público ni se redistribuyen públicamente. Las imágenes de referencia cuya procedencia no está confirmada no deben presentarse como recursos oficiales ni publicarse sin permiso.
