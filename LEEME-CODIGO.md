# Código de «خط العرسان / The Newlywed Line»

Son dos apps con el mismo código: una para Ahmed (`ahmed/`) y otra para Fatma (`fatma/`). Cada uno usa la suya en su propio teléfono y le lee en voz alta al otro. Son páginas web sin cuentas ni servidor; se instalan en el teléfono y funcionan sin internet. No usan librerías externas; las tres tipografías están en `shared/fonts/` (licencia libre SIL OFL).

## Qué cambia entre las dos

| Parte | Cómo funciona |
|---|---|
| Manual | Cada app muestra solo la tarjeta de su dueño, para leerla en voz alta. Ahmed lee primero, porque algunas líneas de Fatma responden a las de él |
| Misiones | Cada app muestra la misión secreta de su dueño y la misión de los dos. La de los dos sale de la fecha, así que es la misma en ambos teléfonos |
| Puntos y medallas | Se cuentan en cada teléfono por separado; no se envía nada |
| Test | Cada teléfono pregunta sobre su dueño: él lee, responde en secreto y anota lo que adivina el otro |
| Freno de emergencia | Igual en las dos; el árabe se dirige a un hombre o a una mujer |

## Mapa de archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Puerta de entrada con dos botones, uno para cada app |
| `ahmed/`, `fatma/` | Página y datos de instalación de cada app. **Se generan solos; no editar** |
| `shared/js/config.js` | Nombres de la pareja, idioma inicial y de quién es la app |
| `shared/js/data/ui-text.js` | Textos de botones, títulos y avisos (árabe e inglés) |
| `shared/js/data/stops-early.js`, `stops-late.js` | Las 9 paradas del manual |
| `shared/js/data/quotes.js` | Versículos y hadices. **No editar el árabe a mano** |
| `shared/js/data/missions.js` | Misiones diarias y medallas |
| `shared/js/data/quiz.js` | Preguntas y diagnósticos del test |
| `shared/js/data/emergencies.js` | Casos del freno de emergencia |
| `shared/js/logic.js` | Cálculos: misión del día, puntos, test. No toca la pantalla |
| `shared/js/storage.js` | Guarda el avance en el navegador (`localStorage`), separado para cada app |
| `shared/js/install.js` | Botón para la pantalla de inicio y arranque del modo sin internet |
| `shared/js/art.js` | Dibujos del tranvía y las dos ciudades |
| `shared/js/views/*.js` | Una pantalla por archivo |
| `shared/js/main.js` | Elige la pantalla y responde a los botones |
| `shared/css/` | `base.css` (colores y elementos generales), `screens.css` (cada pantalla), `door.css` (puerta de entrada), `fonts.css` |
| `shared/icons/` | Ícono de cada app |
| `service-worker.js` | Guarda las dos apps en el teléfono para usarlas sin internet |
| `offline-files.js` | Lista de archivos que se guardan. **Se genera sola; no editar** |
| `tools/page.template.html` | Plantilla de la página de las dos apps |
| `tools/build_all.py` | Rehace todo lo que se genera |
| `tests/` | Pruebas automáticas |

## Cómo se conecta

`data` → `logic.js` y `storage.js` → `views` → `main.js`. La página de cada app dice de quién es con `data-owner`. El final de la dirección decide la pantalla: `#home`, `#missions`, `#test`, `#brake`, `#sos-…` o el id de una parada.

## Dónde cambiar cada cosa

- Un chiste o consejo: en `shared/js/data/`, cambiando `ar` y `en`. Si tiene `arFatma`, es la versión en árabe que le habla a ella: hay que cambiarla también. No cambiar los `id`, porque el avance guardado los usa.
- Un nombre: `shared/js/config.js`. El nombre bajo el ícono: `tools/build_pages.py`.
- Un color: al principio de `shared/css/base.css`.

## Después de cualquier cambio

`python3 tools/build_all.py` rehace las páginas, la lista de archivos sin internet y las versiones en un solo archivo (`newlywed-line-ahmed.html` y `newlywed-line-fatma.html`). Sin esto, los teléfonos que ya tienen la app no reciben el cambio; una prueba lo avisa.

Los teléfonos descargan la versión nueva al abrir la app y la muestran la próxima vez que se abre.

## Pruebas

- Cálculos y textos (necesita Node 22 y Python 3): `node --test tests/*.test.js`
- Recorrido completo de las dos apps en un navegador (necesita Playwright): `node tests/browser/walkthrough.js`
