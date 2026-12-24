# Partir del more-info nativo — Plan

> Estado: **implementado** en la versión 0.20.0 · Base: Home Assistant 2026.12
> Contrastado con `home-assistant/frontend@20261125.7` y con Home Assistant 2026.12.3 en `dev/`.
> Origen: al agregar la state card de un aire solo aparece el dial. Faltan modo, preset, ventilador y swing, y nada avisa que van en otra card.

---

## 1. Objetivo

Que un popup pueda **empezar idéntico al more-info nativo** con un clic y que después **todo se pueda editar**: quitar controles nativos, reordenarlos y mezclarlos con los propios, sin que nada salga dos veces.

## 2. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                              |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1  | **Copias editables, no un bloque.** El botón crea una state card y **una sola** controls card con los chips nativos. `control: more_info` sigue existiendo, pero es un bloque cerrado y no sirve de punto de partida cuando la entidad tiene chips.                   |
| P2  | **Las reglas son las de HA:** cada chip aparece si la entidad declara la función (`supported_features`) y tiene opciones, en el orden de `more-info-<dominio>`.                                                                                                       |
| P3  | **Identidad de un control = entidad + atributo.** Antes de agregar se revisan todas las cards del popup (todas las zonas, y dentro de stacks y condicionales). También cuentan las funciones de las cards `tile`, `thermostat` y `humidifier` (`climate-fan-modes`…). |
| P4  | **Los chips propios van en la misma controls card.** Si ya hay una con controles de la entidad, los que faltan se insertan ahí, en su lugar del orden nativo.                                                                                                         |
| P5  | **Un `more_info` se separa, no se duplica.** Si el popup ya tiene ese bloque, se ofrece cambiarlo por las partes editables.                                                                                                                                           |
| P6  | **Nada se agrega solo.** Siempre es un clic, con Deshacer. En un popup vacío el botón se ve destacado; con cards propias, es un botón más junto a «Probar popup».                                                                                                     |
| P7  | **Lo ignorado se recuerda en el navegador** (`localStorage`), por popup, entidad y parte. No se escribe nada en el YAML. Una función nueva de la entidad vuelve a avisar.                                                                                             |
| P8  | **La state card en automático pasa a verse como la nativa** en clima, humidificador y termo: valores actuales arriba y cambio temperatura / humedad. Con un control fijo (`control: temperature`) queda como hoy, igual que ya pasa con las persianas.                |
| P9  | **Un chip que la entidad no soporta no se dibuja.** Hace falta para popups de muchas entidades (`entity: this`): se agregan los chips de todas y cada una muestra los suyos.                                                                                          |
| P10 | **Sin entidad en el popup** se usa la de su state card, si hay una sola. Si no hay ninguna, el editor la pide.                                                                                                                                                        |

## 3. Qué dibuja el nativo y con qué se replica

| Dominio                                                             | State card                                               | Chips, en orden                                        | Además                               |
| ------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------ |
| `climate`                                                           | automático (**nuevo:** valores actuales, temp./humedad)  | modo, preset, ventilador, swing, swing horizontal      |                                      |
| `humidifier`                                                        | automático (**nuevo:** humedad actual)                   | encendido, modo                                        |                                      |
| `water_heater`                                                      | automático (**nuevo:** temperatura actual)               | modo, ausente                                          |                                      |
| `fan`                                                               | automático                                               | preset, dirección, oscilación                          |                                      |
| `light`                                                             | automático                                               | efecto                                                 | miembros, si es un grupo             |
| `vacuum`                                                            | automático, **nuevo** `show_clean_areas: false`          | velocidad, **nuevo** limpieza por área                 |                                      |
| `cover`, `valve`, `lock`, `siren`, `alarm…`, `switch`, `lawn_mower` | automático                                               | —                                                      | miembros, si es un grupo             |
| `media_player`                                                      | automático, con `remote: none` si tuviera control remoto | ninguno: fuente y sonido ya están en el control nativo | miembros, si es un grupo             |
| `script`                                                            | `control: script`                                        | —                                                      |                                      |
| `automation`, `button`, `input_button`                              | `control: more_info` / **nuevo** `state_row`             | —                                                      | historial y actividad en los botones |
| cámara, persona, clima (tiempo), temporizador, `update`…            | automático (ya es `more_info`)                           | —                                                      |                                      |
| `sensor`, `binary_sensor`, `number`, `select`, `text`, `event`…     | **nuevo** `control: state_row` (la fila de estado)       | —                                                      | historial y actividad (**nuevos**)   |

