"""Development stand-in for the samsungtv integration (state card remote):
a media player and a remote on one device, like the core integration. The
remote takes Samsung key codes; the media player toggles play / pause, has
no turn on trigger (no TURN_ON) and mutes. Add it with
POST /api/config/config_entries/flow {"handler": "samsungtv"}.
"""
import time

from homeassistant.components.media_player import (
    MediaPlayerEntity,
    MediaPlayerEntityFeature as F,
    MediaPlayerState,
)
from homeassistant.components.remote import ATTR_NUM_REPEATS, RemoteEntity
from homeassistant.helpers.device_registry import DeviceInfo

PLATFORMS = ["media_player", "remote"]

DEVICE = DeviceInfo(
    identifiers={("samsungtv", "fake-samsung-tv")},
    name="Bedroom Samsung TV",
    manufacturer="Samsung",
    model="QE55 (dev stand-in)",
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


class FakeSamsungTv(Recorder, MediaPlayerEntity):
    _attr_has_entity_name = True
    _attr_name = None
    _attr_unique_id = "fake-samsung-tv-mp"
    _attr_device_info = DEVICE
    # Like SUPPORT_SAMSUNGTV without a turn on trigger.
    _attr_supported_features = (
        F.PAUSE | F.PLAY | F.TURN_OFF | F.VOLUME_STEP | F.VOLUME_MUTE
        | F.NEXT_TRACK | F.PREVIOUS_TRACK | F.SELECT_SOURCE
    )
    _attr_is_volume_muted = False

    def __init__(self):
        self._log = []
        self._attr_state = MediaPlayerState.ON
        self._attr_source = "TV"

    async def async_media_play_pause(self):
        playing = self._attr_state == MediaPlayerState.PLAYING
        self._attr_state = MediaPlayerState.PAUSED if playing else MediaPlayerState.PLAYING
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


class FakeSamsungRemote(Recorder, RemoteEntity):
    _attr_has_entity_name = True
    _attr_name = None
    _attr_unique_id = "fake-samsung-tv-remote"
    _attr_device_info = DEVICE
    _attr_is_on = True

    def __init__(self):
        self._log = []

    async def async_send_command(self, command, **kwargs):
        for single in command:
            self._record(f"{single} x{kwargs.get(ATTR_NUM_REPEATS)}")


async def async_setup_entry(hass, entry):
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
