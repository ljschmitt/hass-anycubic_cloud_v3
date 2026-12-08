const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { createRequire } = require("node:module");

const frontend = path.join(__dirname, "../custom_components/anycubic_ha_integration/frontend_panel");
const ts = createRequire(path.join(frontend, "package.json"))("typescript");
const source = fs.readFileSync(path.join(frontend, "src/components/printer_card/camera_view/camera_view.ts"), "utf8");
const tree = ts.createSourceFile("camera.ts", source, ts.ScriptTarget.Latest, true);
const owner = tree.statements.find((node) => ts.isClassDeclaration(node));
const method = owner.members.find((node) => node.name?.getText(tree) === "_startCloudCamera").getText(tree);
const { outputText } = ts.transpileModule(`class Camera { ${method} } exports.Camera = Camera;`, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
});

function fixture({ secure = true, transport, onImport } = {}) {
  let imports = 0, clients = 0, kinesis = 0, joins = 0;
  const client = {
    on() {}, setEncryptionConfig() {}, async setClientRole() {},
    async join() { joins++; }, remoteUsers: [],
  };
  const context = {
    exports: {}, window: { isSecureContext: secure },
    require(url) {
      assert.equal(url, "/anycubic-cloud-agora-sdk.mjs");
      imports++;
      onImport?.(camera);
      return { default: { createClient() { clients++; return client; } } };
    },
    startKinesisViewer() { kinesis++; return () => {}; },
  };
  vm.runInNewContext(outputText, context);
  const camera = new context.exports.Camera();
  Object.assign(camera, {
    _startRequest: 0, showVideo: true, configEntryId: "test-entry", printerId: "1",
    _videoElement: {}, _hasCloudCameraConfig: () => true,
    _stopCloudCamera: async () => {}, _normaliseEncryptionMode: (x) => x,
    _base64ToUint8Array: () => new Uint8Array(), _formatCloudCameraError: (e) => e.message,
    hass: { callWS: async () => ({ transport, encryption_mode: "aes", client_uid: 1 }) },
  });
  return { camera, counts: () => ({ imports, clients, kinesis, joins }) };
}

async function run() {
  const idle = fixture();
  assert.deepEqual(idle.counts(), { imports: 0, clients: 0, kinesis: 0, joins: 0 });
  const insecure = fixture({ secure: false });
  await insecure.camera._startCloudCamera();
  assert.equal(insecure.camera.cloudCameraError, "secure_context_required");
  assert.equal(insecure.counts().imports, 0);
  const active = fixture();
  await active.camera._startCloudCamera();
  assert.deepEqual(active.counts(), { imports: 1, clients: 1, kinesis: 0, joins: 1 });
  assert.equal(active.camera.cloudCameraStatus, "connected");
  const cancelled = fixture({ onImport: (camera) => { camera.showVideo = false; camera._startRequest++; } });
  await cancelled.camera._startCloudCamera();
  assert.equal(cancelled.counts().clients, 0, "Closing during SDK loading must prevent creating/joining a client");
  const legacy = fixture({ secure: false, transport: "kinesis" });
  await legacy.camera._startCloudCamera();
  assert.deepEqual(legacy.counts(), { imports: 0, clients: 0, kinesis: 1, joins: 0 });
  assert.doesNotMatch(source, /import AgoraRTC/);
  console.log("Camera lazy loading: idle, HTTP guard, HTTPS start, cancellation and legacy Kinesis passed.");
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
