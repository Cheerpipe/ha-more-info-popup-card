from homeassistant import config_entries


class FakeSamsungFlow(config_entries.ConfigFlow, domain="samsungtv"):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id("fake-samsung-tv")
        self._abort_if_unique_id_configured()
        return self.async_create_entry(title="Bedroom Samsung TV", data={})
