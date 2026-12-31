# Código de «خط العرسان / The Newlywed Line»

Página web sin instalación ni internet. Se abre `index.html` en un navegador. No usa librerías externas; las tres tipografías están en `fonts/` (licencia libre SIL OFL).

## Mapa de archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | Marco de la página: encabezado, menú y pie. Carga todo lo demás en orden |
| `js/config.js` | Nombres de la pareja e idioma inicial |
| `js/data/ui-text.js` | Textos de botones, títulos y avisos (árabe e inglés) |
| `js/data/stops-early.js`, `stops-late.js` | Las 9 paradas del manual |
| `js/data/quotes.js` | Versículos y hadices. **No editar el árabe a mano** |
| `js/data/missions.js` | Misiones diarias y medallas |
| `js/data/quiz.js` | Preguntas y diagnósticos del test |
| `js/data/emergencies.js` | Casos del freno de emergencia |
| `js/logic.js` | Cálculos: misión del día, puntos, test. No toca la pantalla |
| `js/storage.js` | Guarda el avance en el navegador (`localStorage`) |
| `js/install.js` | Botón «Agregar a la pantalla de inicio» y arranque del modo sin internet |
| `service-worker.js` | Guarda la app en el teléfono para usarla sin internet |
| `offline-files.js` | Lista de archivos que se guardan. **Se genera sola; no editar** |
| `manifest.webmanifest`, `icons/` | Nombre, colores e íconos de la app instalada |
| `js/art.js` | Dibujos del tranvía y las dos ciudades |
| `js/views/*.js` | Una pantalla por archivo |
| `js/main.js` | Elige la pantalla y responde a los botones |
| `css/base.css`, `css/screens.css`, `css/fonts.css` | Colores y elementos generales, cada pantalla, tipografías |
| `tests/` | Pruebas automáticas |
| `tools/make_offline_list.py` | Rehace `offline-files.js` |
| `tools/build_single_file.py` | Junta todo en un solo archivo HTML para enviar |

## Cómo se conecta

`data` → `logic.js` y `storage.js` → `views` → `main.js`. La dirección decide la pantalla: `#home`, `#missions`, `#test`, `#brake`, `#sos-…` o el id de una parada.

## Dónde cambiar cada cosa

- Un chiste o consejo: en `js/data/`, cambiando `ar` y `en`. No cambiar los `id`, porque el avance guardado los usa.
- Un nombre: `js/config.js`.
- Un color: al principio de `css/base.css`.

## Pruebas

Desde la carpeta `app/` (necesita Node 22): `node --test tests/*.test.js`

Comprueban los cálculos, que cada texto exista en los dos idiomas y que las citas sean iguales a la fuente (`tests/quote-sources.json`).

Después de cualquier cambio, en este orden:

1. `python3 tools/make_offline_list.py` rehace la lista de archivos. Sin esto, los teléfonos que ya tienen la app no reciben el cambio (una prueba lo avisa).
2. `python3 tools/build_single_file.py` rehace `newlywed-line.html`.

Los teléfonos descargan la versión nueva al abrir la app y la muestran la próxima vez que se cierra y se abre.
