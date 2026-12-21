"""Development stand-in for the broadlink integration (state card remote):
an IR remote with no media player, that sends learned commands of a device.
Add it with POST /api/config/config_entries/flow {"handler": "broadlink"}.
"""
import time

from homeassistant.components.remote import (
    ATTR_DEVICE,
    ATTR_NUM_REPEATS,
    RemoteEntity,
)
from homeassistant.exceptions import ServiceValidationError
from homeassistant.helpers.device_registry import DeviceInfo

PLATFORMS = ["remote"]

DEVICE = DeviceInfo(
    identifiers={("broadlink", "fake-broadlink")},
    name="Office IR blaster",
    manufacturer="Broadlink",
    model="RM4 mini (dev stand-in)",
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


class FakeBroadlinkRemote(Recorder, RemoteEntity):
    _attr_has_entity_name = True
    _attr_name = None
    _attr_unique_id = "fake-broadlink-remote"
    _attr_device_info = DEVICE
    _attr_is_on = True

    def __init__(self):
        self._log = []

    async def async_send_command(self, command, **kwargs):
        device = kwargs.get(ATTR_DEVICE)
        for single in command:
            if not device and not single.startswith("b64:"):
                raise ServiceValidationError(
                    f"Command not found: {single} (no device)"
                )
            self._record(f"{device}/{single} x{kwargs.get(ATTR_NUM_REPEATS)}")


async def async_setup_entry(hass, entry):
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass, entry):
    return await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
