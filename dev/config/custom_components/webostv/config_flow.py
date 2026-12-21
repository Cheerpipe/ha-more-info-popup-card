from homeassistant import config_entries


class FakeWebOsFlow(config_entries.ConfigFlow, domain="webostv"):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id("fake-lg-tv")
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Living Room LG TV", data={})
