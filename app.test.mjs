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

test('large finite dimensions produce an accurate finite focus without squaring width', () => {
  const model = traceMirror(1e200, 1e200, 5);
  assert.equal(model.focus, 6.25e198);
  assert.ok(model.rays.flatMap(ray => [ray.x, ray.y, ...ray.direction]).every(Number.isFinite));
});

test('tilted incoming rays reflect through the normal with direction preserved at the vertex', () => {
  const tilted = traceMirror(12, 3, 5, 15);
  assert.ok(Math.abs(tilted.rays[2].direction[0] - Math.sin(Math.PI / 12)) < 1e-12);
  assert.ok(Math.abs(tilted.rays[2].direction[1] - Math.cos(Math.PI / 12)) < 1e-12);
  assert.ok(Math.abs(Math.hypot(...tilted.rays[0].direction) - 1) < 1e-12);
});
