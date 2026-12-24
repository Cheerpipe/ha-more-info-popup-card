# Popups en todos los dashboards: biblioteca y alcance — Plan

> Estado: **implementado** (rama `feat/popup-library`, Home Assistant 2026.12 o posterior) · Origen: comentario de un usuario en la comunidad ("At the moment you have to copy the card to every view and dash in order to access it").
> APIs contrastadas con `home-assistant/frontend@20261125.7` y con Home Assistant 2026.12.3 en `dev/`.

---

## 1. Objetivo

Definir un popup **una vez** y que funcione donde corresponda, sin copiar la card. Hoy un popup solo existe mientras su card está en la vista abierta.

Hay dos preguntas independientes:

- **A qué entidades** aplica: `entity` o `match` (integración, dominio, patrón, lista, y ahora etiqueta, área y excepciones).
- **Dónde** aplica: la vista, el dashboard o todos los dashboards.

| Nivel                | Cómo se configura                                       | Estado |
| -------------------- | ------------------------------------------------------- | ------ |
| Esta vista           | La card en la vista                                     | Existe |
| Todo el dashboard    | La misma card con `scope: dashboard`                    | Nuevo  |
| Todos los dashboards | La card en el dashboard biblioteca (`more-info-popups`) | Nuevo  |

Gana lo más cercano: **vista → dashboard → biblioteca → nativo**. Dentro de un nivel gana el más específico, como hasta ahora.

## 2. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                    |
| --- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| L1  | **La biblioteca es un dashboard normal con URL fija `more-info-popups`.** Mismo editor, misma card, vale en YAML. El título es libre. Quien no lo crea no nota nada: cuesta una consulta que responde `config_not_found`.                                   |
| L2  | **`scope: view \| dashboard`** (por defecto `view`). El dashboard abierto se lee de la memoria de HA (`ha-panel-lovelace.lovelace.config`), sin descargas.                                                                                                  |
| L3  | **Los popups remotos son la misma card**, montada oculta bajo `home-assistant`. Se registran como cualquier otra, así que hash, `fire-dom-event` y `replace_more_info` funcionan igual.                                                                     |
| L4  | **La biblioteca solo actúa en dashboards** (incluidos Home, Luz, Clima, Seguridad y Energía). En Ajustes, Historial, etc. sigue el more-info nativo.                                                                                                        |
| L5  | **Primer toque en frío:** si la biblioteca aún no cargó y nada más cercano coincide, el evento espera (máx. 1,5 s) y después se abre el popup o el nativo.                                                                                                  |
| L6  | **Popups dentro de popups por defecto.** Una entidad abierta desde un popup usa su popup si lo tiene, con la flecha atrás. `nested_more_info: native` conserva el comportamiento anterior. Un popup nunca se abre dentro de sí mismo para la misma entidad. |
| L7  | **`visibility` decide si el popup aplica** en los niveles nuevos (dashboard y biblioteca). En `scope: view` no cambia nada: hoy un popup se abre aunque su visibilidad no se cumpla.                                                                        |
| L8  | **`match.label`, `match.area`** (uno o varios) y **`match.exclude`** (entidades o patrones). Cuentan también la etiqueta y el área del dispositivo. La etiqueta pesa más que el resto de filtros.                                                           |
| L9  | **"Editar popup" en ⋮** para administradores, también en popups sin entidad. No aparece en dashboards YAML ni con `show_header_actions: false`.                                                                                                             |
| L10 | **Editor con entidad de ejemplo.** Las tarjetas con `entity: this` se dibujan y se editan con una entidad real que coincide; al guardar vuelve a ser `this`. Nunca se elige como ejemplo una entidad que el popup ya nombra, para no confundirlas.          |
| L11 | **En la biblioteca las cards se ven siempre** (no solo al editar) y al tocarlas abren el popup. En las vistas, la card avisa si tapa a una de la biblioteca con el mismo ID.                                                                                |

Fuera de alcance: varias bibliotecas, listas de dashboards permitidos y buscar popups en todos los dashboards (obligaría a descargarlos en cada carga).

## 3. Configuración

```yaml
type: custom:more-info-popup-card
popup_id: luces
scope: dashboard # view (por defecto) | dashboard
replace_more_info: true
match:
  domain: light
  label: [popup] # uno o varios
  area: salon # uno o varios
  exclude: [light.pasillo, light.*_led]
nested_more_info: inline # inline | native | dialog
```

## 4. Fases

1. Editor: entidad de ejemplo para `this`.
2. `match`: etiqueta, área y `exclude`.
3. Niveles: `scope`, biblioteca, prioridad y primer toque.
4. Visibilidad en los niveles nuevos.
5. Popups dentro de popups.
6. "Editar popup".
7. UI: "Dónde funciona", "Añadir a la biblioteca", avisos y placeholders.
8. Tests, documentación y verificación en HA.

Todas hechas. Guía de uso: [docs/scopes.md](docs/scopes.md). Casos verificados: [docs/testing.md](docs/testing.md).

Cambios respecto a la idea inicial:

- **"Añadir a la biblioteca"** hace en un paso lo que iban a ser dos (crear el dashboard y mover la card): HA no ofrece "Mover a otra vista" en las vistas de secciones.
- **Un enlace con hash espera a la card de la vista** si la vista define ese ID y aún no está dibujada; si no, al recargar abría la copia de la biblioteca.
- **Los patrones de `exclude`** tienen su propio campo en el editor: el selector de entidades los mostraba como entidades desconocidas.
- **Requisito: Home Assistant 2026.12.** El código para 2026.10 y 2026.11 se conserva, pero ya no se prueba.

## 5. Riesgos

| Riesgo                                                     | Mitigación                                                                                              |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| HA cambia dónde guarda el dashboard abierto                | Acceso aislado en `src/ha/dashboards.ts`; si no lo encuentra, solo deja de funcionar `scope: dashboard` |
| Un popup inválido en la biblioteca                         | Se omite con un aviso en la consola; los demás siguen                                                   |
| Recargar directamente en Home: HA no carga recursos custom | Limitación de HA, documentada. Tras visitar un dashboard normal funciona                                |
| Cambio visible para quien ya tiene varios popups (L6)      | Destacado en las notas de versión y reversible con `nested_more_info: native`                           |
