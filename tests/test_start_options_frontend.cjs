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

const flushRequests = () => new Promise((resolve) => setImmediate(resolve));
const deferred = () => {
  let resolve;
  let reject;
  const promise = new Promise((ok, fail) => {
    resolve = ok;
    reject = fail;
  });
  return { promise, resolve, reject };
};
const printerA = { ...device, id: "printer_a" };
const printerB = { ...device, id: "printer_b" };
const openFile = (view, name) =>
  view.openPrintPreparation({
    currentTarget: { file_info: { name, path: "/" } },
  });
function createFileView(type) {
  const requests = [];
  const view = Object.assign(new lib["AnycubicViewFiles" + type](), {
    hass: {
      callService(...args) {
        const request = deferred();
        requests.push({ ...request, data: args[2] });
        return request.promise;
      },
    },
    selectedPrinterDevice: printerA,
    loadPrintPreview: async () => {},
    language: "en",
  });
  return { view, requests };
}
function changePrinter(view, nextPrinter) {
  const previous = view.selectedPrinterDevice;
  view.selectedPrinterDevice = nextPrinter;
  view.willUpdate(new Map([["selectedPrinterDevice", previous]]));
}
function assertPreparationCleared(view) {
  assert.equal(view._printPreparationFile, undefined);
  assert.equal(view._printSlotNumbers, "");
  assert.equal(Object.keys(view._taskOptions).length, 0);
  assert.equal(view._printError, undefined);
  assert.equal(view._isPrinting, false);
}

async function testPrinterSwitches() {
  await flushRequests();
  for (const type of ["Local", "Udisk"]) {
    for (const outcome of ["resolve", "reject"]) {
      const { view, requests } = createFileView(type);
      openFile(view, "only_on_a.gcode");
      view._printSlotNumbers = "4, 6, 4";
      view._taskOptions = { flow_calibration: true };
      view.confirmPrintFile();
      view.confirmPrintFile();
      assert.equal(requests.length, 1);
      changePrinter(view, printerB);
      assertPreparationCleared(view);
      requests[0][outcome](new Error("Old printer request failed"));
      await flushRequests();
      assertPreparationCleared(view);
      view.confirmPrintFile();
      assert.equal(requests.length, 1, `${type}: no retry of A's file on B`);

      // Reusing the same filename on B still requires fresh slots and options.
      openFile(view, "only_on_a.gcode");
      view._printSlotNumbers = "2";
      view.confirmPrintFile();
      assert.equal(requests[1].data.device_id, printerB.id);
      assert.deepEqual(Array.from(requests[1].data.slot_number), [2]);
      keys.forEach((key) => assert.equal(requests[1].data[key], undefined));
      requests[1].resolve();
      await flushRequests();
      assertPreparationCleared(view);

      // A late response must not close/unlock a newer request, even on A again.
      for (const nextPrinter of [printerB, printerA]) {
        const { view: current, requests: pending } = createFileView(type);
        openFile(current, "old.gcode");
        current.confirmPrintFile();
        changePrinter(current, printerB);
        if (nextPrinter === printerA) changePrinter(current, printerA);
        openFile(current, "new.gcode");
        current._printSlotNumbers = "4, 6";
        current._taskOptions = { ai_detect: false };
        current.confirmPrintFile();
        pending[0][outcome](new Error("Old request failed"));
        await flushRequests();
        assert.equal(current._isPrinting, true);
        assert.equal(current._printPreparationFile.name, "new.gcode");
        assert.equal(current._printError, undefined);
        assert.equal(current._printSlotNumbers, "4, 6");
        assert.equal(current._taskOptions.ai_detect, false);
        current.confirmPrintFile();
        assert.equal(pending.length, 2, `${type}: late result cannot unlock Print`);
        pending[1].resolve();
        await flushRequests();
        assertPreparationCleared(current);
      }
    }

    // Same-printer refreshes and failed retries retain the user's ACE mapping.
    const { view, requests } = createFileView(type);
    openFile(view, "ace.gcode");
    view._printSlotNumbers = "4, 6, 4";
    view._taskOptions = { camera_timelapse: false, auto_leveling: true };
    view.confirmPrintFile();
    changePrinter(view, { ...printerA });
    view.closePrintPreparation();
    assert.equal(view._printPreparationFile.name, "ace.gcode");
    assert.equal(view._isPrinting, true);
    requests[0].reject(new Error("Retry on the same printer"));
    await flushRequests();
    assert.equal(view._printError, "Retry on the same printer");
    assert.equal(view._printSlotNumbers, "4, 6, 4");
    view.confirmPrintFile();
    assert.equal(requests[1].data.device_id, printerA.id);
    assert.deepEqual(Array.from(requests[1].data.slot_number), [4, 6, 4]);
    assert.equal(requests[1].data.camera_timelapse, false);
    assert.equal(requests[1].data.auto_leveling, true);
    requests[1].resolve();
    await flushRequests();
    assertPreparationCleared(view);

    // A click before Lit's update cycle must not send a stale preparation.
    openFile(view, "stale.gcode");
    view.selectedPrinterDevice = printerB;
    view.confirmPrintFile();
    assert.equal(requests.length, 2);
    assertPreparationCleared(view);

    openFile(view, "removed.gcode");
    changePrinter(view, undefined);
    assertPreparationCleared(view);
    view.confirmPrintFile();
    assert.equal(requests.length, 2);
  }
  console.log(
    "Printer-switch regressions OK: local/USB, late success/failure, switch back, immediate click, same-printer retry and ACE slot order.",
  );
}
testPrinterSwitches().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
