from . import FakeSamsungRemote


async def async_setup_entry(hass, entry, async_add_entities):
    async_add_entities([FakeSamsungRemote()])
