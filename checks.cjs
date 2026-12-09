'use strict';

module.exports = function checks(score, cases, demo) {
  let passed = 0;
  function check(name, ok) {
    if (!ok) throw new Error('failed: ' + name);
    passed++;
  }
  function rejects(name, fn) {
    try { fn(); } catch (err) { check(name, err instanceof TypeError); return; }
    check(name, false);
  }
  const report = score(cases, demo);
  check('fixture totals', report.total === 6 && report.correct === 4 && report.incorrect === 1 && report.missing === 1);
  check('denominator includes missing answers', report.accuracy === 4 / 6);
  check('item outcomes', report.items.find(row => row.id === 'S04').status === 'incorrect' && report.items.find(row => row.id === 'S06').status === 'missing');
  check('answers match by ID rather than position', JSON.stringify(score(cases, [...demo].reverse())) === JSON.stringify(report));
  check('empty submission', score(cases, []).missing === cases.length && score(cases, []).accuracy === 0);
  check('full match', score(cases, cases.map(row => ({id: row.id, label: row.expected}))).accuracy === 1);
  rejects('empty suite', () => score([], []));
  rejects('duplicate case ID', () => score([...cases, cases[0]], []));
  rejects('duplicate answer ID', () => score(cases, [demo[0], demo[0]]));
  rejects('unknown answer ID', () => score(cases, [{id: 'not-a-case', label: 'patch'}]));
  rejects('invalid answer label', () => score(cases, [{id: cases[0].id, label: 'other'}]));
  rejects('invalid expected label', () => score([{...cases[0], expected: null}], []));
  rejects('non-array answers', () => score(cases, null));
  return passed;
};
