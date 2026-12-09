'use strict';

module.exports = function score(cases, answers) {
  const labels = new Set(['major', 'minor', 'patch']);
  const validId = row => row !== null && typeof row === 'object' && typeof row.id === 'string' && row.id.trim() !== '' && row.id === row.id.trim();
  if (!Array.isArray(cases) || cases.length === 0) throw new TypeError('expected a nonempty case list');
  if (!Array.isArray(answers)) throw new TypeError('expected a list of answers');
  const known = new Set();
  for (const row of cases) {
    if (!validId(row) || !labels.has(row.expected) || typeof row.prompt !== 'string' || row.prompt.trim() === '') throw new TypeError('invalid case');
    if (known.has(row.id)) throw new TypeError('duplicate case ID');
    known.add(row.id);
  }
  const predictions = new Map();
  for (const row of answers) {
    if (!validId(row) || !labels.has(row.label)) throw new TypeError('invalid answer');
    if (!known.has(row.id)) throw new TypeError('unknown answer ID');
    if (predictions.has(row.id)) throw new TypeError('duplicate answer ID');
    predictions.set(row.id, row.label);
  }
  const counts = {correct: 0, incorrect: 0, missing: 0};
  const items = cases.map(({id, expected}) => {
    const actual = predictions.get(id) ?? null;
    const status = actual === null ? 'missing' : actual === expected ? 'correct' : 'incorrect';
    counts[status]++;
    return {id, expected, actual, status};
  });
  return {total: cases.length, ...counts, accuracy: counts.correct / cases.length, items};
};
