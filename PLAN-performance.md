# Muchos popups en una misma vista: rendimiento — Plan

> Estado: **por implementar** · Base: versión 0.25.0 (`8597368`) y Home Assistant 2026.12.3 · El prototipo cambia dos archivos de `src/` y suma 27 líneas netas
> Medido en la instancia `dev/` con `node dev/perf.mjs`. Contrastado con `home-assistant/frontend@20261125.7` y con `20261125.4`, el que trae Home Assistant 2026.12.0.

---

## 1. El problema

En una vista puede haber decenas de popups, más las copias que la card monta de otras vistas (`scope: dashboard`) y de la biblioteca. La duda es si muchas instancias gastan de más en procesador, memoria o red.

**Respuesta corta: no hay ningún problema grave.** Un popup cerrado cuesta en cada actualización un tercio que una `tile` visible y casi lo mismo que una card nativa oculta. El coste crece en línea recta con el número de popups; no se ha encontrado ninguna fuga propia; abrir uno tarda lo mismo haya 1 o 100. Quedan cuatro cosas que se hacen de más y se pueden quitar sin que nada cambie.

## 2. Método y línea base

```bash
node dev/perf.mjs updates --json antes.json                       # la versión de dist/
node dev/perf.mjs updates --bundle otra.js --json despues.json    # otra compilación
node dev/perf.mjs compare antes.json despues.json
node dev/perf.mjs look capturas-antes                             # capturas y DOM
```

- **Equipo:** Apple M4 Pro, Chromium sin ventana. `--cpu 6` lo hace seis veces más lento, como una tablet de pared.
- **Casa:** la de `dev/` y 1500 entidades más inventadas en el navegador. Sin UIX: con UIX, 100 popups añaden lo mismo, 0,171 ms por actualización contra 0,170.
- **Cifras:** mediana ± desviación absoluta mediana de 5 repeticiones. En `updates`, `editing` y `opened`, cada una con la página recién cargada. La memoria y la CPU lenta, 3; las fugas, una sola pasada de 50 usos.
- **Actualización:** un estado nuevo de una entidad que ninguna card muestra. Es lo que más se repite: cada cambio de la casa llega a todas las cards. Se envían 500 seguidas y se divide.
- **Hilo principal:** `TaskDuration` del navegador, no `ScriptDuration`, que da menos de lo que dice un perfil de lo mismo.
- Cada tabla compara con la misma vista sin popups («nada») y con las mismas cards nativas.

**Coste de una actualización, en ms** (nada: 0,087 ± 0,003)

| En la vista                                    | 1     | 10    | 50    | 100               |
| ---------------------------------------------- | ----- | ----- | ----- | ----------------- |
| Popup                                          | 0,094 | 0,110 | 0,179 | **0,257** ± 0,002 |
| Popup con `match`                              | 0,095 | 0,110 | 0,173 | 0,255 ± 0,001     |
| Popup con páginas                              | 0,093 | 0,107 | 0,178 | 0,251 ± 0,001     |
| Popup con `open_when` (estado)                 | 0,094 | 0,118 | 0,204 | 0,310 ± 0,000     |
| Popup con `open_when` (pantalla)               | 0,096 | 0,122 | 0,228 | 0,361 ± 0,002     |
| `scope: dashboard`, `visibility` y `open_when` | 0,097 | 0,135 | 0,293 | 0,486 ± 0,009     |
| Copias de otra vista                           | 0,091 | 0,093 | 0,112 | 0,134 ± 0,001     |
| Copias de otra vista, con `visibility`         | 0,093 | 0,099 | 0,134 | 0,176 ± 0,001     |
| Copias de la biblioteca                        | 0,091 | 0,094 | 0,111 | 0,133 ± 0,000     |
| Copias de la biblioteca, con `visibility`      | 0,092 | 0,098 | 0,135 | 0,177 ± 0,001     |
| `more-info-state-card`                         | 0,097 | 0,147 | 0,315 | 0,522 ± 0,001     |
| `more-info-controls-card`                      | 0,097 | 0,124 | 0,233 | 0,371 ± 0,001     |
| _Nativa oculta (`tile` con `visibility`)_      | 0,094 | 0,103 | 0,161 | 0,227 ± 0,001     |
| _Nativa visible (`tile`)_                      | 0,096 | 0,149 | 0,364 | 0,606 ± 0,002     |

