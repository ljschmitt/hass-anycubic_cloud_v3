// Execute the panel methods with Lit and the HA service boundary stubbed.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const panel = path.join(
  __dirname,
  "../custom_components/anycubic_ha_integration/frontend_panel",
);
const ts = require("node:module").createRequire(
  path.join(panel, "package.json"),
)("typescript");
const source = [
  "print/task-options",
  "print/view-print-base",
  "print/view-print-save_in_cloud",
  "print/view-print-no_cloud_save",
  "files/view-files_base",
  "files/view-files_local",
  "files/view-files_udisk",
]
  .map((file) => {
    const raw = fs.readFileSync(
      path.join(panel, "src/views", file + ".ts"),
      "utf8",
    );
    const ast = ts.createSourceFile(
      file + ".ts",
      raw,
      ts.ScriptTarget.Latest,
      true,
    );
    return ast.statements
      .filter((s) => !ts.isImportDeclaration(s))
      .map((s) => s.getText(ast))
      .join("\n");
  })
  .join("\n");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020,
  },
  transformers: {
    before: [
      (ctx) => {
        const visit = (n) =>
          ts.isDecorator(n) ? undefined : ts.visitEachChild(n, visit, ctx);
        return (n) => ts.visitNode(n, visit);
      },
    ],
  },
});
const controls = [];
const context = {
  exports: {},
  platform: "anycubic_ha_integration",
  LitElement: class {
    willUpdate() {}
  },
  fireHaptic() {},
  css() {},
  localize: (k) => k,
  nothing: "",
  map: (items, fn) => Array.from(items, fn),
  styleMap: () => "",
  html(strings, ...values) {
    if (strings.join("").includes('type="checkbox"')) controls.push(values);
    return "";
  },
};
vm.runInNewContext(outputText, context);
const lib = context.exports;
const keys = [
  "auto_leveling",
  "ai_detect",
  "flow_calibration",
  "vibration_compensation",
  "camera_timelapse",
];
const device = {
  id: "test",
  primary_config_entry: "account",
  model: "Anycubic Kobra S1",
};
const calls = [];
const hass = {
  callService: async (...args) => {
    calls.push(args);
  },
};
for (const type of ["SaveInCloud", "NoCloudSave"]) {
  const view = Object.assign(new lib["AnycubicViewPrint" + type](), {
    hass,
    selectedPrinterDevice: device,
  });
  view.willUpdate(new Map([["selectedPrinterDevice", undefined]]));
  const data = view._scriptData.data;
  keys.forEach((k) => assert.equal(data[k], undefined));
  view._scriptDataChanged({
    detail: {
      value: {
        data: {
          ...data,
          camera_timelapse: true,
          ai_detect: false,
          slot_number: [1],
          uploaded_gcode_file: "test",
        },
      },
    },
  });
  view.selectedPrinterDevice = { ...device };
  view.willUpdate(new Map([["selectedPrinterDevice", device]]));
  const evt = { stopPropagation() {}, currentTarget: { actionSuccess() {} } };
  view._runScript(evt);
  view._runScript(evt);
  const sent = calls.at(-1)[2];
  assert.equal(sent.ai_detect, false);
  assert.equal(sent.camera_timelapse, true);
  assert.equal(sent.slot_number[0], 1);
  view.selectedPrinterDevice = { id: "other", model: "other" };
  view.willUpdate(new Map([["selectedPrinterDevice", device]]));
  assert.equal(view._scriptData.data.ai_detect, undefined);
  assert.equal(view._scriptData.data.uploaded_gcode_file, undefined);
}
for (const type of ["Local", "Udisk"]) {
  const view = Object.assign(new lib["AnycubicViewFiles" + type](), {
    hass,
    selectedPrinterDevice: device,
    canPrintFile: () => true,
    loadPrintPreview: async () => {},
    getPrintSlotOptions: () => [],
    language: "it",
  });
  view.openPrintPreparation({
    currentTarget: { file_info: { name: "test.gcode", path: "/" } },
  });
  controls.length = 0;
  view._printSlotNumbers = "1";
  view.renderPrintPreparation();
  assert.equal(controls.length, 5);
  for (const [i, [name, checked, change]] of controls.entries()) {
    assert.equal(name, keys[i]);
    assert.equal(checked, false);
    change({ currentTarget: { name, checked: true } });
    if (i === 2) change({ currentTarget: { name, checked: false } });
  }
  view.confirmPrintFile();
  view.confirmPrintFile();
  const [, service, sent] = calls.at(-1);
  assert.equal(service, "print_file_" + type.toLowerCase());
  keys.forEach((k) => assert.equal(sent[k], k !== "flow_calibration"));
  assert.equal(sent.slot_number[0], 1);
  assert.equal(sent.filename, "test.gcode");
}
assert.equal(calls.length, 4);
console.log(
  "Panel OK: 4 paths, opt-in defaults, manual overrides, slot, device change, double-click guard.",
);
