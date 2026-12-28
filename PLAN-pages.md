# Páginas propias en el popup — Plan

> Estado: **implementado en 0.22.0**; las condiciones de las páginas, en 0.24.0 · Base: versión 0.21.4 y Home Assistant 2026.12
> Contrastado con `home-assistant/frontend@20261125.7` y medido en Home Assistant 2026.12.3 (`dev/`).

---

## 1. El problema

La card asume dos cosas:

- El popup tiene **un solo contenido** que se puede personalizar.
- Los iconos del header (historial, ajustes, ⋮) **salen de la entidad**, y solo se pueden mostrar u ocultar todos juntos.

Por eso hoy no se puede:

1. Agregar otro panel, accesible con un icono igual que el historial o los ajustes.
2. Cambiar el historial de la entidad por uno propio.

## 2. La solución: `pages`

Historial y Ajustes ya son páginas: un icono abre otra vista, con ← para volver. Se agrega una lista donde las páginas propias y las nativas conviven:

```yaml
type: custom:more-info-popup-card
popup_id: boiler
entity: climate.boiler
cards: [...] # la página principal, como siempre
pages:
  - name: Consumo
    icon: mdi:chart-line
    cards: [...]
  - settings # nativa; "history" no está, así que no se muestra
```

**Regla única:** lo que está en la lista se muestra, en ese orden. Ocultar, ordenar y reemplazar son la misma operación.

## 3. Compatibilidad: requisito, no efecto secundario

**Un popup que ya existe equivale a un popup que solo tiene la página principal.** Sin `pages`, la lista es `[history, settings]`: lo mismo que se ve hoy.

| Garantía                                                             | Cómo se comprueba                                                                                   |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| Se ve igual: mismos iconos, orden, tamaños y contenido               | Todos los ejemplos de `docs/catalog.mjs` medidos antes y después, en teléfono y escritorio          |
| No hay que tocar el YAML                                             | `cards`, `layout`, `header`, `footer`, etc. siguen en el primer nivel; no se mueven a `pages[0]`    |
| Abrir y cerrar el editor no cambia el YAML                           | Test: la configuración de entrada y la de salida son idénticas                                      |
| `show_header_actions: false` sigue ocultando historial, ajustes y ⋮  | Test. El editor la cambia por las opciones nuevas solo si el usuario toca la lista o el interruptor |
| `#popup`, `fire-dom-event`, `replace_more_info` y `match` no cambian | Los tests que ya existen, sin modificarlos                                                          |
| Volver a una versión anterior no rompe nada                          | Las versiones anteriores ignoran las claves que no conocen: se ve la página principal               |

## 4. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                                                                         |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1  | **Páginas con ←, no pestañas.** Es como HA abre Historial y Ajustes. Título: el nombre de la página; arriba, el del popup.                                                                                                                                                                                       |
| G2  | **Una sola lista.** Con `pages` por un lado y `hide_history` / `order` por otro, habría que explicar cómo se combinan.                                                                                                                                                                                           |
| G3  | **La principal no está en la lista.** No tiene icono ni se puede mover u ocultar. Además, es lo que permite no tocar los popups actuales.                                                                                                                                                                        |
| G4  | **⋮ va siempre al final, como en HA.** Se puede ocultar con `show_menu: false`, pero no mover.                                                                                                                                                                                                                   |
| G5  | **Cada página configura su contenido; el diálogo es del popup.** Con un ancho o un modo por página, el diálogo saltaría al navegar. Ver la tabla de abajo.                                                                                                                                                       |
| G6  | **Las páginas usan la entidad del popup**, también con `match`: `entity: this` funciona dentro de ellas.                                                                                                                                                                                                         |
| G7  | **Lo que no cabe pasa a ⋮.** Medido en 390 px, el título tiene 182 px con los tres iconos nativos, 134 con uno más, 86 con dos y 38 con tres. Se reservan 104 px para el título: caben cuatro iconos en un teléfono. Pasan a ⋮ los últimos de la lista. **Un popup sin páginas propias nunca mueve sus iconos.** |
| G8  | **La lista usa `ha-items-display-editor`,** el componente de «Editar barra lateral»: arrastrar, ojo para ocultar y orden con el teclado. HA lo carga bajo demanda; se pide a través de su selector `areas_display` (**comprobado**).                                                                             |
| G9  | **Las nativas se ocultan con el ojo; las propias se editan y se borran.** Borrar tiene Deshacer.                                                                                                                                                                                                                 |
| G10 | **Reemplazar el historial es ocultarlo y agregar una página.** En una página vacía el editor ofrece «Partir del historial de la entidad»: pone copias editables, igual que con los controles nativos, y oculta el original. Sin una clave `replaces`.                                                            |
| G11 | **Un control nativo que está en una página no falta.** El aviso de «no están en este popup» revisa todas las páginas.                                                                                                                                                                                            |
| G12 | **`id` es opcional y solo sirve para enlazar.** `history` y `settings` están reservados.                                                                                                                                                                                                                         |
| G13 | **`visibility` decide si la página existe,** el icono y la página, con las mismas condiciones que las cards. También en `history` y `settings`, como `page: history`. Si no se cumplen, se abre la principal. No es una medida de seguridad.                                                                     |
| G14 | **`show_button: false` quita solo el botón,** como `visible: false` y `subview` en las vistas de HA: el enlace sigue abriendo la página. Solo en las propias; las nativas ya se comportan así fuera de la lista. Pedido en el issue 10.                                                                          |