Un popup cerrado son 1,7 µs por actualización; una nativa oculta, 1,4; una `tile`, 5,2. Ninguno recalcula estilos ni layout. Con la casa emitiendo 10 cambios por segundo, 100 popups son un 0,17 % del procesador en este equipo y cerca de un 1 % en una tablet.

**Lo demás, con 100 en la vista** (hilo principal, ms)

| Medida                                             | Nada                | Popup                | Popup con `match`    | `open_when`          | `tile` nativa          |
| -------------------------------------------------- | ------------------- | -------------------- | -------------------- | -------------------- | ---------------------- |
| Entrar en la vista por primera vez                 | 16,5 ± 0,9          | 25,0 ± 0,1           | **76,2 ± 0,6**       | 35,1 ± 1,7           | 61,0 ± 3,5             |
| Volver a ella                                      | 26,4 ± 0,6          | 30,7 ± 0,5           | 32,2 ± 0,1           | 44,7 ± 2,1           | 61,8 ± 6,1             |
| Cargar la página                                   | 123 ± 17            | 128 ± 5              | —                    | —                    | —                      |
| Una actualización en modo edición                  | 0,121               | **1,21 ± 0,00**      | —                    | 1,23 ± 0,02          | 0,890 ± 0,002          |
| Memoria con todo quieto (KB / nodos / _listeners_) | 15 048 / 3572 / 645 | 15 900 / 4803 / 1050 | 15 827 / 4798 / 1044 | 16 482 / 5003 / 1450 | 17 288 / 18 072 / 4044 |

| Abrir                                       | Primera vez | Siguientes |
| ------------------------------------------- | ----------- | ---------- |
| Con 1 popup en la vista: hasta terminar, ms | 258 ± 5     | 246 ± 11   |
| Con 100: hasta terminar, ms                 | 245 ± 0     | 241 ± 10   |
| Con 100: hilo principal, ms                 | 42,9 ± 0,5  | 37,8 ± 0,6 |

Casi todo ese tiempo es la animación de Home Assistant. El more-info nativo tarda 241 ± 2 y 232 ± 3 ms; un popup con ese mismo contenido, 237 ± 2 y 237 ± 4.

**Lo que no se midió:** una tablet real, el servidor en un equipo modesto (las cifras del servidor son de este), otro navegador que no sea Chromium, la app de Home Assistant y la pestaña oculta por separado. Con Home Assistant 2026.12.0 se ha leído el código, no se ha ejecutado.

## 3. Hallazgos por tópico

