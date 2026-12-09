'use strict';

const fs = require('node:fs');
const path = require('node:path');
const score = require('./score.cjs');
const bundled = name => path.join(__dirname, name);
function readJSON(file) {
  let raw;
  try { raw = fs.readFileSync(file, 'utf8'); } catch { throw new Error('cannot read input file'); }
  try { return JSON.parse(raw); } catch { throw new Error('input is not valid JSON'); }
}
try {
  const args = process.argv.slice(2);
  if (args.length > 1) throw new Error('usage: node run.cjs [--check | answers.json]');
  const cases = readJSON(bundled('cases.json'));
  if (args[0] === '--check') {
    const passed = require('./checks.cjs')(score, cases, readJSON(bundled('demo-answers.json')));
    console.log(`${passed} checks passed`);
  } else {
    const answers = readJSON(args[0] ?? bundled('demo-answers.json'));
    const report = score(cases, answers);
    console.log(JSON.stringify(report, null, 2));
    process.exitCode = report.correct === report.total ? 0 : 1;
  }
} catch (err) {
  console.error(err.message);
  process.exitCode = 2;
}
