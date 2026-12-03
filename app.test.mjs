import assert from 'node:assert/strict';
import test from 'node:test';
import { traceMirror } from './app.mjs';

test('uses the measured rim width and vertex depth', () => {
  assert.equal(traceMirror(12, 3, 5).focus, 3);
  assert.equal(traceMirror(12, 1.5, 5).focus, 6);
  assert.equal(traceMirror(6, 3, 5).focus, .75);
});

test('reflected unit rays point toward the focus, including low lateral reflections', () => {
  for (const [w, d] of [[12, 3], [16, 1], [6, 5]]) {
    const { focus, rays } = traceMirror(w, d, 9);
    for (const { x, y, direction } of rays) {
      const length = Math.hypot(x, focus - y);
      assert.ok(Math.abs(direction[0] + x / length) < 1e-12);
      assert.ok(Math.abs(direction[1] - (focus - y) / length) < 1e-12);
    }
  }
});

test('rejects an invalid mirror and a fractional ray count', () => {
  assert.throws(() => traceMirror(0, 3, 5), RangeError);
  assert.throws(() => traceMirror(12, 3, 3.5), RangeError);
});
