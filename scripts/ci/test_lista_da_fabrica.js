'use strict';

const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const { PASTAS_SENSIVEIS, ARQUIVOS_SENSIVEIS } = require('./caminhos-sensiveis.js');

const RAIZ = path.resolve(__dirname, '..', '..');
const lista = JSON.parse(fs.readFileSync(path.join(RAIZ, '.github', 'caminhos-sensiveis.json'), 'utf8'));
const versionados = execFileSync('git', ['ls-files', '-z'], { cwd: RAIZ, encoding: 'utf8' }).split('\0').filter(Boolean);

const FORMA = /^(\*\*\/[^/*?\\]+|[^*?\\]+)$/;
function existe(entrada) {
  if (entrada.startsWith('**/')) return versionados.some(caminho => path.posix.basename(caminho) === entrada.slice(3));
  if (entrada.endsWith('/')) return versionados.some(caminho => caminho.startsWith(entrada));
  return versionados.includes(entrada);
}

for (const entrada of lista) {
  assert.ok(FORMA.test(entrada), `${entrada}: a Fábrica não lê este formato e trataria tudo como sensível`);
  assert.ok(existe(entrada), `${entrada} não existe no repositório: a entrada deixou de proteger o arquivo`);
}

for (const entrada of [...PASTAS_SENSIVEIS, ...ARQUIVOS_SENSIVEIS.map(arquivo => `**/${arquivo}`)]) {
  assert.ok(lista.includes(entrada), `o Registro da PR marca ${entrada}, que falta em .github/caminhos-sensiveis.json`);
}

console.log('test_lista_da_fabrica: ok');
