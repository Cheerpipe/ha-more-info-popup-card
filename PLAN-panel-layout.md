# Una tarjeta que ocupa todo el popup — Plan

> Estado: **implementado** (sin publicar todavía) · Base: versión 0.20.0 y Home Assistant 2026.12
> Origen: [issue 6](https://github.com/Cheerpipe/ha-more-info-popup-card/issues/6)
> Contrastado con `home-assistant/frontend@20261125.7` y prototipado con CSS inyectado en Home Assistant 2026.12.3 (`dev/`).

---

## 1. El problema

Un popup con una sola card de lista (actividad, galería, mapa) la encierra en una caja. Medido en un teléfono de 390 × 844 con una card `logbook`:

|       | Hoy                                 | Disponible |
| ----- | ----------------------------------- | ---------- |
| Alto  | 376 px (sus 6 filas) y vacío debajo | 728 px     |
| Ancho | 342 px (24 px a cada lado)          | 390 px     |

Son dos causas distintas:

1. **El margen de 24 px** copia el del more-info, pensado para controles sin caja. Una card ya trae su propio margen interior y su borde, así que se suman.
2. **El alto fijo** viene de la rejilla de secciones, que da a cada card las filas que pide. En un dashboard tiene sentido; en un popup con una sola card, no.

`vertical_align` mueve la card, pero no la estira. `layout: zones` hace scroll en el centro, pero deja la card con su alto y sus márgenes. Hoy no hay forma de conseguirlo.

## 2. La solución: `layout: panel`

HA ya tiene este concepto en los dashboards: la vista **«Panel (single card)»**, una sola card, sin bordes ni márgenes, a todo el tamaño. Se añade como tercer valor de una opción que ya existe:

```yaml
type: custom:more-info-popup-card
popup_id: boiler_history
name: History
layout: panel # single | zones | panel
cards:
  - type: logbook
    target:
      entity_id: input_text.boiler_history
```

**Regla única:** la card va de borde a borde y mide, como mínimo, todo el alto del popup.

| `rows` de la card            | Qué pasa si el contenido no cabe         | Ejemplos                                 |
| ---------------------------- | ---------------------------------------- | ---------------------------------------- |
| Un número (por defecto o no) | Hace scroll **dentro** de la card        | `logbook`, `calendar`, `map`, `iframe`   |
| `auto`                       | La card crece y hace scroll **el popup** | `entities`, `markdown`, `vertical-stack` |

No hay que configurarlo: es el dato que cada card ya declara para las secciones.

## 3. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| L1  | **Un valor de `layout`, no un `fill: true`.** Las tres distribuciones se excluyen entre sí. Un booleano permitiría combinaciones sin sentido (`fill` con `zones`, con alineación…) que habría que explicar y validar.                                                                            |
| L2  | **Se llama `panel` y usa el texto de HA** (`ui.panel.lovelace.editor.edit_view.types.panel`), que HA ya traduce y que ya dice que es para una card.                                                                                                                                              |
| L3  | **Con más de una card, se comporta como `single`.** Sin error y sin ocultar ninguna. El YAML no se modifica: al volver a una card, el panel vuelve solo. HA muestra solo la primera card en este caso; aquí sería perder contenido sin aviso en el popup.                                        |
| L4  | **Cuentan las cards de la configuración**, también las ocultas por visibilidad. Así la distribución no cambia sola con un estado. Un `vertical-stack` cuenta como una, igual que en HA.                                                                                                          |
| L5  | **Se mantiene `hui-section`,** el elemento nativo que ya usa el popup, y se ajusta con CSS. No se usa el modo panel real de las cards (`card.layout = "panel"`): en él la card de mapa dibuja una lista encima y navega cambiando la URL de la página, lo que chocaría con los enlaces `#popup`. |
| L6  | **`panel` no decide el alto del popup; lo decide `height`.** En el teléfono llena la hoja completa. En el escritorio, el diálogo mide lo que pide la card, como el historial nativo; para uno más alto, `height: custom`.                                                                        |
| L7  | **Las cards sin caja propia conservan los 24 px:** state card, controls card y card WLED, salvo con `appearance: card`. Sin ese margen el texto tocaría el borde. Vale también si van dentro de un stack. `control: history` y `logbook` ya llegan a los bordes hoy.                             |
| L8  | **Sin `horizontal_padding` ni `vertical_padding`.** Con `panel` ya no hacen falta para el caso del issue, HA no tiene nada parecido, y un margen distinto de 24 px desalinea las cards con el título. Si aparece un caso real, se estudia aparte.                                                |

## 4. Editor

El campo **Distribución** ya existe, en Apariencia, con botones de opción. Solo gana una opción, sin campos nuevos.

| Situación                                | Opción Panel           | Texto de ayuda bajo Distribución                                 |
| ---------------------------------------- | ---------------------- | ---------------------------------------------------------------- |
| Cero o una card                          | Disponible             | El actual                                                        |
| Panel elegido, cero o una card           | Elegida                | «La tarjeta va de borde a borde y ocupa todo el alto del popup.» |
| Dos o más cards (en todas las zonas)     | **Deshabilitada**      | «Panel es para una sola tarjeta y este popup tiene 3.»           |
| Panel elegido y después una segunda card | Elegida, con **aviso** | Igual que la anterior                                            |

- **Aviso** (`ha-alert` nativo, sobre las tarjetas): «Panel es para una sola tarjeta y este popup tiene 2, así que se muestran como «Una zona». Deja una o elige otra distribución.»
- **Panel no se deshabilita si ya está elegido.** `ha-form` dibuja sin marcar una opción elegida y deshabilitada a la vez: parecería que no hay ninguna.
- **Se ocultan los campos sin efecto:** alineación vertical y horizontal, ancho de la rejilla y bordes. Sus valores siguen en el YAML y vuelven al cambiar de distribución. Si el panel no está activo por tener dos cards, se muestran.
- **El botón + desaparece con una card**, como en la vista Panel de HA, con una línea junto a «Tarjetas»: «Panel usa una sola tarjeta. Para añadir más, cambia la distribución.» Duplicar o pegar sigue siendo posible y lleva al aviso.
- **No se ofrecen controles nativos** con Panel elegido: agregarlos crea más cards.
- La vista previa del diálogo de edición usa el mismo código que el popup y muestra el panel tal cual.

## 5. Implementación

### Fase 1 — Popup

| Archivo               | Cambio                                                                                                                                                                                                                                                                                                      |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/config.ts`       | `"panel"` en `PopupLayout` y `LAYOUTS`. Nueva `activeLayout(config)`: devuelve `panel` solo con una card; si no, `single`. **Es el único lugar con esa regla.** `dialogWidth` ignora `column_span` en panel.                                                                                                |
| `src/zones.ts`        | `renderBody` añade la clase `panel`, y `inset` si alguna card no tiene caja propia (con `flattenCards`, que ya existe). `ZoneSections.update` avisa a la sección. Estilos de `.body.panel` en `zoneStyles`.                                                                                                 |
| `src/grid-align.ts`   | `setSectionAlign` recibe también si es panel y pone el atributo `popup-panel` en `hui-grid-section`; en panel no aplica `popup-align`. Reglas nuevas en la hoja de estilos que ya se inyecta ahí.                                                                                                           |
| `src/popup-dialog.ts` | `.content` como columna flexible en panel, sin espacio reservado para la barra de scroll. `_updateFill` devuelve 0, como con zonas: el CSS ya reparte el alto. Observar también la card, porque el cuerpo ya no cambia de tamaño cuando ella crece y el difuminado inferior no aparecería (**comprobado**). |

CSS probado en el prototipo:

```css
/* popup-dialog.ts */
.content:has(> .body.panel:not([hidden])) {
  display: flex;
  flex-direction: column;
  scrollbar-gutter: auto;
}

/* zones.ts */
.body.panel {
  flex: 1 1 auto;
  min-height: 0;
}
.body.panel:not(.inset) {
  padding: 0;
}
.body.panel > hui-section {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
}

/* grid-align.ts, dentro de hui-grid-section; nada de esto en .edit-mode */
:host([popup-panel]) {
  flex: 1 1 auto;
  min-height: 0; /* y --restore-card-*, como hui-panel-view */
}
:host([popup-panel]) ha-sortable {
  display: contents;
}
:host([popup-panel]) .container {
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  margin: 0;
}
:host([popup-panel]) .card {
  flex: 1 0 auto;
  --ha-card-border-radius: var(--ha-border-radius-square);
  --ha-card-border-width: 0;
  --ha-card-box-shadow: none;
}
/* rows: auto → la card se estira y puede crecer */
:host([popup-panel]) .card:not(.fit-rows, .hidden),
:host([popup-panel]) .card:not(.fit-rows) > hui-card:not([hidden]) {
  display: flex;
  flex-direction: column;
}
:host([popup-panel]) .card:not(.fit-rows) > hui-card,
:host([popup-panel]) .card:not(.fit-rows) > hui-card > * {
  flex: 1 0 auto;
}
/* rows: número → sus filas son el alto preferido; crece y encoge con el popup */
:host([popup-panel]) .card.fit-rows {
  flex: 1 1
    calc(
      var(--row-size, 1) * (var(--row-height) + var(--row-gap)) - var(--row-gap)
    );
  height: auto;
  min-height: 0;
}
/* Alto definido para el `height: 100%` de las cards, también en un diálogo de alto automático */
:host([popup-panel]) .card.fit-rows > hui-card {
  position: absolute;
  inset: 0;
}
```

Los stacks (`vertical-stack`, `horizontal-stack`, `grid`) recuperan el borde de sus cards con las mismas variables `--restore-card-*` de HA. `card_borders: false` sigue quitándolo.

### Fase 2 — Editor

| Archivo                           | Cambio                                                                                                                                                  |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/editor/schema.ts`            | Opción `panel` con `disabled`, ayuda según la situación (sección 4) y campos dependientes según `activeLayout`.                                         |
| `src/editor/popup-card-editor.ts` | Aviso, línea junto a «Tarjetas», sin ofertas de controles nativos. El + se oculta con el atributo `popup-panel`.                                        |
| `src/localize/languages/*.ts`     | Cuatro textos: ayuda, ayuda deshabilitada, aviso y línea de «Tarjetas». El nombre de la opción sale de HA, con «Panel (una sola tarjeta)» como reserva. |

### Fase 3 — Tests y documentación

- **Unitarios:** `activeLayout` con 0, 1 y 2 cards; `panel` válido en `validateConfig`; `column_span` ignorado; `inset` con state card directa, en un stack y con `appearance: card`; opción deshabilitada, y no deshabilitada si ya está elegida; campos ocultos.
- **Documentación:** `README.md`, ejemplo `panel` en `docs/catalog.mjs` (genera `popup-card.md`), `docs/editor.md`, `docs/testing.md` y capturas en teléfono y en el editor.
- **Versión:** la próxima menor. Es una opción nueva, sin cambios para los popups que existen.

## 6. Verificación

**Ya medido en el prototipo** (la card llena el espacio, sin doble scroll):

| Caso                                                                        | Resultado                                                   |
| --------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Teléfono, `logbook`                                                         | De 342 × 376 a 390 × 728 px                                 |
| `rows: 14` en teléfono (888 px pedidos, 728 libres)                         | Se ajusta a 728; hoy hace scroll el popup y también la card |
| `entities` con 30 filas y con 3                                             | Crece y hace scroll el popup; se estira a todo el alto      |
| Mapa, `iframe`, calendario, historial, imagen, stack, card de media columna | Todas a 390 × 728                                           |
| State card de una luz                                                       | Igual que hoy, control centrado, sin la medición por JS     |
| Card oculta por visibilidad                                                 | Sigue oculta                                                |
| Escritorio: alto automático, `min_height: 80vh` y `rows: 14`                | 376, 652 y 752 px, este último el máximo del diálogo        |
| Teléfono en horizontal                                                      | 274 px, con scroll solo dentro de la card                   |
| `mode`: `bottom_sheet`, `top_sheet` y `dialog`                              | Correcto en los tres                                        |
| Área segura inferior de 34 px                                               | La card termina encima                                      |

**Con el código:** los mismos casos, más `keep_alive`, un more-info abierto desde el panel y vuelta atrás, y elegir, duplicar y volver a «Una zona» en el editor. El detalle está en `docs/testing.md`.

**Sin regresión:** los 72 ejemplos de la documentación, con `single` y `zones`, miden lo mismo antes y después, en teléfono y en escritorio.

**Encontrado al probar:** la lista de actividad de HA (`lit-virtualizer`) se mide mientras el popup se abre. En un diálogo las filas quedaban solapadas y en una hoja no se dibujaba ninguna, hasta hacer scroll. Ya pasaba con `single`. Se arregla en `src/ha/lists.ts`, que la hace medir de nuevo al terminar la animación.

**Sin probar:** deslizar para cerrar con la lista desplazada (HA lo contempla en `isSwipeLocked`), la card WLED en vivo y temas con fondo de card distinto al del diálogo.

## 7. Riesgos

| Riesgo                                               | Mitigación                                                                                                                      |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| HA cambia las clases internas de `hui-grid-section`  | Ya se depende de `.container` y `.card` para la alineación; se añade `.fit-rows`. Si cambia, la card vuelve a su tamaño normal. |
| Una card de terceros no responde bien a un alto fijo | Es el mismo contrato que en las secciones. `rows: auto` en su pestaña Diseño la deja crecer.                                    |
| Alguien espera que el diálogo de escritorio crezca   | Se explica en la documentación, junto a `height: custom`.                                                                       |