| #   | Tópico                        | Qué se encontró                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Resultado                   |
| --- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| 1   | Actualizaciones de estado     | Una card oculta hace un ciclo entero de Lit con cada `hass` y no pinta nada (0,21 µs por card). Además, en vistas de secciones HA pide `getGridOptions()` a cada card cada vez, y ahí se lee `location.pathname` (0,23 µs)                                                                                                                                                                                                                                                                                   | **M3 y M4**                 |
| 2   | Condiciones                   | Una suscripción por lista, no dos: HA resuelve en el navegador la contraria antes de suscribirla. Un popup `scope: dashboard` de la vista en pantalla se vigila dos veces, en la card y en su copia, y otra la propia `hui-card` de HA: 300 suscripciones con 100. En el servidor solo cuestan las de plantilla, que se revisan cada segundo: 0,9 % de un núcleo con 100 y 1,9 % con 400. 400 de estado: 0,1 %, como sin ninguna. Al volver a una vista se suscriben de nuevo, como las de las cards nativas | Bien. Lo doble, en **A1**   |
| 3   | Copias remotas                | 0,5 µs por copia y actualización, también fuera de los dashboards. La biblioteca se descarga una vez; la configuración del dashboard no se descarga: HA ya la tiene. Cambiar de vista no envía nada al servidor                                                                                                                                                                                                                                                                                              | Bien. M3 también las mejora |
| 4   | Precarga                      | Con `match` busca una entidad de ejemplo mirando todas las de la casa, con varios objetos nuevos por cada una: 0,5 ms por popup con 1650 entidades. Es lo más caro que hace la card. La descarga de código es la de HA y no se repite: 50 popups con 18 tipos de card piden los mismos 145 archivos que uno                                                                                                                                                                                                  | **M1**                      |
| 5   | Registro                      | Con 100 popups: buscar por ID, 13 µs; por entidad, 29 µs, una vez por toque. `checkLocation` y `syncDashboard` sin cambios: menos de 1 µs. Los avisos al registrar ya se agrupan                                                                                                                                                                                                                                                                                                                             | Bien                        |
| 6   | Montaje, desmontaje, edición  | Montar un popup: 0,09 ms, la quinta parte que una `tile`. En modo edición cada _placeholder_ se dibuja entero con cada `hass`, y para su nota recorre todos los popups: 100 × 100 cada vez. Es el único coste que no crece en línea recta                                                                                                                                                                                                                                                                    | **M2**                      |
| 7   | Apertura y cierre             | Igual con 1 que con 100, y como el more-info nativo. Ninguna tarea de más de 50 ms. Con la CPU 6x y el mismo contenido, 322 y 278 ms contra 318 y 269                                                                                                                                                                                                                                                                                                                                                        | Bien                        |
| 8   | Popup abierto                 | Un popup de 8 cards añade 0,06 ms por actualización; si cambia algo que muestra, 0,11 ms y 0,24 de estilos y layout. Con 100 popups detrás, casi lo mismo                                                                                                                                                                                                                                                                                                                                                    | Bien                        |
| 9   | Memoria                       | 8,5 KB por popup cerrado; una nativa oculta, 7,7, y una `tile`, 22. Tras 50 cambios de vista, 50 de panel, 50 aperturas y 50 entradas al modo edición quedan 0 nodos y 0 _listeners_ de más. La memoria de JavaScript crece 1,3 a 1,5 KB por cambio de vista, con y sin popups, y 3 KB por apertura (el more-info nativo, 1,5): comparando dos volcados, es código que compila el navegador, no objetos                                                                                                      | Bien                        |
| 10  | Arranque                      | 375 KB, 115 comprimidos. Leerlo y ejecutarlo: 7,7 ± 0,1 ms, una vez por carga. Por partes: controles 132 KB, núcleo 106, editor 66, idiomas 39, iconos 20, Lit 18                                                                                                                                                                                                                                                                                                                                            | Bien. Partirlo, en **A2**   |
| 11  | `state-card`, `controls-card` | 4,3 y 2,8 µs por actualización, menos que una `tile` (5,2), que tampoco filtra. El único reloj propio es el del mando a distancia, y solo mientras suena algo                                                                                                                                                                                                                                                                                                                                                | Bien                        |
| 12  | Editor                        | Cada tecla: 7,8 ms con 2 cards, 17,3 con 30 y 9,9 con 5 páginas de 6. Una pila nativa con las mismas 30: 13,8. Casi todo es HA redibujando la vista previa                                                                                                                                                                                                                                                                                                                                                   | Bien                        |
| 13  | CSS                           | Las hojas de Lit se comparten entre instancias. Cerrado, un popup no tiene estilos que calcular: 0 ms por actualización. Hay un solo `blur`, en el punto del panel táctil del mando                                                                                                                                                                                                                                                                                                                          | Bien                        |
| 14  | Inactividad                   | Con 100 popups, propios o copias, ningún temporizador ni fotograma en 25 s, y alrededor de 1 ms de hilo principal o menos cada 5 s                                                                                                                                                                                                                                                                                                                                                                           | Bien                        |

