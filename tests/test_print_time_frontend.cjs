// Exercise the actual progress/time helpers and renderers shared by panel and card.
// Run from any directory after installing the frontend's npm dependencies.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createRequire } = require("node:module");

const frontend = path.resolve(__dirname, "../custom_components/anycubic_ha_integration/frontend_panel");
const frontendRequire = createRequire(path.join(frontend, "package.json"));
const ts = frontendRequire("typescript");
const { intervalToDuration, format } = frontendRequire("date-fns");
const source = fs.readFileSync(path.join(frontend, "src/helpers.ts"), "utf8");
const ast = ts.createSourceFile("helpers.ts", source, ts.ScriptTarget.Latest, true);
const names = new Set(["getEntityTotalSeconds", "milliSecondsToDuration", "secondsToDuration", "formatDuration",
  "getPrintProgress", "formatPrintProgress", "formatFutureTime", "calculateTimeStat"]);
const selected = ast.statements.filter((statement) =>
  (ts.isFunctionDeclaration(statement) && names.has(statement.name?.text)) ||
  (ts.isVariableStatement(statement) && statement.declarationList.declarations.some((d) => names.has(d.name.text)))
);
assert.equal(selected.length, names.size, "All actual time helpers must be exercised");
function readAst(relative) {
  return ts.createSourceFile(relative, fs.readFileSync(path.join(frontend, "src", relative), "utf8"), ts.ScriptTarget.Latest, true);
}
function classMethod(ast, name) {
  const methods = ast.statements.filter(ts.isClassDeclaration).flatMap((node) => Array.from(node.members))
    .filter((node) => ts.isMethodDeclaration(node) && node.name.getText(ast) === name);
  assert.equal(methods.length, 1, `Actual component method ${name}`);
  return methods[0].getText(ast);
}
const cardAst = readAst("components/printer_card/card/card.ts");
const statsAst = readAst("components/printer_card/stats/stats_component.ts");
const animatedAst = readAst("components/printer_card/printer_view/animated_printer.ts");
const timeAst = readAst("components/printer_card/stats/time_stat.ts");
const timeClass = timeAst.statements.filter(ts.isClassDeclaration).map((node) => node.getText(timeAst)).join("\n");
const verticalTemplates = [];
let geometry;
function visitCard(node) {
  if (ts.isTaggedTemplateExpression(node) && ts.isTemplateExpression(node.template) &&
      node.template.head.text.includes('<p class="ac-printer-card-info-vertprog">')) verticalTemplates.push(node.getText(cardAst));
  ts.forEachChild(node, visitCard);
}
function visitAnimated(node) {
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken &&
      node.left.getText(animatedAst) === "this._progressNum") geometry = node.right.getText(animatedAst);
  ts.forEachChild(node, visitAnimated);
}
visitCard(cardAst);
visitAnimated(animatedAst);
assert.equal(verticalTemplates.length, 1);
assert.ok(geometry);
const { outputText } = ts.transpileModule([
  selected.map((s) => s.getText(ast)).join("\n"), timeClass,
  `class CardProbe { ${classMethod(cardAst, "_percentComplete")} }`,
  `class StatsProbe { ${classMethod(statsAst, "render")} }`,
  `function renderVerticalProgress() { return ${verticalTemplates[0]}; }`,
  `function animatedProgress() { return ${geometry}; }`,
  "exports.CardProbe = CardProbe; exports.StatsProbe = StatsProbe; exports.renderVerticalProgress = renderVerticalProgress; exports.animatedProgress = animatedProgress;",
].join("\n"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  transformers: { before: [(context) => {
    const visit = (node) => ts.isDecorator(node) ? undefined : ts.visitEachChild(node, visit, context);
    return (node) => ts.visitNode(node, visit);
  }] },
});
const intervals = new Map();
let intervalId = 0;
const html = (strings, ...values) => strings.reduce((out, text, i) => out + text + String(values[i] ?? ""), "");
const context = {
  exports: {}, dfnsIntervalToDuration: intervalToDuration, dfnsFormat: format, html, css: html,
  LitElement: class { willUpdate() {} updated() {} connectedCallback() {} disconnectedCallback() {} },
  CalculatedTimeType: { Remaining: "Remaining", Elapsed: "Elapsed", ETA: "ETA" },
  setInterval: (callback) => { intervals.set(++intervalId, callback); return intervalId; },
  clearInterval: (id) => intervals.delete(id),
  getPrinterSensorStateObj: () => ({ state: context.progressState }),
};
vm.runInNewContext(outputText, context);
const { getEntityTotalSeconds, formatDuration, formatFutureTime, getPrintProgress, formatPrintProgress } = context.exports;

