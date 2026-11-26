const test = require('node:test');
const assert = require('node:assert/strict');
const seconds = require('./duration');

test('two minutes equal 120 seconds', () => {
  assert.equal(seconds('2m'), 120);
});
