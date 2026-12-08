import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);

export default function agoraSdkAsset() {
  return {
    name: 'agora-sdk-asset',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'anycubic-agora-sdk.mjs',
        source: readFileSync(join(dirname(require.resolve('agora-rtc-sdk-ng')), 'AgoraRTC_N-production.esm.mjs'), 'utf8')
          .replace(/\r\n/g, '\n'),
      });
    },
  };
}