| De cada página                                    | Solo del popup                                   |
| ------------------------------------------------- | ------------------------------------------------ |
| `name`, `icon`, `id`, `show_button`, `visibility` | `popup_id`, `entity`, `match`, `scope`           |
| `cards`, `layout`, `header`, `footer`             | `mode`, `width`, `height` y sus medidas          |
| `vertical_align`, `horizontal_align`              | `dismissable`, `auto_close`, `keep_alive`        |
| `column_span`, `card_borders`                     | `nested_more_info`, `replace_more_info`, estilos |

Una página que no define una opción usa el valor por defecto, no el de la principal.

## 5. Popup

| Situación                                                | Qué pasa                                                                               |
| -------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| Popup sin entidad                                        | Se ven sus páginas propias. `history` y `settings` se ignoran                          |
| Usuario sin permisos de administrador                    | Ve las páginas propias y el historial; Ajustes sigue siendo solo para administradores  |
| Entidad abierta desde una página                         | Se abre dentro del popup, y ← vuelve a la página                                       |
| Popup abierto dentro de otro                             | Cada uno muestra sus propias páginas                                                   |
| Página sin `icon` o sin `name`                           | Icono genérico y «Página 2»: nunca un botón vacío                                      |
| Piden el historial desde fuera y está oculto             | Se abre el nativo: ocultar quita el icono, no la vista                                 |
| Piden una página cuyas condiciones no se cumplen         | Se abre la principal, también si es el historial o los ajustes de la entidad del popup |
| Las condiciones dejan de cumplirse con la página abierta | Se vuelve a la anterior al instante. Lo que esté abierto encima se queda, y ← la salta |
| Volver a abrir una página en el mismo popup              | Conserva su estado; con `keep_alive`, también después de cerrarlo                      |

**Enlaces**

- `#boiler/consumo` abre el popup en esa página; ← lleva a la principal. También `#boiler/history`.
- `fire-dom-event` acepta `page`: `more_info_popup: { open: boiler, page: consumo }`. Desde el mismo popup cambia de página sin cerrarlo.
- Si la página no existe, se abre la principal.

## 6. Editor

**Sección «Páginas»**, después de Comportamiento:

- La lista, con un icono, el nombre y el número de tarjetas. Las propias tienen lápiz y papelera; las nativas, el lápiz (solo su visibilidad) y el ojo.
- **Agregar página** la crea antes de las nativas y la abre.
- **Mostrar menú ⋮**, que solo aparece si el popup tiene entidad, como hoy.
- Reemplaza a «Mostrar historial, ajustes y menú» en Apariencia.

**Editar una página** ocurre en el mismo sitio, con ←, igual que editar una tarjeta:

- Nombre e icono.
- Apariencia: distribución, alineación, ancho de la rejilla y bordes. Los mismos campos que el popup.
- Visibilidad: una pestaña, como en las cards, con el editor nativo de condiciones.
- Avanzado: el `id` para enlaces.
- Tarjetas: la misma rejilla. Copiar y pegar funciona entre páginas.
- **Probar popup** abre el popup en esa página.

**Vista previa:** muestra la página que se está editando. El header muestra también los iconos, para ver el orden sin abrir el popup.

## 7. Fases

