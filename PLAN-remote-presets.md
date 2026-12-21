# Remote: presets por integración y teclas personalizables — Plan

> Estado: **implementado** (fases 1 y 2; la 3 queda pendiente según P8). Ver §10 para lo que cambió al implementar · Origen: issue [Cheerpipe/ha-more-info-popup-card#4](https://github.com/Cheerpipe/ha-more-info-popup-card/issues/4)
> Revisado por un agente contraparte; los comandos de cada integración se contrastaron con `home-assistant/core@dev` y las librerías upstream (2026-12-21). Lo no confirmado va marcado **SIN VERIFICAR**.

---

## 1. Objetivo

Que **cualquier usuario pueda usar cualquier remote** con la menor complejidad posible:

| Usuario                                                                                                     | Qué escribe                                                                                    |
| ----------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Tiene un dispositivo de una integración soportada (Apple TV, Samsung, Shield, Google TV, Fire TV, Roku, LG) | **Nada.** `remote: auto` detecta la integración y usa su preset.                               |
| La detección no alcanza (media player `universal`, Chromecast vía `cast`, clon en una integración custom)   | Elige el remote o el preset en el **editor visual**.                                           |
| Quiere cambiar una o dos teclas                                                                             | Una línea por tecla en `remote_keys` (YAML).                                                   |
| Tiene un dispositivo sin preset (IR Broadlink, Harmony, proyector con scripts)                              | Mapea las teclas en `remote_keys`; cada una puede ser un comando o **cualquier acción de HA**. |

## 2. Problemas del diseño actual

En `src/controls/remote-profiles.ts`:

1. **Las integraciones sin perfil reciben los comandos de Apple TV sin ningún aviso.** Esta es la causa del issue.
2. **Todas las teclas son obligatorias** (`Record<RemoteKey, string>`), así que no hay forma de decir "este dispositivo no tiene `home`".
3. **Solo existe `remote.send_command`.** LG webOS no tiene entidad `remote`. Samsung no se puede encender con `KEY_POWERON` porque el websocket está cerrado cuando el TV está apagado. Samsung tampoco tiene una tecla play/pause que alterne: `KEY_PLAY` solo reanuda.
4. **El encendido usa la tecla del remote.** El camino correcto en HA es `media_player.turn_on/off`: respeta el trigger de encendido, el Wake-on-LAN, el apagado especial de los Frame TV y los comandos de encendido custom de ADB.

## 3. Decisiones

| #   | Decisión                                                                                                                                                                                                                                                                                                             | Por qué                                                                                                                                                                                                  |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D1  | **Presets integrados por integración**, detectados por el `platform` de la entidad que recibe los comandos.                                                                                                                                                                                                          | Cero configuración. Un preset depende de la integración, no de la marca: el mismo Shield funciona con `androidtv_remote` o con ADB, y cada uno usa comandos distintos.                                   |
| D2  | **Se elimina el fallback silencioso a Apple TV.** Si la integración no tiene preset y no hay `remote_keys`, el remote se muestra deshabilitado con un `ha-alert`: "Sin mapa de teclas para _X_: elige un preset o define `remote_keys`". El editor muestra el mismo aviso.                                           | Enviar comandos equivocados en silencio es peor que no enviar nada. `remote_profile: apple_tv` recupera el comportamiento anterior.                                                                      |
| D3  | **Las teclas pasan a ser opcionales.** Una tecla sin mapeo se oculta con `visibility: hidden`, para que la grilla no se mueva. Si no queda ninguna flecha ni select, se reemplaza el clickpad por el aviso de D2.                                                                                                    | No mostrar botones que no hacen nada.                                                                                                                                                                    |
| D4  | **Encendido, play/pause, volumen y mute usan el media player cuando lo soporta** (se revisan sus feature bits). La tecla del remote queda como fallback.                                                                                                                                                             | Es lo que hace HA. Corrige el encendido de Samsung y de los Frame TV, y el play/pause de Samsung. LG y Bravia obtienen volumen sin teclas propias.                                                       |
| D5  | **`remote_keys` (solo YAML) sobrescribe tecla a tecla** encima del preset. Cada valor puede ser un comando, una lista de comandos, `false` para ocultar la tecla, o un objeto con comando o acción de HA y pulsación larga.                                                                                          | Cambiar una tecla cuesta una línea. Con acciones se cubre cualquier dispositivo que HA pueda controlar.                                                                                                  |
| D6  | **Presets que usan acciones (`via: media_player`).** LG webOS se incluye como preset que llama a `webostv.button` sobre el media player, sin necesitar entidad `remote`.                                                                                                                                             | El caso "sin entidad remote" también queda sin configuración.                                                                                                                                            |
| D7  | **`remote_device`** reemplaza al `remote_data` del plan original.                                                                                                                                                                                                                                                    | El schema de `remote.send_command` es cerrado. La card controla repeats, delay y hold, así que solo `device` aporta algo (Harmony y Broadlink lo necesitan). Además se puede editar en el editor visual. |
| D8  | **No habrá perfiles con nombre definidos por el usuario.** Para reutilizar una configuración se usa un popup con `match` (`integration: samsungtv`, `entity: this`), que define las `remote_keys` una vez para todos los TV de esa integración. Los perfiles que aporte la comunidad pasan a ser presets integrados. | HA no tiene dónde guardarlos de forma compartida. Las anclas YAML no sirven en dashboards en modo storage, porque se expanden al guardar.                                                                |
| D9  | **Al set de teclas solo se añaden `mute` y `power` (alterna encendido).** Menú, info, canales e input no se incluyen.                                                                                                                                                                                                | Rompen el diseño del Siri Remote. La card es un contenedor, así que esos botones van en cards `tile` o `button` dentro del mismo popup (se documentará un ejemplo).                                      |
| D10 | **Las teclas que no hacen nada dan feedback.** Si una llamada falla, se dispara `hass-notification` una vez por tecla. Si la integración es Harmony o Broadlink y falta `device`, se avisa de antemano.                                                                                                              | Hoy un comando inválido solo genera un haptic de error, o en el caso de Harmony solo un log en el servidor.                                                                                              |
| D11 | **El remote también se muestra cuando hay `remote_keys` aunque no exista entidad `remote`.**                                                                                                                                                                                                                         | Así funcionan los proyectores y otros dispositivos controlados con scripts, sin trucos.                                                                                                                  |

## 4. Configuración

### 4.1 Opciones

| Opción                                                 | Editor                                                        | Default | Significado                                                                                                                                                                                        |
| ------------------------------------------------------ | ------------------------------------------------------------- | ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `remote`                                               | visual (ya existe)                                            | `auto`  | Mantiene sus valores (`auto` / `none` / `remote.*` / `media_player.*`). **Nuevo:** `auto` también encuentra los media players cuya integración tiene un preset que usa acciones (LG).              |
| `remote_profile`                                       | visual, select                                                | `auto`  | Puede ser `auto` (detectado), el id de un preset (`apple_tv`, `samsungtv`, `androidtv_remote`, `androidtv`, `roku`, `webostv`) o `none` (ignora el preset detectado y toma todo de `remote_keys`). |
| `remote_device`                                        | visual, texto; visible solo con Harmony, Broadlink o `none`   | —       | El `device` de cada `remote.send_command`.                                                                                                                                                         |
| `remote_keys`                                          | YAML (el editor muestra "Personalizadas en YAML: home, back") | —       | Overrides tecla a tecla.                                                                                                                                                                           |
| `audio_entity`, `remote_view`, `seek_color`, `haptics` | sin cambios                                                   |         |                                                                                                                                                                                                    |

En el editor, el select de `remote_profile` muestra primero "Automático (Samsung Smart TV)" o "Automático: sin preset para _xyz_". Luego vienen los presets, etiquetados con la integración y los dispositivos que cubre. Por ejemplo: _Android TV Remote: NVIDIA Shield, Google TV Streamer, Chromecast con Google TV_, o _Android Debug Bridge: Fire TV, Android TV_. Al final está "Ninguno (teclas desde YAML)".

### 4.2 Tipos

```ts
export type RemoteKey =
  | "up"
  | "down"
  | "left"
  | "right"
  | "select"
  | "back"
  | "home"
  | "play_pause"
  | "volume_up"
  | "volume_down"
  | "mute" // mute: nuevo
  | "power"
  | "power_on"
  | "power_off"; // power (alterna): nuevo

/** Lo que el usuario puede escribir para una tecla en `remote_keys`. */
export type RemoteKeyValue =
  | string // comando de remote.send_command
  | string[] // secuencia de comandos en una sola llamada
  | false // ocultar la tecla
  | RemoteKeyAction;

export interface RemoteKeyAction {
  /** remote.send_command al remote… */
  command?: string | string[];
  /** …con este `device` (Harmony / Broadlink); por defecto `remote_device`. */
  device?: string;
  /** …o cualquier acción "dominio.servicio" (misma convención que `perform_action` en controls). */
  perform_action?: string;
  /** Se acepta para que la salida del selector `ui_action` de HA funcione tal cual. */
  action?: "perform-action";
  target?: {
    entity_id?: string | string[];
    device_id?: string | string[];
    area_id?: string | string[];
  };
  data?: Record<string, unknown>;
  /**
   * Pulsación larga. Sin definir: decide el preset. true: la misma tecla con hold_secs.
   * false: una pulsación normal. Otro valor: lo que se envía en su lugar.
   */
  hold?: boolean | string | string[] | Omit<RemoteKeyAction, "hold">;
}

/** Interno: un preset integrado. */
interface RemotePreset {
  id: string; // dominio de la integración
  via: "remote" | "media_player"; // a qué entidad van las teclas
  keys: Partial<Record<RemoteKey, PresetKey>>;
  holdable: readonly RemoteKey[];
  homeIcon: "tv" | "home"; // el icono "TV" es propio de Apple
}
type PresetKey =
  | string
  | {
      media:
        | "media_play_pause"
        | "turn_on"
        | "turn_off"
        | "volume_up"
        | "volume_down";
    }
  | { perform_action: string; data?: Record<string, unknown> };
```

**Regla de target para acciones sin `target`:**

- Un servicio del dominio `remote` va al remote.
- Un servicio del dominio `media_player`, o de la integración del dispositivo (`webostv`, `androidtv`, `kodi`…), va al media player.
- Cualquier otra acción (`script.*`, `button.press`…) se envía sin target y debe definir el suyo.

### 4.3 Orden de resolución

**Entidad destino.** El remote se resuelve igual que hoy. Si no hay remote y la integración del media player tiene un preset `via: media_player`, el destino pasa a ser el media player. El remote se muestra si resuelve al menos una tecla, salvo con `remote: none`.

**Preset.** Se usa `remote_profile` si no es `auto`. Si lo es, se usa el preset de la integración del destino. Si no hay ninguno, se muestra el aviso de D2, salvo que `remote_keys` cubra las teclas.

**Cada tecla; gana la primera opción que exista:**

| Tecla                       | Orden                                                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| flechas, select, back, home | `remote_keys` → preset → oculta                                                                                                    |
| play_pause                  | `remote_keys` → preset → `media_player.media_play_pause` (si soporta `PLAY\|PAUSE`) → oculta                                       |
| volume ±                    | `remote_keys` → `audio_entity` → preset → media player (si soporta `VOLUME_STEP\|VOLUME_SET`) → oculta                             |
| mute                        | `remote_keys` → `media_player.volume_mute` (si soporta `VOLUME_MUTE`; muestra el estado) → preset → oculta                         |
| power_on / power_off        | `remote_keys.power_on/off` → `remote_keys.power` → media player `turn_on`/`turn_off` (según feature bits) → preset → deshabilitada |

**Cola de comandos.** Solo los `send_command` agrupan repeticiones en `num_repeats`. Las teclas con acciones hacen una llamada por repetición. La pulsación larga mantiene `hold_secs: 1`.

**Encendido.** El botón se habilita según el camino que se va a usar, es decir los feature bits del media player, no la disponibilidad del remote. Un media player en `unavailable` o `unknown` no cuenta como apagado. Si no hay media player pero existe un mapeo de `power` o `power_on`, aparece una tecla de encendido propia (ver §9, P3).

## 5. Presets integrados

Fuentes (rutas bajo `home-assistant/core/blob/dev/homeassistant/components/`):

- **apple_tv:** `apple_tv/remote.py` y pyatv `interface.py`.
- **samsungtv:** `samsungtv/{remote,bridge,entity,media_player}.py` y la lista de teclas [Key_codes.md](https://github.com/jaruba/ha-samsungtv-tizen/blob/master/Key_codes.md).
- **androidtv_remote:** `androidtv_remote/remote.py` y androidtvremote2 `remotemessage.proto`.
- **androidtv:** `androidtv/remote.py`, con entidad remote desde HA 2024.6 (core PR #103496), y python-androidtv `constants.KEYS`.
- **roku:** `roku/remote.py` y rokuecp `VALID_REMOTE_KEYS`.
- **braviatv:** `braviatv/remote.py` y pybravia.
- **webostv:** `webostv/services.py` y aiowebostv `buttons.py`.

| Tecla           | apple_tv                          | samsungtv                                                                             | androidtv_remote                   | androidtv (ADB)                                 | roku                                           | webostv                             |
| --------------- | --------------------------------- | ------------------------------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------- | ---------------------------------------------- | ----------------------------------- |
| via             | remote                            | remote                                                                                | remote                             | remote                                          | remote                                         | **media_player** (`webostv.button`) |
| flechas         | `up` `down` `left` `right`        | `KEY_UP` …                                                                            | `DPAD_UP` …                        | `UP` …                                          | `up` …                                         | `UP` …                              |
| select          | `select`                          | `KEY_ENTER`                                                                           | `DPAD_CENTER`                      | `CENTER`                                        | `select`                                       | `ENTER`                             |
| back            | `menu`                            | `KEY_RETURN`                                                                          | `BACK`                             | `BACK`                                          | `back`                                         | `BACK`                              |
| home (icono)    | `home` (tv)                       | `KEY_HOME` (home)                                                                     | `HOME` (home)                      | `HOME` (home)                                   | `home` (home)                                  | `HOME` (home)                       |
| play_pause      | `play_pause`                      | MP `media_play_pause`; sin MP `KEY_PLAY`                                              | `MEDIA_PLAY_PAUSE`                 | `input keyevent 85`                             | `play` (alterna)                               | MP `media_play_pause`               |
| volume ±        | `volume_up/down`                  | `KEY_VOLUP/VOLDOWN`                                                                   | `VOLUME_UP/DOWN`                   | `VOLUME_UP/DOWN`                                | `volume_up/down` (en sticks **SIN VERIFICAR**) | → MP                                |
| mute (fallback) | → MP                              | `KEY_MUTE`                                                                            | `VOLUME_MUTE`                      | `MUTE`                                          | `volume_mute`                                  | `MUTE`                              |
| power           | MP; fallback `turn_on`/`turn_off` | MP `turn_off` (soporta Frame TV); `turn_on` solo con trigger; **nunca** `KEY_POWERON` | MP; fallback `POWER`               | MP (comandos custom); fallback `WAKEUP`/`SLEEP` | MP; fallback `poweron`/`poweroff`              | MP (trigger o WoL)                  |
| holdable        | flechas, select, back, home       | ninguna                                                                               | todas (se usan select, back, home) | ninguna                                         | ninguna                                        | ninguna                             |

**Cuando se pruebe en un TV real:** `braviatv` (`Up`, `Confirm`, `Return`, `Home`…). Hay que confirmar `Play`/`Pause`/`Mute` en un TV real.
**Solo ejemplos en los docs:** Broadlink (comandos aprendidos o códigos `b64:`) y Harmony (los nombres dependen del dispositivo en el hub).
**Candidatos futuros:** `philips_js`, `xbox`, `kodi`.

**Cobertura por dispositivo:**

- NVIDIA Shield, Google TV Streamer y Chromecast con Google TV usan `androidtv_remote`. El Shield también funciona con `androidtv` (ADB). Que funcione en el Google TV Streamer está **SIN VERIFICAR** en un dispositivo real.
- Fire TV solo funciona con `androidtv` (ADB), porque no trae el servicio Android TV Remote.

## 6. Ejemplos de configuración (para `docs/state-card.md`)

### Samsung TV (el issue)

```yaml
type: custom:more-info-state-card
entity: media_player.samsung_tv # remote: auto encuentra remote.samsung_tv
```

Para encender el TV, crea una automatización con el trigger del dispositivo "Device is requested to turn on" que ejecute Wake-on-LAN. Con eso, el botón de encendido usa `media_player.turn_on`.

Avanzado (Source al mantener home, sin play/pause):

```yaml
type: custom:more-info-state-card
entity: media_player.samsung_tv
remote_view: remote
remote_keys:
  home: { command: KEY_HOME, hold: KEY_SOURCE }
  play_pause: false
```

### Apple TV

```yaml
type: custom:more-info-state-card
entity: media_player.living_room_apple_tv
```

Con un media player `universal` delante y un AVR para el volumen (igual que hoy):

```yaml
type: custom:more-info-state-card
entity: media_player.living_room_tv
remote: media_player.living_room_apple_tv
audio_entity: media_player.living_room_receiver
```

### NVIDIA Shield (Android TV Remote)

```yaml
type: custom:more-info-state-card
entity: media_player.shield
```

Avanzado (Ajustes al mantener home, back con pulsación larga):

```yaml
type: custom:more-info-state-card
entity: media_player.shield
remote_keys:
  home: { command: HOME, hold: SETTINGS }
  back: { command: BACK, hold: true }
```

### NVIDIA Shield por ADB

```yaml
type: custom:more-info-state-card
entity: media_player.shield_adb # integración androidtv, detectada sola
```

### Fire TV (ADB)

```yaml
type: custom:more-info-state-card
entity: media_player.fire_tv
```

Avanzado (pulsación larga por shell; **SIN VERIFICAR** en Fire OS):

```yaml
type: custom:more-info-state-card
entity: media_player.fire_tv
remote_keys:
  select: { command: CENTER, hold: "input keyevent --longpress 23" }
  home: { command: HOME, hold: "input keyevent --longpress 3" }
```

### Google TV Streamer / Chromecast con Google TV

```yaml
type: custom:more-info-state-card
entity: media_player.google_tv_streamer # media player de androidtv_remote
```

Si la card está en el media player de **Cast**, que es otra integración en otro dispositivo, `auto` no lo encuentra. En ese caso se apunta al remote:

```yaml
type: custom:more-info-state-card
entity: media_player.living_room_chromecast # cast
remote: remote.living_room_chromecast # androidtv_remote
```

### Roku

```yaml
type: custom:more-info-state-card
entity: media_player.roku_ultra
audio_entity: media_player.receiver # opcional: volumen en el AVR
```

### LG webOS (sin entidad remote)

```yaml
type: custom:more-info-state-card
entity: media_player.lg_c3 # preset con acciones: webostv.button
```

Avanzado (Menú al mantener home, back = Exit):

```yaml
type: custom:more-info-state-card
entity: media_player.lg_c3
remote_keys:
  home:
    perform_action: webostv.button
    data: { button: HOME }
    hold: { perform_action: webostv.button, data: { button: MENU } }
  back: { perform_action: webostv.button, data: { button: EXIT } }
```

### Sony Bravia (antes del preset de la fase 2)

```yaml
type: custom:more-info-state-card
entity: media_player.bravia
remote_keys:
  {
    up: Up,
    down: Down,
    left: Left,
    right: Right,
    select: Confirm,
    back: Return,
    home: Home,
  }
```

### Broadlink IR (TV sin media player)

```yaml
type: custom:more-info-state-card
entity: remote.broadlink_living_room
control: remote
remote_device: tv # nombre usado en remote.learn_command
remote_keys:
  up: up
  down: down
  left: left
  right: right
  select: ok
  back: back
  home: home
  volume_up: vol_up
  volume_down: vol_down
  mute: mute
  power: power
```

### Harmony hub

```yaml
type: custom:more-info-state-card
entity: media_player.living_room
remote: remote.harmony_hub
remote_device: Apple TV
remote_keys:
  up: DirectionUp
  down: DirectionDown
  left: DirectionLeft
  right: DirectionRight
  select: Select
  back: Menu
  home: Home
  play_pause: Play
  volume_up: { command: VolumeUp, device: Denon AV Receiver }
  volume_down: { command: VolumeDown, device: Denon AV Receiver }
  mute: { command: Mute, device: Denon AV Receiver }
  power_on:
    { perform_action: remote.turn_on, data: { activity: Watch Apple TV } }
  power_off: { perform_action: remote.turn_off }
```

### Genérico con scripts (cualquier cosa que HA controle)

```yaml
type: custom:more-info-state-card
entity: media_player.projector
remote_keys:
  up: { perform_action: script.projector_up }
  down: { perform_action: script.projector_down }
  select:
    {
      perform_action: button.press,
      target: { entity_id: button.projector_enter },
    }
```

### Reutilizar la configuración en todos los TV de una integración

```yaml
type: custom:more-info-popup-card
popup_id: samsung_tvs
replace_more_info: true
match: { integration: samsungtv, domain: media_player }
cards:
  - type: custom:more-info-state-card
    entity: this
    remote_view: remote
    remote_keys:
      home: { command: KEY_HOME, hold: KEY_SOURCE }
```

## 7. Fases

1. **Motor y presets verificados:**
   - El resolver `resolveKeymap` (puro, testeable), las teclas con acciones, y los fallbacks de encendido, play/pause, volumen y mute vía media player.
   - Una cola de comandos que acepte acciones.
   - Los presets `apple_tv`, `samsungtv`, `androidtv_remote`, `androidtv`, `roku` y `webostv`.
   - Las opciones `remote_keys`, `remote_profile` y `remote_device` en YAML.
   - Teclas ocultas, el aviso de D2, notificaciones de error y docs con los ejemplos de §6.
   - Esta fase cierra el issue #4.
2. **Editor:** el select de `remote_profile`, `remote_device` condicional, la línea "personalizadas en YAML" y `braviatv` cuando se pruebe en un TV real.
3. **Opcional:** una sección "Teclas" en el editor con un selector `ui_action` por tecla. El schema ya acepta ese formato, así que no requiere migración.

## 8. Compatibilidad

- Los valores de `remote` mantienen su significado y la configuración de Apple TV resuelve exactamente los mismos comandos que hoy (con un test golden). El encendido de Apple TV pasa a `media_player.turn_on/off`, que llama a la misma interfaz de pyatv.
- **Cambio visible:** `remote: auto` ahora agrega el remote a los media players de Samsung, Android TV (ambas integraciones), Roku y LG. Hay que mencionarlo en las release notes; `remote: none` lo desactiva.
- **Cambio menor que rompe:** un `remote: remote.<integración sin preset>` explícito ya no recibe los nombres de Apple TV, sino el aviso. `remote_profile: apple_tv` recupera lo anterior.
- `REMOTE_PROFILES` es interno, así que no hay impacto en ninguna API pública.

## 8b. Tests

1. Snapshot de cada preset resuelto contra un `hass` falso, con el link a la fuente al lado.
2. Detección: cada integración resuelve a su preset; webOS sin remote resuelve vía media player; una integración desconocida no tiene preset y genera aviso; `remote_profile` gana sobre la detección; `none` empieza vacío.
3. Merge de `remote_keys`: string, lista, `false`, `{command, device}`, `{perform_action, data}`, la forma de `ui_action`, y `hold` como true, false, string u objeto.
4. Regla de target de las acciones.
5. `remote_device`, con prioridad del `device` por tecla.
6. Encendido: feature bits, media player `unavailable`, `power` que alterna, y el caso sin media player.
7. Orden de los fallbacks de volumen, mute y play/pause.
8. Hold: teclas que lo soportan, teclas que no, y el override.
9. Cola: `send_command` agrupa en `num_repeats` y las acciones hacen una llamada por repetición.
10. Render: teclas ocultas sin que la grilla se mueva, aviso sin clickpad, icono de home.
11. Errores: una sola notificación por tecla, y el aviso de Harmony o Broadlink sin `device`.
12. Editor: etiquetas de "Automático", campos condicionales y log de nombres de tecla desconocidos.
13. Golden de Apple TV.

## 9. Decisiones cerradas (2026-12-21)

| #     | Pregunta                                                                | Decisión                                                                                                                                                                                                                                                      |
| ----- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P1    | ¿Se elimina el fallback a Apple TV?                                     | **Sí.** Se muestra un aviso; `remote_profile: apple_tv` recupera el comportamiento anterior.                                                                                                                                                                  |
| P2    | ¿`remote: auto` activa el remote en todas las integraciones soportadas? | **Sí**, con nota en las release notes. `remote: none` lo desactiva.                                                                                                                                                                                           |
| P3    | Sin media player, ¿dónde va la tecla de encendido?                      | **En la fila de botones**, solo si hay un mapeo de `power` o `power_on`.                                                                                                                                                                                      |
| P4    | ¿El play/pause de Samsung usa el media player o `KEY_PLAY`?             | **`media_player.media_play_pause`**. `KEY_PLAY` solo se usa si no hay media player.                                                                                                                                                                           |
| P5/P6 | ¿Qué integraciones salen como preset?                                   | Solo las que se verificaron en el código fuente: `apple_tv`, `samsungtv`, `androidtv_remote`, `androidtv`, `roku` y `webostv`. **Bravia, Harmony y Broadlink quedan como ejemplos en los docs.** Bravia pasa a preset cuando alguien lo pruebe en un TV real. |
| P7    | ¿Cómo se llama la opción?                                               | **`remote_profile`**.                                                                                                                                                                                                                                         |
| P8    | ¿Editor por tecla?                                                      | **Después, si se pide.** En las fases 1 y 2, `remote_keys` es solo YAML y el editor muestra qué teclas están personalizadas.                                                                                                                                  |
| P9    | ¿`auto` busca remotes de otra integración en el mismo dispositivo?      | **No por ahora.** Se documenta cómo apuntar `remote:` al remote correcto.                                                                                                                                                                                     |

Como consecuencia de P5/P6, la fase 2 queda reducida al editor (select de `remote_profile`, `remote_device` condicional y la línea de teclas personalizadas). `braviatv` entra solo después de probarlo en un TV real.

## 10. Notas de la implementación

- **Código:** `src/controls/remote-profiles.ts` (presets y búsqueda de entidades), `src/controls/remote-keymap.ts` (resolver puro) y `src/controls/remote-control.ts` (UI). Comandos verificados contra HA **2026.12.3** (`homeassistant/components/*/remote.py`, `media_player/services.py`) y python-androidtv, androidtvremote2 y aiowebostv.
- **D10, errores:** no hace falta notificación propia. `hass.callService` del frontend ya muestra el toast con el mensaje traducido de la integración y el haptic de error (`state/connection-mixin.ts`, `notifyOnError = true`). Se mantiene el aviso previo de Harmony y Broadlink sin `device`.
- **Samsung:** el preset no define play/pause ni encendido: van por el media player (`media_play_pause` requiere PLAY y PAUSE; `turn_on` requiere TURN_ON, que solo aparece con el trigger).
- **Editor:** las opciones nuevas van planas después de `remote`, no en un expandable. Un expandable que se abre o se cierra según el estado se colapsaría mientras el usuario lo edita.
- **Tecla de encendido sin media player (P3):** cuarta fila de la grilla, centrada.
- **Grilla:** si back y home no tienen mapeo, la primera fila se colapsa. Si ninguna tecla tiene mapeo, la grilla no se muestra.
- **Dev:** la instancia dev pasa a HA 2026.12 y suma stand-ins de `samsungtv`, `webostv` y `broadlink`. La versión mínima de la card sigue siendo 2026.10: no se usó nada más nuevo.
