"""Diagnostics support for Anycubic Cloud."""
from __future__ import annotations

from typing import TYPE_CHECKING, Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.device_registry import DeviceEntry

from .anycubic_cloud_api.printer_capture import diagnostic_fields, printer_metadata
from .const import COORDINATOR, DOMAIN
from .helpers import printer_entity_unique_id

if TYPE_CHECKING:
    from .anycubic_cloud_api.data_models.printer import AnycubicPrinter
    from .coordinator import AnycubicCloudDataUpdateCoordinator


def get_printer_capture_report(
    hass: HomeAssistant, coordinator: AnycubicCloudDataUpdateCoordinator, printer: AnycubicPrinter
) -> dict[str, Any] | None:
    """Build the same filtered device report for the action and the native download."""
    capture = coordinator.anycubic_api.printer_capture.export(printer.id)
    if capture is None:
        return None

    prefix = printer_entity_unique_id(coordinator, printer.id, "")
    registered_entities = {
        entity.unique_id.removeprefix(prefix): {
            "domain": entity.domain,
            "enabled": entity.disabled_by is None,
        }
        for entity in er.async_entries_for_config_entry(er.async_get(hass), coordinator.entry.entry_id)
        if entity.platform == DOMAIN and entity.unique_id.startswith(prefix)
    }
    firmware = printer.fw_version
    return {
        "printer": printer_metadata(printer.machine_type, firmware.firmware_version if firmware else None),
        "integration_entities": registered_entities,
        "capture": capture,
    }


async def async_get_device_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry, device: DeviceEntry
) -> dict[str, Any]:
    """Download a filtered capture for this device only."""
    coordinator = hass.data.get(DOMAIN, {}).get(entry.entry_id, {}).get(COORDINATOR)
    if coordinator is not None:
        printer = coordinator.get_printer_for_device_id(device.id)
        if printer is not None and (report := get_printer_capture_report(hass, coordinator, printer)) is not None:
            return report
    return {"status": "capture_unavailable"}


async def async_get_config_entry_diagnostics(
    hass: HomeAssistant, entry: ConfigEntry
) -> dict[str, Any]:
    """Return diagnostics for a config entry."""
    coordinator: AnycubicCloudDataUpdateCoordinator = hass.data[DOMAIN][entry.entry_id][
        COORDINATOR
    ]

    assert coordinator.anycubic_api
    user_info: dict[str, Any] = await coordinator.anycubic_api.get_user_info(raw_data=True)
    printer_info: dict[str, Any] = await coordinator.anycubic_api.list_my_printers(raw_data=True)
    projects_info: dict[str, Any] = await coordinator.anycubic_api.list_all_projects(raw_data=True)
    latest_project_info = {}

    if projects_info['data'] and len(projects_info['data']) > 0:
        latest_project_info = await coordinator.anycubic_api.project_info_for_id(
            project_id=projects_info['data'][0]['id'],
        )

    detailed_printer_info = list()
    if printer_info.get('data') is not None:
        for printer in printer_info['data']:
            printer_id = printer['id']
            detailed_printer_info.append(
                await coordinator.anycubic_api.printer_info_for_id(
                    printer_id,
                    raw_data=True,
                )
            )
    # Apply the same allowlist as device captures to the entire response,
    # including envelopes, nested objects and vendor-supplied error messages.
    return {
        "user_info": diagnostic_fields(user_info),
        "printer_info": diagnostic_fields(printer_info),
        "projects_info": diagnostic_fields(projects_info),
        "detailed_printer_info": [diagnostic_fields(item) for item in detailed_printer_info],
        "latest_project_info": diagnostic_fields(latest_project_info),
    }
