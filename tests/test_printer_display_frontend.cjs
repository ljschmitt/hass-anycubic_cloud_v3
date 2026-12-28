// Run the same TypeScript state and temperature helpers as the panel and card.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createRequire } = require("node:module");
const frontend = path.resolve(__dirname, "../custom_components/anycubic_ha_integration/frontend_panel");
const frontendRequire = createRequire(path.join(frontend, "package.json"));
const ts = frontendRequire("typescript");

const modules = new Map();
function load(filename) {
  if (filename.endsWith(".json")) return require(filename);
  if (modules.has(filename)) return modules.get(filename);
  const exports = {};
  modules.set(filename, exports);
  const { outputText } = ts.transpileModule(fs.readFileSync(filename + ".ts", "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, esModuleInterop: true },
  });
  const resolve = (id) => id.startsWith(".") ? load(path.resolve(path.dirname(filename), id)) : frontendRequire(id);
  new Function("require", "exports", outputText)(resolve, exports);
  return exports;
}
const { getEntityTemperature, displayNumber } = load(path.join(frontend, "src/helpers"));
const { printerDisplay, displayText } = load(path.join(frontend, "src/printer_display"));

function display(overrides = {}, lang = "de") {
  const states = {}, entities = {};
  const data = {
    current_status: "available", printer_online: "on", is_available: "on", is_busy: "off",
    job_state: "unavailable", job_in_progress: "off", job_is_paused: "off", ...overrides,
  };
  for (const [key, state] of Object.entries(data)) {
    if (state === undefined) continue;
    const domain = ["job_state", "current_status"].includes(key) ? "sensor" : "binary_sensor";
    const id = domain + ".fixture_" + Object.keys(entities).length;
    entities[id] = { entity_id: id, translation_key: key };
    states[id] = { state };
  }
  return printerDisplay({ states }, entities, undefined, lang);
}

assert.deepEqual(display(), {
  status: "Bereit", color: "#4caf50", printing: false, online: "Online", availability: "Available",
});
for (const state of [undefined, "", "  ", "unavailable", "unknown", "NaN", "UNAVAILABLE"]) {
  assert.equal(display({ job_state: state }, "de-DE").status, "Bereit");
  assert.equal(display({ job_state: state }, "en").status, "Ready");
  assert.equal(displayText(state), "-");
}
assert.equal(display({}, "it").status, "Pronta");
assert.equal(display({}, "fr").status, "Ready");
for (const data of [
  { printer_online: "off" }, { printer_online: "unknown" }, { printer_online: undefined },
  { current_status: "unknown" }, { current_status: "unavailable" }, { current_status: undefined },
  { current_status: "busy" }, { is_available: "off" }, { is_available: "unavailable" },
  { is_busy: "on" }, { job_in_progress: "on" }, { job_is_paused: "on" },
]) {
  const view = display(data);
  assert.notEqual(view.status, "Bereit");
  assert.notEqual(view.color, "#4caf50");
  assert.equal(view.printing, false);
}
assert.equal(display({ printer_online: "off" }).status, "Offline");
assert.equal(display({ printer_online: "off", job_state: "finished" }).color, "#f44336");
for (const [job, active, color] of [
  ["leveling", true, "#ffc107"],
  ["finished", false, "#00bcd4"], ["preheating", true, "#ffc107"], ["printing", true, "#4caf50"],
  ["paused", true, "#4caf50"], ["checking", true, "#4caf50"], ["downloading", true, "#4caf50"],
  ["failed", false, "#f44336"], ["operational", false, "#00bcd4"],
]) {
  const view = display({ job_state: job });
  assert.equal(view.status.toLowerCase(), job);
  assert.equal(view.printing, active);
  assert.equal(view.color, color);
}
// An active job can alternate between leveling and heating before it prints.
for (const state of ["preheating", "leveling", "preheating", "printing"]) {
  const view = display({
    job_state: state, job_in_progress: "on", current_status: "busy", is_busy: "on", is_available: "off",
  });
  assert.equal(view.printing, true, state + " must keep the details and timers active");
  assert.equal(view.color, state === "printing" ? "#4caf50" : "#ffc107");
}
assert.equal(display({ job_state: "Leveling" }).status, "Leveling");
assert.equal(display({ job_state: "leveling", printer_online: "off" }).color, "#f44336");
assert.equal(displayText("Example.3mf"), "Example.3mf");
assert.equal(displayText("0"), "0");

function temp(state, from = "C", to = "C", round = false) {
  return getEntityTemperature({ state, attributes: { unit_of_measurement: "°" + from } }, to, round);
}
for (const state of [undefined, "", " ", "unknown", "unavailable", "NaN", "Infinity", "1e500", "20oops"]) {
  assert.equal(displayNumber(state), undefined);
  assert.equal(temp(state), "-");
  assert.equal(temp(state, "C", "F", true), "-");
}
assert.equal(displayNumber("0.0"), 0);
assert.equal(temp("0"), "0.00°C");
assert.equal(temp("0", "C", "F"), "32.00°F");
assert.equal(temp("32", "F", "C", true), "0°C");
assert.equal(temp("20.5", "C", "C", true), "21°C");
assert.equal(temp("-1.5"), "-1.50°C");
console.log("Shared printer status, missing data and temperature tests passed");
