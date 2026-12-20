import test from 'node:test';
import assert from 'node:assert/strict';
import {rng, roll} from './engine.js?v=26';
import {simulateDice} from './dice.js';

test('1W6 bewahrt die Reihenfolge der 1.000 Einzelwürfe aus der Spiel-Engine', () => {
  const series = simulateDice(1000, 1, rng(2026));
  const random = rng(2026);
  const expected = Array.from({length: 1000}, () => roll(random, 6));
  assert.deepEqual([...series.values], expected);
  assert.deepEqual(series.first, series.values);
  assert.equal(series.second, null);
  assert.equal(series.mean, expected.reduce((sum, n) => sum + n, 0) / 1000);
  for (let i = 1; i <= 6; i++) {
    assert.equal(series.frequencies[i], expected.filter(n => n === i).length);
  }
});

test('2W6 zeigt beide Würfel und die Summe für jede der 36 Kombinationen', () => {
  const pairs = [];
  for (let a = 1; a <= 6; a++) {
    for (let b = 1; b <= 6; b++) pairs.push([a, b]);
  }
  const rolls = pairs.flat();
  const series = simulateDice(36, 2, () => (rolls.shift() - 0.5) / 6);
  assert.deepEqual(series.frequencies.slice(2), [1,2,3,4,5,6,5,4,3,2,1]);
  assert.equal(series.mean, 7);
  pairs.forEach(([a, b], i) => {
    assert.equal(series.first[i], a);
    assert.equal(series.second[i], b);
    assert.equal(series.values[i], a + b);
  });
});

test('100.000 gleiche Ergebnisse werden ohne Überlauf gezählt', () => {
  const series = simulateDice(100000, 2, () => 0.99999);
  assert.equal(series.frequencies[12], 100000);
  assert.equal(series.values.at(-1), 12);
  assert.equal(series.mean, 12);
});