## 4. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                                                                                          |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | **Solo entra lo que mejora una medida**, y por encima del ruido. Lo demás está en [Descartado](#10-descartado), con su número, para no volver a intentarlo.                                                                                                                                                                       |
| R2  | **Las cards con condiciones siguen por el mismo camino.** Con `visibility` u `open_when`, el `hass` sigue llegando a los observadores en `willUpdate`. Pasárselo directamente ahorra 0,4 µs más por card, pero evalúa las condiciones a mitad del bucle con el que HA reparte el `hass`, y un popup podría cerrarse ahí en medio. |
| R3  | **Lo que decide si hay que dibujar va en el _setter_ de `hass`, no en `shouldUpdate`.** `popupsChanged()` llama a `requestUpdate()` sin nombre. Si coincide con un `hass` nuevo, `shouldUpdate` solo ve `hass` y descarta los dos: la nota del _placeholder_ se quedaría vieja. En el _setter_ cada petición cuenta por separado. |
| R4  | **La vista previa del editor no cambia:** se sigue dibujando con cada `hass`.                                                                                                                                                                                                                                                     |
| R5  | **Los filtros de `match` puntúan igual.** Solo dejan de mirarse los demás cuando uno ya no se cumple.                                                                                                                                                                                                                             |
| R6  | **Nada nuevo de Home Assistant.** Los cambios no usan ninguna función, evento ni elemento que la card no use ya.                                                                                                                                                                                                                  |

## 5. Mejoras, por impacto

Con 100 popups. «Lenta» es con `--cpu 6` y 3 repeticiones.

| #      | Archivo y función                                 | Causa                                                                                                     | Cambio                                                                        | Antes → después                                                                                                                                                                                                                 |
| ------ | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **M1** | `match.ts`, `filterResults` y `matchScore`        | Evalúa todos los filtros de cada entidad y guarda cada resultado en un objeto, aunque el primero ya falle | Puntuar y salir en el primero que no se cumple, empezando por los más baratos | Entrar en la vista: 76,2 ± 0,6 → 39,0 ± 4,5 ms (**−49 %**). Si ninguna entidad cumple: 75,1 → 34,8 ± 2,3. Lenta: 317 ± 8 → 162 ± 11                                                                                             |
| **M2** | `more-info-popup-card.ts`, `hass` (_placeholder_) | Cada _placeholder_ se redibuja con cada `hass`, y su nota recorre todos los popups                        | Dibujar solo si cambia algo de lo que muestra                                 | Una actualización en modo edición: 1,21 → 0,513 ± 0,003 ms (**−58 %**). Lenta: 7,42 → 2,97 ± 0,04                                                                                                                               |
| **M3** | `more-info-popup-card.ts`, `hass` (oculta)        | Un ciclo de Lit por card y por `hass` para devolver `nothing`                                             | Oculta y sin condiciones, guardar el `hass` y no pedir nada                   | Una actualización, con M4: 0,257 → 0,204 ± 0,002 ms (**−20 %**). Copias: 0,134 → 0,100 ± 0,001 (−25 %). Lenta: 1,41 → 1,09 ± 0,01. Ella sola, con la variante descartada en R2, que en estas cards hace lo mismo: 0,261 → 0,223 |
| **M4** | `more-info-popup-card.ts`, `getGridOptions`       | `_computeSurface()` lee `location.pathname` antes de saber si hace falta                                  | Mirar antes `this._preview`                                                   | Ella sola: 0,261 → 0,235 ± 0,003 ms (−10 %). Es lo que ganan también las cards con condiciones                                                                                                                                  |

