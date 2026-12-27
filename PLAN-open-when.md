# Abrir y cerrar el popup según condiciones — Plan

> Estado: **implementado en 0.25.0** · Ver [Resultado](#12-resultado) para lo que cambió al implementar · Base: versión 0.24.0 (`0fd40e4`) y Home Assistant 2026.12 · Sale completo en una sola versión, la 0.25.0
> Contrastado con `home-assistant/frontend@20261125.7` y `home-assistant/core@2026.12.3`, leyendo el código. Lo que falta medir en una instancia está en [Verificación](#9-verificación).

---

## 1. El problema

Hoy un popup solo se abre desde el navegador: un toque, un enlace o el more-info de una entidad. Un script o una automatización no pueden abrirlo, cerrarlo ni saber si alguien lo cerró.

El popup vive en el navegador y no hay un canal directo desde el servidor:

- **Un evento propio** solo lo pueden escuchar los administradores (`SUBSCRIBE_ALLOWLIST`). En una tablet con un usuario normal no funcionaría.
- **Una integración propia** obliga a mantener otro repositorio en Python y repite buena parte de `browser_mod`.

Los estados, en cambio, llegan a todos los navegadores y a todos los usuarios.

## 2. La solución: `open_when` y `on_close`

```yaml
type: custom:more-info-popup-card
popup_id: doorbell
scope: dashboard
open_when: # las condiciones de Visibilidad, con su mismo editor
  - condition: state
    entity: input_boolean.popup_doorbell
    state: "on"
on_close: # opcional: avisa al servidor de que se cerró
  action: perform-action
  perform_action: input_boolean.turn_off
  target:
    entity_id: input_boolean.popup_doorbell
auto_close: 30
cards: [...]
```

| Opción             | Por defecto | Qué hace                                                                                   |
| ------------------ | ----------- | ------------------------------------------------------------------------------------------ |
| `open_when`        | —           | Lista de condiciones. Se abre cuando pasan a cumplirse y se cierra cuando dejan de hacerlo |
| `close_when_unmet` | `true`      | `false`: las condiciones solo abren. Para señales cortas, como un timbre                   |
| `on_close`         | —           | Acción al cerrarse el popup, salvo si lo cerraron las condiciones                          |

**Regla única:** las condiciones abren y cierran; `on_close` cuenta todo lo demás. Con un `input_boolean`, un script abre, cierra y espera a que alguien cierre, sin código nuevo en el servidor.

Sirve cualquier entidad y cualquier lógica. El editor de Home Assistant 2026.12 ofrece estado, estado numérico, plantilla, hora, sol, zona, dispositivo, ubicación, usuario, pantalla y `and` / `or` / `not`.

## 3. Compatibilidad: requisito, no efecto secundario

| Garantía                                                 | Cómo se comprueba                                                                                                       |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Un popup sin `open_when` ni `on_close` se comporta igual | Los tests que ya existen, sin modificarlos                                                                              |
| No añade trabajo a quien no lo usa                       | Sin `open_when` no se crea ningún observador                                                                            |
| Abrir y cerrar el editor no cambia el YAML               | Test: entrada y salida idénticas, también con las opciones nuevas                                                       |
| Volver a una versión anterior no rompe nada              | Las claves desconocidas del primer nivel se ignoran: el popup se abre como siempre                                      |
| `visibility` no cambia de significado                    | Sigue decidiendo si un popup de dashboard o biblioteca aplica. En su propia vista el popup sigue abriéndose sin mirarla |

## 4. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                                                                                        |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| O1  | **Condiciones, no una entidad.** Una entidad es el caso más simple de una condición. Con `open_entity` además habría dos formas de hacer lo mismo.                                                                                                                                                                              |
| O2  | **Las evalúa Home Assistant**, con el `VisibilityWatcher` que ya usan las páginas y los controles: una `hui-card` oculta. HA manda al servidor las de estado, plantilla y similares (`subscribe_condition`, que no exige administrador) y resuelve en el navegador las de pantalla, usuario y hora. No se escribe un evaluador. |
| O3  | **`on_close` es explícito.** Con lógica libre no se puede deducir qué apagar: no hay forma de «apagar» un timbre o una franja horaria.                                                                                                                                                                                          |
| O4  | **`on_close` solo admite `perform-action`.** Navegar o abrir un more-info al cerrar pisaría lo que la persona acaba de hacer. Un script cubre todo lo demás.                                                                                                                                                                    |
| O5  | **Cada vez que se cumplen, el popup se muestra una vez.** Después no se reabre hasta que dejen de cumplirse. Así, cerrarlo a mano, navegar desde él o cambiar de vista no lo hacen volver, y no hay que guardar por qué se cerró.                                                                                               |
| O6  | **Las condiciones solo cierran lo que abrieron.** Si lo abrió la persona con un toque, se queda.                                                                                                                                                                                                                                |
| O7  | **Atrás y navegar cuentan como cerrar a mano**, así que ejecutan `on_close`. HA llama a `closeDialog()` sin argumentos en los dos casos y no se distinguen. Recargar o cerrar la pestaña no lo ejecuta.                                                                                                                         |
| O8  | **El último evento gana.** Si se cumplen las condiciones de otro popup, reemplaza al que está abierto, como hoy un enlace. El reemplazado cuenta como cerrado y ejecuta su `on_close`.                                                                                                                                          |
| O9  | **Nunca se pierde lo que alguien está escribiendo.** Con cambios sin guardar en Ajustes, las condiciones ni lo cierran ni lo reemplazan. Al guardarlos o deshacerlos se aplica lo que quedó pendiente, como en las páginas con condiciones.                                                                                     |
| O10 | **En modo edición no se abre nada solo.** Tampoco en la vista previa. Al salir, se abre si aún corresponde.                                                                                                                                                                                                                     |
| O11 | **Si no hay respuesta, no se abre.** `VisibilityWatcher` dice «no se cumple» hasta que HA contesta, y eso ya sirve. Pero si `hui-card` no carga, se rinde y dice «se cumple», para no ocultar contenido. Aquí ese caso no cuenta.                                                                                               |
| O12 | **«Probar popup» no ejecuta `on_close`.** Probar desde el editor no debe cambiar nada en la casa.                                                                                                                                                                                                                               |

## 5. Comportamiento

| Situación                                                                                                        | Qué pasa                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Se carga o recarga la página con las condiciones cumplidas                                                       | Se abre                                                                                                                                        |
| Varios popups las cumplen al cargar                                                                              | Se ve el último en responder; al cerrarlo se abre el siguiente que aún no se mostró                                                            |
| Dejan de cumplirse mientras el popup aún está cargando, o esperando las condiciones de sus páginas (hasta 0,5 s) | No llega a abrirse, o se cierra al mostrarse. Con `close_when_unmet: false`, se queda                                                          |
| Vuelven a cumplirse durante la animación de cierre                                                               | Se abre al terminar (`_next` ya lo resuelve)                                                                                                   |
| La persona abre otro popup mientras este carga                                                                   | Gana la persona; este queda pendiente                                                                                                          |
| Ya estaba abierto por un toque cuando se cumplen                                                                 | No cambia nada: sigue siendo de la persona (O6)                                                                                                |
| Se pide otra vez el popup que ya está abierto, con la misma entidad                                              | No cuenta como cerrado: no ejecuta `on_close`                                                                                                  |
| Se cancela antes de llegar a verse                                                                               | No cuenta como mostrado ni como cerrado: no ejecuta `on_close`                                                                                 |
| Popup de vista: la señal se apaga mientras se mira otra vista                                                    | Al volver se sabe que ya no se cumple y queda listo para la siguiente. Es lo normal al navegar desde el popup con `on_close`                   |
| Popup de vista: se apaga y se vuelve a encender mientras se mira otra vista                                      | No se distingue de la misma señal: al volver no se reabre. Con `scope: dashboard` sí se abre, porque se vigila desde todas las vistas          |
| Fuera de los dashboards (Configuración, Historial…)                                                              | Los de biblioteca no aplican, como hoy. Al volver a un dashboard se abren si aún corresponde                                                   |
| El mismo `popup_id` en la vista y en la biblioteca, o la card y su copia                                         | Decide y abre solo el más cercano, con la misma prioridad que ya usa el registro                                                               |
| Entidad `unavailable` o inexistente                                                                              | La condición no se cumple: se cierra                                                                                                           |
| Reinicio de Home Assistant                                                                                       | Al no estar aún las entidades, puede cerrarse y volver a abrirse. `on_close` no se ejecuta                                                     |
| Se pierde la conexión un momento                                                                                 | No cambia: HA conserva el último resultado y se vuelve a suscribir                                                                             |
| `open_when: []`, o con todas desactivadas (`enabled: false`)                                                     | Como si no estuviera. Una lista vacía «se cumple» siempre y lo abriría en cada carga                                                           |
| Condición a medio escribir o no válida                                                                           | No se abre (O11)                                                                                                                               |
| «Entidad actual» o `entity: this`                                                                                | En `open_when`, la `entity` del popup; si no tiene, la condición no se cumple, como en una card. En `on_close`, la entidad con la que se abrió |
| Popup abierto dentro de otro                                                                                     | Solo cuenta el que define el diálogo: el interior no ejecuta su `on_close`                                                                     |
| Falla la acción de `on_close`                                                                                    | HA muestra su aviso de error, como con cualquier control                                                                                       |

**Varias pantallas.** El estado es de la casa, no del navegador: se abre en todas las pantallas donde aplica. Si `on_close` apaga la entidad, al cerrarlo en una se cierra en todas, también si fue por el `auto_close` de una pantalla que nadie mira. Para elegir la pantalla se añade una condición de usuario o de tamaño a `open_when`. Dos tablets con el mismo usuario y tamaño no se distinguen.

## 6. Código

**Pieza nueva, `open-when.ts`:** sin DOM y con tests, como `pages.ts`. Guarda por popup (`popup_id` y sus condiciones) dos datos: si se cumplen y si ya se mostró. Van por popup y no por card, porque al cambiar de vista la card y su observador desaparecen y se crean de nuevo. El registro crea una sola instancia.

| Momento                          | Qué hace                                                                                                                                               |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Pasan a cumplirse                | Abre ya, reemplazando al que haya (O8), salvo O9 y O10                                                                                                 |
| Se muestra                       | Lo marca como mostrado. Si entretanto dejaron de cumplirse, lo cierra                                                                                  |
| Llega un `hass` o se cierra otro | Aplica lo pendiente. Si se cumplen, no se ha mostrado y no hay ningún popup abierto, lo abre. Si ya no se cumplen y sigue abierto por ellas, lo cierra |
| Dejan de cumplirse               | Borra la marca y lo cierra si lo abrieron las condiciones y `close_when_unmet` no es `false`                                                           |

La tercera fila evita escuchar aparte la navegación, el fin de la edición, el guardado de Ajustes o los cambios de `visibility`: todos traen un `hass` nuevo o llegan con el siguiente. Si no hay nada pendiente, sale en la primera comprobación.

**Cambios en lo que ya existe**

- `VisibilityWatcher`: un `met` que solo es `true` si lo dijo HA, no si el observador se rindió. Hay dos casos en los que no avisa, y `open-when.ts` no puede depender solo de `onChange`:
  - **La primera respuesta es «no».** Es lo que ya suponía. Hay que leerla con `ready`; si no, un popup de vista que se apagó desde otra vista seguiría constando como «se cumple» y la siguiente señal no lo abriría.
  - **Se rindió y `hui-card` llegó después** (8 s en Configuración antes de abrir un dashboard). Por eso con cada `hass` se lee `met`.
- `more-info-popup-card.ts`: el observador, con el mismo ciclo de vida que el de `_syncVisibility` y el mismo código para los dos. Recibe la `entity` del popup, para «Entidad actual». Cada cambio se comunica en el momento, sin agrupar: agrupando se perdería un pulso `on` → `off` que llega en un solo mensaje.
- `openPopup`: si lo piden las condiciones, justo antes de `show-dialog` comprueba que siga haciendo falta y que nadie haya abierto otro después.
- `ActivePopup` (`state.ts`): si lo abrieron las condiciones, si está abierto o cerrándose y si tiene cambios sin guardar. Hoy sigue «activo» durante la animación de cierre, y todavía no lo está mientras espera las condiciones de sus páginas (`_opening`).
- `popup-dialog.ts`: `on_close` se ejecuta en `_dialogClosed`, por donde pasan todos los cierres (✕, Esc, gesto, `auto_close`, Atrás, `fire-dom-event`), y en `_show` al reemplazar un popup por otro. No en `showDialog`, que desde la 0.24.0 puede esperar o quedar sin efecto. Se llama con `hass.callService`.
- `bindEntity`: también enlaza `this` en `on_close`.
- `template-sample.ts`: `on_close` cuenta entre lo que nombra entidades. Si no, el editor podría elegir como ejemplo una entidad escrita ahí y guardarla como `this`.
- `ha/dashboards.ts`: si el dashboard en pantalla está en edición (`lovelace.editMode`), para los popups montados desde otra vista.

**Validación:** `open_when` es una lista; `close_when_unmet`, verdadero o falso; `on_close`, un objeto con `action: perform-action` y `perform_action` con la forma `dominio.acción`. `validateStructure` solo mira los tipos, para que el editor visual no se cierre a medio escribir. El resto va en `validateConfig`.

## 7. Editor

**Sección «Abrir y cerrar automáticamente»**, después de Comportamiento, plegada si no se usa:

1. Una frase que dice qué hace y que, sin condiciones, el popup solo se abre a mano.
2. `hui-card-visibility-editor`: la pestaña Visibilidad completa, la misma que ya usan las páginas y los controles. Es quien da «Entidad actual» al editor de condiciones; usando solo el interior se perdería. Muestra además si se cumplen ahora. Sin condiciones dice «Visible», y por eso la frase del punto 1 aclara que entonces no se abre solo.
3. **Cerrar cuando dejen de cumplirse**, solo si hay condiciones.
4. **Al cerrarse**: el selector nativo `ui_action`, limitado a `perform-action`. Siempre visible: también sirve sin condiciones.

Se reutiliza `reuseEqualConditions`, para que las condiciones no se plieguen al escribir. `_bind` / `_unbind` solo en `on_close`. **En `open_when` no:** en un popup con `match` guardarían como `this` la entidad de ejemplo, y como ahí no hay entidad, no se cumpliría nunca. Por lo mismo, `entityId` es la `entity` del popup y no la de ejemplo. Sin CSS nuevo: la clase y la estructura de los paneles que ya hay.

Si Home Assistant retira el editor, la sección muestra un aviso para editarlo en YAML, igual que la lista de páginas. No se borra nada.

## 8. Fases

| Fase                      | Archivos                                                                                    | Contenido                                                                      |
| ------------------------- | ------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| 1. Configuración y lógica | `config.ts`, `match.ts`, `template-sample.ts`, **`open-when.ts`**, `ha/visibility.ts`       | Tipos, validación, `this`, las reglas de la sección 6 y sus tests              |
| 2. Popup                  | `state.ts`, `popup-dialog.ts`, `more-info-popup-card.ts`, `registry.ts`, `ha/dashboards.ts` | Abrir, cerrar, `on_close`, modo edición                                        |
| 3. Editor                 | `popup-card-editor.ts`, `schema.ts`, `localize/languages/`                                  | La sección nueva, en inglés y español                                          |
| 4. Documentación          | `docs/`, README, `dev/config/configuration.yaml`                                            | Ejemplos, opciones, plan de pruebas y un `input_boolean` en la instancia `dev` |

`docs/popup-card.md` se genera desde `docs/catalog.mjs`: se cambia el catálogo, no el archivo.

**Ejemplos que se documentan**

- Un script que abre el popup, espera a que se cierre con `wait_for_trigger` y un `timeout`, y al final apaga la entidad. El `turn_off` final hace falta: si no había ninguna pantalla abierta, nadie ejecuta `on_close`.
- Un `binary_sensor` corto, con `close_when_unmet: false` y `auto_close`.
- Un timbre que es una entidad `event`. Su estado es una fecha, así que se compara con una plantilla:
  `{{ has_value('event.doorbell') and now() - states('event.doorbell') | as_datetime < timedelta(seconds=30) }}`
- Solo en una pantalla, con una condición de usuario.

## 9. Verificación

**Automática:** `typecheck`, `lint`, tests y `build`. Los tests que ya existen no se modifican. Cada fila de la sección 5 que no dependa de Home Assistant tiene su test. Las condiciones se prueban con `test/fake-hui-card.ts`, que ya existe.

**En Home Assistant 2026.12 (`dev/`):**

1. **Script completo:** abre, se cierra a mano, el script continúa. También cerrando desde el script, y con `timeout` sin nadie mirando.
2. **Usuario que no es administrador:** abre, cierra y ejecuta `on_close`. Es la razón de no usar eventos.
3. **Dos navegadores a la vez:** se cierra en uno y se cierra en el otro. Con condición de usuario, solo se abre en el suyo.
4. **Todos los cierres:** ✕, Esc, clic fuera, gesto, Atrás, navegar, `auto_close`, `fire-dom-event` y reemplazo. `on_close` se ejecuta una vez en cada uno, y ninguna si cierran las condiciones.
5. **Historial del navegador:** limpio tras cada apertura y cierre automáticos, y al recargar con el popup abierto.
6. **Niveles:** vista, dashboard y biblioteca. Cambio de vista, de dashboard, ida y vuelta a Configuración. Un popup de vista con `on_close` del que se sale navegando: al volver, la siguiente señal lo abre. Cargar en Configuración, esperar más de 8 s y entrar a un dashboard.
7. **Modo edición:** nada se abre solo. Al salir, sí.
8. **Señales cortas:** `on` → `off` seguidos, con `close_when_unmet` en los dos valores.
9. **Plantilla, `for` y hora:** las dos primeras las revisa el servidor cada segundo; la hora puede tardar hasta un minuto. La plantilla del timbre, con una entidad `event` real de `demo`.
10. **Reinicio de Home Assistant y corte de red** con el popup abierto y con el popup cerrado a mano.
11. **Editor:** agregar, ordenar, borrar y copiar condiciones, leyendo el YAML resultante. Teléfono y escritorio, claro y oscuro, español e inglés.
12. **Sin regresión:** los ejemplos de la documentación se abren igual que antes.

## 10. Riesgos

| Riesgo                                                                | Mitigación                                                                                     |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Un popup que se abre solo y no deja usar el dashboard                 | O5: una vez por señal. Se prueba navegando desde el propio popup                               |
| Dos popups que se reemplazan sin fin                                  | Solo un cambio de las condiciones reemplaza; lo pendiente espera a que no haya nada abierto    |
| Un `on_close` que vuelve a cumplir las condiciones de su propio popup | Es una configuración circular del usuario. Se documenta que `on_close` debe apagar lo que abre |
| La entidad queda en `on` porque nadie tenía el dashboard abierto      | El ejemplo del script termina con `turn_off`. Sin él, el siguiente `turn_on` no cambiaría nada |
| HA cambia `hui-card` o el editor de condiciones                       | Los dos ya son dependencias de la card. Si fallan: no se abre solo, y un aviso en el editor    |

## 11. Fuera de alcance

- **Distinguir dos navegadores iguales.** Necesita un identificador por navegador: es lo que hace `browser_mod`.
- **Elegir la página o la entidad desde el servidor.** Cuando haga falta: `navigate` a `#popup/pagina` con `browser_mod`, o una opción nueva.
- **`open_when` por cada entidad de un popup con `match`.** Se abriría uno por entidad y habría que decidir cuál.
- **`open_when` en una página.** Una página no se abre sola: se abre su popup.
- **Reiniciar `auto_close` si la señal se repite** con el popup abierto.

## 12. Resultado

Implementado completo en la 0.25.0. Lo que cambió respecto a las secciones anteriores:

| Tema                                         | Decía el plan                             | Quedó                                                                                        | Por qué                                                                                                                                                       |
| -------------------------------------------- | ----------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cuándo se ejecuta `on_close`                 | Al terminar de cerrarse (`_dialogClosed`) | Al empezar a cerrarse (`wa-hide`)                                                            | Con la pestaña en segundo plano la animación no termina hasta que alguien la mira. Entonces apagaba una señal nueva y cerraba el popup en todas las pantallas |
| Cuándo cuenta como visto                     | Al mostrarse                              | Cuando termina de abrirse (`after-show`)                                                     | Uno que estuvo milisegundos en pantalla antes de ser reemplazado apagaba su señal                                                                             |
| Después de cerrarse otro                     | Se abre enseguida                         | Espera 500 ms                                                                                | `navigate()` de HA cierra también lo que se abra en ese tiempo                                                                                                |
| Mismo `popup_id` en la vista y la biblioteca | Decide el más cercano                     | Además, la biblioteca espera a que la vista se dibuje, hasta 5 s                             | Al cargar la página se abrían los dos                                                                                                                         |
| Popup que pide una persona y tarda en cargar | Gana el último evento                     | Igual, pero si entretanto se abrió otro por sus condiciones, no lo reemplaza                 | Lo pedido antes no debe quitar lo que llegó después                                                                                                           |
| Hoja con el volumen en movimiento            | No previsto                               | Se cierra al soltarlo                                                                        | HA se niega a cerrarla en ese momento y el popup quedaba atascado                                                                                             |
| Lectura de las condiciones                   | `met`, `ready` y cada `hass`              | Un aviso inmediato de cada respuesta (`onAnswer`)                                            | Cubre también el primer «no» con menos código                                                                                                                 |
| Editor de condiciones                        | `hui-card-visibility-editor`              | `ha-card-conditions-editor`, con la «Entidad actual» por el contexto de HA                   | El primero dice «Visibilidad actual: Visible» en un popup que no se abre solo                                                                                 |
| `auto_close` en el editor                    | En Comportamiento                         | En la sección nueva                                                                          | Todo lo que abre y cierra solo, junto                                                                                                                         |
| Apagar la entidad al cerrarse                | Un consejo en la ayuda                    | Un aviso con un botón que escribe la acción, si la condición es un `input_boolean` encendido | Es el caso más común y el error más fácil                                                                                                                     |
| `on_close` sin acción elegida                | Error de configuración                    | No hace nada, como en HA                                                                     | La vista previa daba error a medio rellenar y se podía guardar una card rota                                                                                  |

**Sin comprobar:** las apps de iPhone y Android, dos dispositivos físicos distintos, y UIX en un popup que se abre solo.
