'use strict';

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const CASOS = [
  { modulo: '../ci/apoio-publicacao-em-dia.js', criar: 'repositorio', prefixo: 'pm-em-dia-' },
  { modulo: './clone-do-pre-push.js', criar: 'cloneDoPrePush', prefixo: 'pm-pre-push-' },
];

for (const { modulo, criar, prefixo } of CASOS) {
  for (const falha of [false, true]) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pasta-apagada-'));
    try {
      const codigo = `
        const { pasta } = require(${JSON.stringify(path.join(__dirname, modulo))}).${criar}();
        process.stdout.write(pasta);
        if (${falha}) throw new Error('falha de propósito');
      `;
      const r = spawnSync(process.execPath, ['-e', codigo], { encoding: 'utf8', env: { ...process.env, TMPDIR: tmp, TMP: tmp, TEMP: tmp } });
      assert.strictEqual(r.status, falha ? 1 : 0, r.stderr);
      assert(path.basename(r.stdout).startsWith(prefixo), r.stdout);
      assert(!fs.existsSync(r.stdout), `sobrou ${r.stdout}`);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  }
}
console.log('pasta temporária apagada ok');