for (const [minutes, seconds, display] of [
  [43.35, 2601, "43m21s"], // #17 S1 Max: seconds normalized by the backend
  [43, 2580, "43m0s"], // existing minute-based models
  [2601, 156060, "1d19h21m0s"], // a genuinely long legacy print must stay long
  [0, 0, "0s"],
  [1 / 60, 1, "1s"],
  [224, 13440, "3h44m0s"], // remaining time stays in minutes
]) {
  const entity = { state: String(minutes), attributes: { unit_of_measurement: "min" } };
  assert.equal(getEntityTotalSeconds(entity), seconds);
  assert.equal(formatDuration(seconds, false), display);
}
assert.equal(getEntityTotalSeconds({ state: "01:02:03" }), 3723);
assert.equal(getEntityTotalSeconds({ state: "1 day, 01:02:03" }), 90123);
assert.equal(getEntityTotalSeconds({ state: "2601" }, true), 2601);
for (const state of ["unknown", "unavailable", "", "  ", "NaN", "Infinity", "-1", "12oops"]) {
  assert.equal(getEntityTotalSeconds({ state }), undefined, `Missing/invalid time: ${state}`);
}
assert.equal(formatDuration(NaN, false), "-");
assert.equal(formatDuration(undefined, false), "-");
for (const state of [undefined, null, "unknown", "unavailable", "", "  ", "NaN", "Infinity", "-1", "12oops",
  "01:99:00", "broken day, 01:02:03"]) {
  const value = getEntityTotalSeconds(state === undefined ? undefined : { state });
  assert.equal(value, undefined);
  assert.equal(formatDuration(value, false), "-");
  assert.equal(formatDuration(value, true), "-");
  assert.equal(formatFutureTime(value, false, true), "-");
}
for (const value of [NaN, Infinity, -Infinity, -1, 1e100]) {
  assert.equal(formatDuration(value, false), "-");
  assert.equal(formatFutureTime(value, false, true), "-");
}
assert.equal(formatDuration(0, true), "0m");
assert.equal(formatDuration(2601, true), "44m");
assert.equal(getEntityTotalSeconds({ state: " 0 " }), 0);
assert.equal(getEntityTotalSeconds({ state: "01:02:03.5" }), 3723.5);
assert.match(formatFutureTime(0, false, true), /^\d{2}:\d{2}:\d{2}$/);

const card = new context.exports.CardProbe();
const stats = Object.assign(new context.exports.StatsProbe(), { showPercent: true, _renderStats: () => "" });
for (const state of [undefined, null, NaN, Infinity, -1, 101, true, "unknown", "unavailable", "", " ", "50oops"]) {
  context.progressState = state;
  assert.equal(card._percentComplete(), undefined);
  assert.equal(getPrintProgress(state), undefined);
  assert.equal(formatPrintProgress(state, true), "-");
  assert.equal(context.exports.animatedProgress.call(card), 0, "Animation geometry remains finite");
  for (const round of [false, true]) {
    card.progressPercent = card._percentComplete(); card.round = round;
    stats.progressPercent = card.progressPercent; stats.round = round;
    for (const rendered of [context.exports.renderVerticalProgress.call(card), stats.render()]) {
      assert.match(rendered, />\s*-\s*<\/p>/);
      assert.doesNotMatch(rendered, /NaN|undefined|-%/);
    }
  }
}
for (const [value, expected, rounded] of [[0, "0%", "0%"], ["37.5", "37.5%", "38%"], [100, "100%", "100%"]]) {
  context.progressState = value;
  assert.equal(card._percentComplete(), Number(value));
  assert.equal(formatPrintProgress(value, false), expected);
  assert.equal(formatPrintProgress(value, true), rounded);
  assert.equal(context.exports.animatedProgress.call(card), Number(value) / 100);
}

const time = Object.assign(new context.exports.AnycubicPrintercardStatTime(), {
  timeType: "Remaining", direction: -1, running: true, round: false,
});
function updateTime(state) {
  time.timeEntity = { state };
  time.willUpdate(new Map([["timeEntity", undefined]]));
}
updateTime("unavailable");
assert.equal(intervals.size, 0);
assert.match(time.render(), /\.value=-/);
updateTime("1");
assert.equal(intervals.size, 1);
time._incTime();
assert.match(time.render(), /\.value=59s/);
updateTime("2");
assert.equal(intervals.size, 1, "A refreshed entity replaces the timer without leaking it");
updateTime("unknown");
assert.equal(intervals.size, 0);
assert.match(time.render(), /\.value=-/);
updateTime("0");
time._incTime();
assert.match(time.render(), /\.value=0s/, "A real zero stays distinct from a missing value");
time.isSeconds = true;
updateTime("30");
assert.equal(time.currentTime, 30);
time.running = false;
time.updated(new Map([["running", true]]));
assert.equal(intervals.size, 0);
time.disconnectedCallback();
console.log("Panel/card offline regressions: missing/invalid states, horizontal/vertical progress, finite animation, timer recovery, valid zero, S1 Max and legacy units passed.");