| #   | Riesgo funcional                                                         | Cómo se prueba que nada cambió                                                                                                                                                                              |
| --- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M1  | Que un popup deje de aplicar a una entidad, o gane otro                  | Test nuevo que compara la puntuación con la fórmula anterior, copiada en el test, en todas las combinaciones de filtros y entidades. `match.test.ts` y `registry.test.ts`, sin tocar                        |
| M2  | Que un _placeholder_ se quede con un nombre, icono, idioma o nota viejos | Tests nuevos: cambia al cambiar su entidad, el registro de entidades, el idioma o la configuración de HA; no se dibuja con otra entidad; se dibuja si `popupsChanged()` coincide con un `hass` (R3). `look` |
| M3  | Que algo lea un `hass` viejo, o que falte la precarga                    | Tests nuevos: el `hass` que se lee es el último; la precarga ocurre si llega después de la configuración; oculta → vista previa dibuja con el último. `look`                                                |
| M4  | Ninguno: sin `_preview`, `_computeSurface()` nunca devuelve `preview`    | Los tests que ya existen                                                                                                                                                                                    |

**Con las cuatro juntas,** un popup cerrado cuesta menos que una card nativa oculta: 0,204 ms contra 0,227. Con `open_when`, 0,310 → 0,291 (−6 %), y con `scope: dashboard` y condiciones, 0,486 → 0,449 (−7 %). Sin cambios, como debe ser: `tile`, `state-card`, el editor, la apertura, la carga de la página y las fugas.

## 6. Código

**`match.ts`.** `filterResults` se reemplaza por una función que devuelve el peso, o -1 en cuanto un filtro no se cumple:

- Orden: `domain`, `entity_glob`, `integration`, `area`, `label`. El dispositivo solo se busca si hay `area` o `label`.
- Pesos: 1 cada filtro y `SCORE_LABEL` la etiqueta. Sin ningún filtro, -1.
- `domain` se compara con `computeDomain` de `ha/entity.ts`. Con `split(".")[0]`, como ahora, se pierde casi toda la mejora: de 35 a 66 ms.
- `exclude`, `entities` y la entidad propia no se tocan.

**`more-info-popup-card.ts`.** `hass` deja de ser `@property` y pasa a ser un par `get` / `set`:

```ts
public set hass(hass: HomeAssistant | undefined) {
  const previous = this._hass;
  this._hass = hass;
  if (this._needs(hass, previous)) this.requestUpdate("hass", previous);
}
```

`_needs` mira, en este orden:

1. Hay `_visibility` u `_openWhen`: sí (R2).
2. `_preloaded !== _config`: sí. Es la precarga, que aún espera un `hass`.
3. En la vista previa: sí. Oculta: no.
4. En un _placeholder_: si cambió `states[entity]`, `entities`, `language` o `config`. Es todo lo que lee: el nombre y el icono de su entidad, los textos (`localize()` usa `language`) y la versión de HA. `ha-state-icon` toma lo suyo del contexto de HA.

`willUpdate` queda igual, salvo que `_previewZones` recibe el `hass` siempre, no solo si cambió. Una card que pasa de _placeholder_ a vista previa pudo recibir uno sin redibujarse.

**Por qué puede dejar de ser `@property`.** Lit solo aporta ahí la llamada a `requestUpdate` y recuperar lo asignado antes de registrar el elemento. HA no crea la card hasta que está registrada: `create-element-base.ts` muestra otra y espera a `whenDefined`.

## 7. Fases

Un commit por fila, cada uno con sus tests, para poder quitar uno sin los demás.

| Fase                | Archivos                                 | Contenido                                                          |
| ------------------- | ---------------------------------------- | ------------------------------------------------------------------ |
| 0. Antes            | —                                        | `look` y las medidas de la 0.25.0, guardadas fuera del repositorio |
| 1. `match`          | `match.ts`, `test/match-score.test.ts`   | M1                                                                 |
| 2. `getGridOptions` | `more-info-popup-card.ts`                | M4                                                                 |
| 3. `hass`           | `more-info-popup-card.ts`, un test nuevo | M2 y M3: es el mismo _setter_                                      |
| 4. Después          | `dist/`, este plan                       | Compilar, comparar y añadir la sección Resultado con los números   |

