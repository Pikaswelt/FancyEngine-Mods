import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';

const folder = process.argv[2] || '.';
function read(file, limit) {
  const bytes = readFileSync(join(folder, file));
  assert(bytes.length > 0 && bytes.length <= limit, file + ' hat eine ungültige Größe.');
  return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
}

const m = JSON.parse(read('mod.json', 16384));
assert.equal(m.api, 1, 'API 1 erwartet');
assert(typeof m.id === 'string' && /^[a-z][a-z0-9-]{0,30}(\.[a-z0-9-]{1,31}){1,2}$/.test(m.id), 'Ungültige ID');
for (const [key, max] of Object.entries({ name: 48, version: 20, description: 240 })) {
  const s = m[key];
  assert(typeof s === 'string' && s.trim() && s.length <= max && !/[\p{Cc}\p{Cf}]/u.test(s), key + ' prüfen');
}
const rights = ['daily','theme','storage','profiles','widgets','settings'];
assert(Array.isArray(m.permissions) && m.permissions.every(p => rights.includes(p)), 'Rechte prüfen');
assert.equal(new Set(m.permissions).size, m.permissions.length, 'Doppelte Rechte');
if (m.startup !== undefined) {
  assert(m.startup && typeof m.startup === 'object' && !Array.isArray(m.startup));
  const { month = 1, from = 1, to = 31 } = m.startup;
  assert([month, from, to].every(Number.isInteger) && month >= 1 && month <= 12 && from >= 1 && from <= to && to <= 31, 'Startzeitraum prüfen');
}
const page = read('index.html', 1048576);
assert(page.trim(), 'index.html ist leer');
for (const [, js] of page.matchAll(/<script\s*>([\s\S]*?)<\/script\s*>/gi)) new Script(js);
console.log(m.id + ' · Manifest und Skriptsyntax OK');
