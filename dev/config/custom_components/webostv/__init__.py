"""Development stand-in for the webostv integration (state card remote): a
media player only, with the `webostv.button` entity action of the core
integration. Add it with
POST /api/config/config_entries/flow {"handler": "webostv"}.
"""
import time

from homeassistant.components.media_player import (
    DOMAIN as MEDIA_PLAYER_DOMAIN,
    MediaPlayerEntity,
    MediaPlayerEntityFeature as F,
    MediaPlayerState,
)
from homeassistant.helpers import config_validation as cv, service
from homeassistant.helpers.device_registry import DeviceInfo
import voluptuous as vol

DOMAIN = "webostv"
PLATFORMS = ["media_player"]

DEVICE = DeviceInfo(
    identifiers={(DOMAIN, "fake-lg-tv")},
    name="Living Room LG TV",
    manufacturer="LG",
    model="OLED C3 (dev stand-in)",
)


class Recorder:
    """Keeps what the entity receives in its `commands` attribute."""

    _log: list

    @property
    def extra_state_attributes(self):
        return {"commands": self._log[-30:]}

    def _record(self, text):
        self._log.append(f"{time.strftime('%H:%M:%S')} {text}")
        self.async_write_ha_state()


class FakeLgTv(Recorder, MediaPlayerEntity):
    _attr_has_entity_name = True
    _attr_name = None
    _attr_unique_id = "fake-lg-tv-mp"
    _attr_device_info = DEVICE
    # SUPPORT_WEBOSTV | SUPPORT_WEBOSTV_VOLUME, without a turn on trigger.
    _attr_supported_features = (
        F.TURN_OFF | F.NEXT_TRACK | F.PAUSE | F.PREVIOUS_TRACK | F.SELECT_SOURCE
        | F.PLAY_MEDIA | F.PLAY | F.STOP | F.VOLUME_MUTE | F.VOLUME_STEP
    )
    _attr_is_volume_muted = False

    def __init__(self):
        self._log = []
        self._attr_state = MediaPlayerState.ON
        self._attr_app_name = "Netflix"

    async def async_button(self, button):
        self._record(f"button {button}")

    async def async_media_play_pause(self):
        self._record("media_play_pause")

    async def async_turn_off(self):
        self._attr_state = MediaPlayerState.OFF
        self._record("turn_off")

    async def async_mute_volume(self, mute):
        self._attr_is_volume_muted = mute
        self._record(f"mute {mute}")

    async def async_volume_up(self):
        self._record("volume_up")

    async def async_volume_down(self):
        self._record("volume_down")


async def async_setup(hass, config):
    service.async_register_platform_entity_service(
        hass,
        DOMAIN,
        "button",
        entity_domain=MEDIA_PLAYER_DOMAIN,
        schema={vol.Required("button"): cv.string},
        func="async_button",
    )
    return True


async def async_setup_entry(hass, entry):
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