**Si una fase no repite su mejora** al medirla (al menos la mitad de la prevista), no entra y se anota en Descartado.

## 8. Verificación

**Automática:** `typecheck`, `lint`, tests y `build`. Los tests que ya existen no se modifican: con el prototipo pasan los 854.

**Que no se ve ningún cambio:** `node dev/perf.mjs look antes`, y lo mismo con `--bundle` en `despues`; luego `diff -rq antes despues`. Guarda la captura y el DOM completo, con sus _shadow roots_, de la vista, tres popups, el modo edición antes y después de cambiar un estado, la salida de la edición, la biblioteca y dos editores, en computador y en teléfono. Dos pasadas de la 0.25.0 dan el mismo DOM en las 20 superficies, y en las imágenes hasta 88 píxeles de suavizado que varían como mucho 9 de 255. El prototipo da el mismo DOM y 3 píxeles que varían en 1. Con un error puesto a propósito, un _placeholder_ que no se redibuja, lo detecta en el DOM y en la imagen. Los `.txt` deben salir idénticos; un `.png` que difiera más que eso se mira.

**Que rinde lo previsto:** `updates`, `mount` y `editing` con `--counts 0,100`, y `leaks`, antes y después, con `compare`.

**A mano en Home Assistant 2026.12 (`dev/`):**

1. Popup por toque, enlace con `#`, `navigate`, `fire-dom-event` y more-info de una entidad con `match`: cada uno abre el mismo que antes, también con dos `match` que compiten y con etiqueta.
2. `open_when` por estado, plantilla y pantalla: abre, cierra y se reabre como en [PLAN-open-when](PLAN-open-when.md). Con un popup abierto por condiciones, apagar la señal.
3. Modo edición: cambiar el nombre y el icono de la entidad de un popup sin `name`; el _placeholder_ lo muestra sin recargar. Cambiar el idioma. Añadir en la biblioteca un popup con el mismo ID.
4. Editor: la vista previa sigue los estados en vivo. Abrirlo, cerrarlo y volver a abrirlo.
5. Dashboard con vistas `sections`, `masonry`, `panel` y `sidebar`. Popups dentro de una pila y de una `conditional`.
6. Biblioteca y `scope: dashboard` desde otra vista, y al volver de Configuración.
7. Home Assistant 2026.12.0, además del actual.

## 9. Riesgos

| Riesgo                                                                    | Mitigación                                                                                                                                                                |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| El _placeholder_ empieza a mostrar algo nuevo y nadie actualiza `_needs`  | El comentario del _setter_ lo dice, y hay un test por cada cosa que lee                                                                                                   |
| Otra herramienta (UIX, card-mod) espera el ciclo de Lit de la card oculta | UIX reacciona a `updated()` de cada dibujo; oculta no hay nada que vestir. Repetir `uix.test.ts` y `look` con `--uix`                                                     |
| Una versión futura de HA crea la card antes de registrarla                | La propiedad puesta antes taparía el _setter_ y no llegaría ningún `hass`. Hoy no ocurre en 2026.12.0 ni en la actual, y HA espera al registro de todas las cards propias |
| Las medidas no se repiten en otro equipo                                  | Se comparan siempre dos compilaciones en el mismo equipo y en la misma sesión                                                                                             |

## 10. Descartado

