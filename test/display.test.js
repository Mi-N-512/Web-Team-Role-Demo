import test from 'node:test';
import assert from 'node:assert/strict';
import { displayTeamWithRoles } from '../utils.js';
test('untrusted names remain text and unmatched members receive a fallback role', () => {
  const elements = [];
  globalThis.document = { createElement: tag => ({ tag }), body: { appendChild: e => elements.push(e) } };
  displayTeamWithRoles(['<img src=x onerror=alert(1)>', 'Sample'], ['Developer']);
  assert.equal(elements[0].textContent, 'Some might miss roles');
  assert.equal(elements[2].textContent, '1. <img src=x onerror=alert(1)> - Developer');
  assert.equal(elements[3].textContent, '2. Sample - No role');
  assert.ok(elements.every(e => !Object.hasOwn(e, 'innerHTML')));
});
