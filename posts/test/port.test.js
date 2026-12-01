const assert = require('node:assert/strict');
const { test } = require('node:test');
const parsePort = require('../src/port');

test('defaults to port 4000 when PORT is omitted', () => {
  assert.equal(parsePort(), 4000);
});

test('accepts numeric ports within the valid TCP range', () => {
  for (const [value, expected] of [
    ['1', 1],
    ['4010', 4010],
    ['65535', 65535],
  ]) {
    assert.equal(parsePort(value), expected);
  }
});

test('rejects invalid PORT values', () => {
  for (const value of ['', 'invalid', '4000.5', '0', '-1', '65536']) {
    assert.equal(parsePort(value), null);
  }
});