| Sospecha                                                       | Medida                                                                                                                  | Por qué no                                                                                                                               |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `openWhen.resume()` por card y `hass` es N × señales           | Agruparlo en una sola llamada: 0,283 → 0,269 ms con 100 `open_when`                                                     | 0,14 µs por card, y cambia el momento en que se abre un popup                                                                            |
| Señales pendientes que se reintentan con cada `hass` al editar | Con 50 popups y 0, 1 o 5 pendientes: 0,551, 0,544 y 0,541 ms. Con 100 y 1 o 10: 1,17 y 1,18                             | No se nota                                                                                                                               |
| Pasar el `hass` a los observadores sin ciclo de Lit            | 100 `open_when`: 0,323 → 0,283 ms                                                                                       | R2                                                                                                                                       |
| Buscar solo la primera entidad de ejemplo de `match`           | Sola: 73 → 34 ms, pero nada si ninguna cumple (75 → 75). Además de M1: 44 → 36 ms en una tanda y sin diferencia en otra | M1 cubre los dos casos sin repetir las reglas de `sampleCandidates`                                                                      |
| Comparar antes el ID en `withId` del registro                  | Sola: 1,23 → 1,11 ms en modo edición. Con M2: 0,520 contra 0,523                                                        | M2 ya lo evita                                                                                                                           |
| `shouldUpdate` en `state-card` y `controls-card`               | 4,3 y 2,8 µs, menos que una `tile`                                                                                      | Muestran varias entidades, tiempos y plantillas: mucho que olvidar por poco                                                              |
| Precargar menos                                                | 50 popups de 18 tipos de card: 159 ± 13 ms de carga, contra 144 ± 4 con uno: dentro del ruido                           | La primera apertura esperaría la descarga                                                                                                |
| Limitar las copias en `keep_alive` con `match`                 | 116 KB y 1560 nodos por entidad abierta                                                                                 | Está documentado que guarda uno por entidad, y es opcional                                                                               |
| Índices en el registro en vez de recorrerlo                    | 13 a 29 µs con 100 popups                                                                                               | Una vez por toque                                                                                                                        |
| Quitar los seis intentos tras navegar (`WARM_UP_DELAYS`)       | Menos de 1 µs cada uno si nada cambió                                                                                   | Cubren un dashboard que tarda en cargar                                                                                                  |
| Nodos que quedan al abrir muchas veces con `keep_alive`        | 7 por apertura con las cards de la prueba                                                                               | Son de HA: `ha-switch`, `ha-icon-button` y `ha-dropdown` dejan 1 o 2 cada vez que se vuelven a conectar, también en una vista sin popups |

## 11. Propuestas aparte

Exigen cambiar algo del comportamiento, de los tiempos o de la instalación. No se implementan con este plan.

| #   | Propuesta                                                                             | Ganancia medida                                                                                                                                                                          | Qué cambiaría                                                                                                                                                                                                                                        |
| --- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A1  | **Compartir el observador** entre cards con las mismas condiciones y la misma entidad | `scope: dashboard` con condiciones, sobre las cuatro mejoras: 0,454 → 0,344 ms por actualización (−24 %), 42 → 29 ms al entrar en la vista y 300 → 100 suscripciones. Pasa los 854 tests | La respuesta de `open_when` llegaría en otro momento al volver a una vista. Las condiciones `view_columns` no se podrían compartir: dependen de dónde está la card. Tiene sentido si alguien usa decenas de popups `scope: dashboard` con plantillas |
| A2  | **Cargar el editor aparte** (_code splitting_)                                        | Hasta 66 KB de 375. Leer y ejecutar todo son 7,7 ms, así que como mucho 1 o 2 ms por carga                                                                                               | HACS instala un solo archivo: habría que publicar varios y cuidar que sean de la misma versión                                                                                                                                                       |

## 12. Fuera de alcance

- **Lo que cuesta Home Assistant mismo:** repartir el `hass` a cada card, pedir `getGridOptions()` cada vez o revisar las plantillas cada segundo.
- **Las cards que el usuario pone dentro del popup.** Se dibujan solo al abrirlo.
- **Otras integraciones que modifican todas las cards**, como UIX.
