import {
  getEntityState,
  getPrinterSensorStateString,
  getStrictMatchingEntity,
  isPrintStatePrinting,
  printStateStatusColor,
  toTitleCase,
} from "./helpers";
import type { HassEntityInfos, HomeAssistant } from "./types";
import { localize } from "../localize/localize";

export function displayText(state: string | undefined): string {
  const value = state?.trim();
  return !value || /^(unknown|unavailable|none|null|nan)$/i.test(value)
    ? "-"
    : value;
}

// Only the display may fall back to readiness. Never synthesize a job state
// for printing controls, timers, visibility or animations.
export function printerDisplay(
  hass: HomeAssistant,
  entities: HassEntityInfos,
  idPart: string | undefined,
  language: string = "en",
): {
  status: string;
  color: string;
  printing: boolean;
  online: string;
  availability: string;
} {
  const binary = (key: string): string | undefined =>
    getEntityState(
      hass,
      getStrictMatchingEntity(entities, idPart, "binary_sensor", key),
    )?.state;
  const sensor = (key: string): string =>
    displayText(
      getPrinterSensorStateString(hass, entities, idPart, key),
    ).toLowerCase();
  const job = sensor("job_state");
  const current = sensor("current_status");
  const online = binary("printer_online");
  const available = binary("is_available");
  const busy = current === "busy" || binary("is_busy") === "on";
  const active =
    binary("job_in_progress") === "on" || binary("job_is_paused") === "on";
  const ready =
    job === "-" &&
    online === "on" &&
    current === "available" &&
    (available === "on" || available === undefined) &&
    !busy &&
    !active;
  const fallback = ready
    ? localize("card.ready", language)
    : online === "off"
      ? "Offline"
      : online === "on" && (busy || active)
        ? "Busy"
        : "-";
  return {
    status: job === "-" ? fallback : toTitleCase(job),
    color:
      online === "off"
        ? "#f44336"
        : ready
          ? "#4caf50"
          : job === "-"
            ? "#9e9e9e"
            : printStateStatusColor(job),
    printing: isPrintStatePrinting(job),
    online: online === "on" ? "Online" : online === "off" ? "Offline" : "-",
    availability:
      online === "off" && current === "available" ? "-" : toTitleCase(current),
  };
}
