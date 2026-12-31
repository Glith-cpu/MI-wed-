# Zona Cero

Estructura:

- `index.html` – página principal (solo el esqueleto HTML)
- `css/` – estilos
- `fonts/` – fuentes (woff2)
- `img/` – imágenes (skins, iconos) en webp
- `js/` – código del juego dividido por módulos (se cargan en orden numérico)
- `js/audio-manifest.js` – lista de sonidos y voces → archivo .mp3 (y cargador de audio)
- `audio/sfx/` – efectos de sonido (armas, recargas, etc.)
- `audio/voces/` – voces de radio (b = Base, s0/s1 = escuadra)

## Cómo abrirlo
Haz doble clic en `index.html`. No necesita servidor.

- Abierto con doble clic usa `audio/sfx-bundle.js`, `audio/voces-bundle.js` e `img/imagenes-bundle.js` (respaldo del navegador).
- Subido a un hosting carga los `.mp3` y `.webp` sueltos de `audio/` e `img/`.
- Si cambias un sonido o imagen, reemplaza el archivo en su carpeta y regenera el paquete de respaldo correspondiente.

## Interfaz (rediseño)
- **Menú principal**: Jugar (Oleadas) · Tu equipo (Armería, Ajustes, Cómo jugar) · perfil arriba a la derecha.
- **Ajustes** (un solo lugar): Controles (Pantalla táctil / Teclado y ratón, con el editor de botones dentro) · Audio · Gráficos · Juego · Ayuda.
- **Pausa y fin de partida**: botones Ajustes y Menú principal.
- Todo el CSS del menú está en `css/menu.css`; la lógica en `js/23-menu-principal.js` y `js/15-ajustes.js`.
- Campaña, Clasificatoria y Emboscada fueron eliminadas. Solo queda el modo Oleadas.

## Pantalla táctil y progresión
- Botones táctiles fijos: Arma, Recarga, Esquivar, Granada, Artillería, Radio base, Apoyo aéreo (aparece cuando hay llamada) y Pausa. La camioneta muestra su botón solo cuando estás cerca o dentro.
- Se usan solos (Ajustes > Juego > Apoyos automáticos, activado por defecto en táctil): bengala de noche, paracaidistas, minicarros y subir a la camioneta. Lógica en `js/24-apoyos-auto.js`.
- Se eliminó el sistema de rangos. Queda el nivel (XP), que desbloquea armas. Las skins de tanques y minicarros ahora cambian con el nivel.
