#!/usr/bin/env node
// The same tasks under four instructions: none, "Be concise.", caveman and SimpleMan.
// Usage: node bench/compare.js [runs]   (`claude` must be logged in)
const fs = require('fs');
const path = require('path');
const { TASKS, run, pool } = require('./bench.js');

// caveman's skill, pinned to the version we measured. It is downloaded, not copied into this repository.
const CAVEMAN = 'https://raw.githubusercontent.com/JuliusBrussee/caveman/2178ed6495c3c0ecd7d037e60acf3b1d0c554b97/skills/caveman/SKILL.md';
const body = text => text.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '');
const sum = (rows, f) => rows.reduce((s, r) => s + f(r), 0);

async function main() {
  const response = await fetch(CAVEMAN);
  if (!response.ok) throw new Error(`could not download caveman: HTTP ${response.status}`);
  const prompts = {
    none: null,
    concise: 'Be concise.',
    caveman: body(await response.text()),
    simpleman: body(fs.readFileSync(path.join(__dirname, '..', 'skills', 'simpleman', 'SKILL.md'), 'utf8')),
  };
  const jobs = [];
  for (let i = 0; i < Number(process.argv[2] || 2); i++) {
    for (const t of TASKS) {
      for (const [mode, system] of Object.entries(prompts)) {
        jobs.push(() => run(t, mode !== 'none', system).then(({ withSkill, ...r }) => ({ ...r, mode })));
      }
    }
  }
  const results = await pool(jobs);
  fs.writeFileSync(path.join(__dirname, 'results-compare.json'), JSON.stringify(results, null, 1));
  const good = results.filter(r => !r.error);
  console.log(`${good.length}/${results.length} calls OK`);
  for (const type of ['question', 'code', 'files', 'total']) {
    const rows = good.filter(r => type === 'total' || r.type === type);
    if (!rows.length) continue;
    console.log(`--- ${type}`);
    const of = mode => rows.filter(r => r.mode === mode);
    const avg = (mode, f) => sum(of(mode), f) / of(mode).length;
    for (const mode of Object.keys(prompts)) {
      const saved = f => Math.round(100 * (1 - avg(mode, f) / avg('none', f)));
      const checked = of(mode).filter(r => r.ok !== null);
      console.log(`${mode.padEnd(10)} tokens ${Math.round(avg(mode, r => r.tokens))}  saved ${saved(r => r.tokens)} %  money saved ${saved(r => r.cost || 0)} %  code OK ${checked.length ? `${checked.filter(r => r.ok).length}/${checked.length}` : '-'}`);
    }
  }
  console.log('Failures:', good.filter(r => r.ok === false).map(r => `${r.task} (${r.mode})`).join(', ') || 'none');
}
main();