| Fase                      | Archivos                                                                                       | Contenido                                                                                                                |
| ------------------------- | ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 1. Configuración y lógica | `config.ts`, **`pages.ts`**, `match.ts`, `template-sample.ts`, `preload.ts`, `native-parts.ts` | Tipos y validación. Lista efectiva, qué iconos caben, buscar una página. `this` en las páginas. Todo sin DOM y con tests |
| 2. Popup                  | `popup-dialog.ts`, `popup-header.ts`                                                           | Vista `page` en la pila de navegación, iconos y ⋮                                                                        |
| 3. Editor                 | `popup-card-editor.ts`, `schema.ts`, `internals.ts`, `more-info-popup-card.ts`                 | El editor pasa a trabajar sobre «el contenido que se está editando». Lista, edición de una página y vista previa         |
| 4. Enlaces y visibilidad  | `registry.ts`, `state.ts`, `popup-dialog.ts`                                                   | `#popup/pagina`, `page` en `fire-dom-event`, `visibility`                                                                |
| 5. Documentación          | `docs/`, README                                                                                | Ejemplos, opciones y plan de pruebas                                                                                     |

## 8. Verificación

**Automática:** `typecheck`, `lint`, tests y `build`. Los tests que ya existen no se modifican.

**En Home Assistant 2026.12.3:**

1. **Sin regresión:** los ejemplos de la documentación, medidos con la versión anterior y con la nueva, en teléfono y escritorio. Tolerancia: 0 px.
2. **Navegación:** principal → página → entidad → ← → ←, con el historial del navegador limpio al cerrar.
3. **Formatos:** teléfono, escritorio, `bottom_sheet`, `top_sheet`, y las tres distribuciones dentro de una página.
4. **Iconos:** sin entidad, con entidad, y con más páginas de las que caben.
5. **Editor:** agregar, ordenar, ocultar, borrar y deshacer, leyendo el YAML resultante. Copiar de una página y pegar en otra.
6. **Popup de muchas entidades:** se guarda `entity: this`, nunca la entidad de ejemplo.

## 9. Riesgos

| Riesgo                                                             | Mitigación                                                                                                      |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| El editor da por hecho un solo contenido (cards, deshacer, pegar…) | Un único punto que dice qué contenido se edita; el resto del editor lo usa sin saber si es una página           |
| HA cambia o retira `ha-items-display-editor`                       | Se carga desde `internals.ts`, como los demás elementos internos. Si falta, un aviso dice que se editen en YAML |
| Una página escrita a mano incluye opciones del popup (`width`…)    | Error que dice qué opción sobra, igual que hoy con `header` y `footer`                                          |

## 10. Fuera de alcance

- Páginas dentro de páginas.
- Una entidad distinta por página. Una card de la página puede usar cualquiera.
- Cambiar el icono o el nombre de Historial y Ajustes.
- Arrastrar tarjetas de una página a otra: se usa Cortar y Pegar.

## 11. Resultado

- **Sin regresión:** 73 ejemplos medidos con la versión 0.21.4 y con esta, a 390 × 844 y 1280 × 900. Unos 9.300 elementos por tamaño, 0 diferencias. Los tests anteriores pasan sin cambios.
- **Una diferencia a propósito**, de una corrección posterior: en teléfono, Configuración muestra el asa de la hoja, como en el diálogo nativo.
- **Editor:** los mismos pasos en las dos versiones (controles nativos, borrar, deshacer, duplicar, distribuciones) dan el mismo YAML. Abrir un popup antiguo no lo modifica.
- El detalle de cada caso está en [docs/testing.md](docs/testing.md#pages).

**Cambios respecto al plan:**

- El enlace de una página es una sección propia, después de Apariencia.
- `vitest.config.ts` compila los componentes con esbuild, para poder probar el editor. Antes ningún test podía importarlos.

**Sin comprobar:** arrastrar la lista de páginas con el dedo. Es la lista nativa de Home Assistant.

**Páginas condicionales (después de la 0.23.0):**

- Antes `visibility` solo quitaba el icono, y un enlace abría la página igual. Ahora la página no existe mientras no se cumple.
- Las condiciones las evalúa `hui-card`, el elemento que dibuja cada card. Así valen lo mismo que en una card, también «Entidad actual», que en la 0.23.0 nunca se cumplía. Las de los controles y las de los popups de otras vistas usan lo mismo.
- Las que evalúa el servidor (plantilla, sol) tardan. El popup espera su respuesta antes de abrir, como máximo 500 ms, para que nada aparezca después. Sin condiciones no espera nada.
- Los ajustes con cambios sin guardar no se cierran solos.
- Los controles propios de HA (`info`), abiertos dentro del popup, conservan sus botones: no son páginas del popup.