**Historial y actividad:** dos controles nuevos de la state card, `control: history` y `control: logbook`, que dibujan los elementos nativos `ha-more-info-history` y `ha-more-info-logbook`. Van en cards separadas para poder quitar cualquiera de las dos.

## 4. Fases

### Fase 1 — Que las copias se vean iguales

**State card**

- Fila `.current` y cambio temperatura / humedad (`more-info-climate`, `-humidifier`, `-water_heater`), con los márgenes nativos. Sin el valor actual repetido dentro del dial.
- `control: history | logbook`. Sin cabecera de estado, y no piden altura libre al popup.
- `show_clean_areas` (por defecto `true`).

**Chips** (`attributes.ts`, `controls-card.ts`)

| Chip                      | Hoy                                  | Nativo                                   |
| ------------------------- | ------------------------------------ | ---------------------------------------- |
| `hvac_mode`               | «Hvac mode», orden de la integración | «Mode», orden de HA, ícono según el modo |
| `state` (humidificador)   | nombre de la entidad                 | «State»                                  |
| `mode` (humidificador)    | nombre del atributo                  | «Mode»                                   |
| `operation_mode`          | nombre del atributo                  | «Mode», orden de HA, texto como estado   |
| `away_mode`               | ícono de flecha a la izquierda       | cuenta normal                            |
| `oscillating` sin valor   | vacío                                | «No»                                     |
| Sin soporte en la entidad | chip vacío                           | no se dibuja                             |
| `clean_area` (**nuevo**)  | solo dentro de la state card         | chip en la misma fila que la velocidad   |

### Fase 2 — Lista de partes nativas y comparación con el popup

`src/native-parts.ts`, sin DOM y con tests:

- `nativeParts(hass, entityId)` → estado, chips, miembros, historial, actividad.
- `missingParts(config, hass, target)` → lo que el popup no tiene (P3).
- `addParts(config, parts)` → cards nuevas por zona (P4, P5).
- Popups de muchas entidades: unión de los chips de las que coinciden, con `entity: this`.

### Fase 3 — Editor

| Situación                                    | Qué se ve                                                                 |
| -------------------------------------------- | ------------------------------------------------------------------------- |
| Popup vacío con entidad                      | Panel «Partir del more-info nativo», con la lista de lo que agrega        |
| Popup vacío sin entidad                      | El mismo panel, con un selector de entidad                                |
| Tiene partes nativas y faltan otras          | Línea «No están en este popup: Preset, Swing» · **Agregar** · **Ignorar** |
| Tiene un bloque `more_info` con chips dentro | Línea «es un solo bloque» · **Separar en partes**                         |
| Solo cards propias                           | Botón «Agregar controles nativos» junto a «Probar popup»                  |
| Editando la state card o la controls card    | La misma línea de lo que falta, para la entidad de esa card               |

La ayuda del campo **Control** explica qué trae «Automático» y qué trae «Contenido nativo».

### Fase 4 — Sugerencias

- **Selector de HA, «Por entidad»:** `getEntitySuggestion` en las tres cards. El popup sugerido viene completo y con `replace_more_info: true`, para que funcione apenas se agrega.
- **«Agregar card» del popup:** bloque «Sugeridas para <entidad>» arriba del selector, solo con lo que falta.
- **Al elegir nuestras cards en la lista general**, empiezan con la entidad del popup y no con una luz cualquiera.

### Fase 5 — Documentación y versión

`docs/catalog.mjs` (y los `.md` que genera), `editor.md`, `testing.md`, README, capturas, notas de versión. Versión **0.20.0**.

## 5. Verificación

**Automática:** `typecheck`, `lint`, tests y `build`. Tests nuevos para las reglas de cada dominio, el orden, los duplicados, la inserción y las sugerencias.

**Manual, en Home Assistant 2026.12.3.** Regla: no basta con que «se vea bien». Cada caso se mide contra el diálogo nativo de la misma entidad.

### 5.1 Comparación con el nativo

Para cada entidad se abre el diálogo nativo y después el popup creado con el botón, al mismo tamaño de ventana, y se compara:

1. **Lista de controles:** mismos, en el mismo orden, con la misma etiqueta, valor e ícono.
2. **Opciones** de cada chip: mismos valores, orden, texto e ícono.
3. **Posición y tamaño** de cada elemento respecto del diálogo. Tolerancia: 1 px. Toda diferencia mayor se corrige o se explica.
4. **Captura lado a lado**, mirada con ojo crítico: recortes, saltos, alineación, colores.

| Entidad                                       | Qué cubre                                      |
| --------------------------------------------- | ---------------------------------------------- |
| `climate.hvac`                                | humedad objetivo, swing horizontal, sin preset |
| `climate.ecobee`                              | rango de temperatura, preset                   |
| `climate.heatpump`                            | un solo chip                                   |
| `humidifier.hygrostat`, `.humidifier`         | con y sin modos                                |
| `water_heater.demo_water_heater`              | modo y ausente                                 |
| `fan.living_room_fan`, `.preset_only…`        | tres chips, sin velocidad                      |
| `light.bed_light`, `.ceiling_lights`          | con y sin efectos                              |
| Grupo de luces                                | miembros                                       |
| `vacuum.demo_vacuum_0…`, `_1…`                | velocidad y áreas en una fila; solo velocidad  |
| `cover`, `lock`, `siren`, `media_player`      | sin chips: que no sobre ni falte nada          |
| `script`, `automation`, `button`              | control distinto del automático                |
| `sensor`, `binary_sensor`, `number`, `select` | fila de estado, historial y actividad          |

### 5.2 Formatos

Escritorio y teléfono (375 × 812), tema claro y oscuro, español e inglés, derecha a izquierda (hebreo), `layout: zones` y `mode: bottom_sheet`.

### 5.3 Uso

- Cada chip cambia el valor en HA (leer el estado antes y después) y se ve reflejado.
- El cambio temperatura / humedad funciona y vuelve a temperatura al cambiar de entidad.
- Apagado, no disponible y entidad inexistente.

### 5.4 Editor

- Los seis casos de la fase 3, con el YAML guardado leído de vuelta.
- Agregar dos veces seguidas no duplica. Quitar un chip y volver a agregar lo pone en su lugar.
- Chip propio entre los nativos: conserva su posición.
- Deshacer deja el YAML exactamente como estaba.
- Ignorar: no vuelve a aparecer al reabrir el editor.
- Popup de muchas entidades: se guarda `entity: this`, nunca la entidad de ejemplo.
- Sugerencias en el selector de HA y en el del popup, con teclado y en teléfono.

### 5.5 Sin regresión

- Ejemplos de `docs/catalog.mjs`: se abren todos sin errores de consola.
- Un popup guardado con la 0.19.0 no cambia su YAML al abrir el editor.

## 6. Riesgos

| Riesgo                                                       | Mitigación                                                                                |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Cambia el aspecto de las state cards de clima que ya existen | Notas de versión, y `control: temperature` las deja como estaban                          |
| HA agrega o cambia un chip                                   | Las reglas están en una sola tabla; el bloque `more_info` siempre muestra lo último de HA |
| Una card de otra persona ya muestra esos controles           | Se detectan las de HA y la de WLED; el resto se corrige con Deshacer o borrando el chip   |

## 7. Fuera de alcance

- Copias que se actualicen solas cuando la entidad gana una función: se avisa, pero no se agregan.
- Que una luz WLED parta con los controles de WLED More-Info en vez de los de HA.
- Lo previsto en `PLAN-native-parity.md` (favoritos, enlaces directos, cámara). Ese plan reservaba la 0.20.0; pasa a la siguiente.

## 8. Resultado

Lo comprobado, con sus datos, está en [docs/testing.md](docs/testing.md#start-from-the-native-more-info).

**Se agregó durante la implementación**

- Los controles de persianas salían vacíos en Home Assistant 2026.12 (también en la 0.19.0): HA cambió esos elementos. Ahora se usa el control nuevo (`cover-control.ts`).
- La altura de línea de los tableros (1.4) descuadraba las cards respecto del diálogo nativo. Las dos cards usan ahora la del diálogo.
- El espacio bajo la última state card es el nativo.

**Diferencias que quedan con el nativo**

- El diálogo de las cámaras es más ancho en HA.
- En teléfono, los miembros de un grupo de luces sin chips quedan 16 px más arriba.

**Sin comprobar:** las apps de Home Assistant para iOS y Android.
