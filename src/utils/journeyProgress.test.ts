import { test } from 'node:test';
import assert from 'node:assert/strict';
import { journeyProgress } from './journeyProgress';

// Hero bottom is measured in document coordinates, from the start of the page.
test('route starts only when visible and ends before leaving short screens', () => {
  assert.equal(journeyProgress(0, 730, 900), 0);
  assert.equal(journeyProgress(180, 850, 640), 0);
  assert.equal(journeyProgress(610, 850, 640), 1);
  assert.equal(journeyProgress(790, 850, 640), 1);
});

test('scroll is reversible, clamped and continuous', () => {
  const at = (offset: number) => journeyProgress(offset, 720, 800);
  assert.equal(at(-10), 0);
  assert.equal(at(220), 0.5);
  assert.equal(at(440), 1);
  assert.equal(at(220), 0.5);
  assert.equal(at(0), 0);
});
