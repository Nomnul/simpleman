#!/usr/bin/env node
// The same tasks under each instruction: none, "Be concise.", caveman, its variants and SimpleMan.
// Usage: node bench/compare.js [runs]   (`claude` must be logged in)
const fs = require('fs');
const path = require('path');
const { TASKS, run, pool } = require('./bench.js');

// Other people's prompts, pinned to the versions we measured. They are downloaded, not copied into this repository.
const RAW = 'https://raw.githubusercontent.com/';
const OTHERS = {
  caveman: 'JuliusBrussee/caveman/95227c7c981aa64e97c2398cb3d704e2612fe4b7/skills/caveman/SKILL.md',
  ultracave: 'JuliusBrussee/caveman/95227c7c981aa64e97c2398cb3d704e2612fe4b7/skills/ultracave/SKILL.md',
  laconic: 'GabrielBarberini/laconic/475ad6dcf6ee198546eba376d23ee5aed8251edb/skills/laconic/SKILL.md',
  'caveman-skill': 'Shawnchee/caveman-skill/b82f3a6bdbc4137934d015816a6340891f16e0aa/caveman/SKILL.md',
  'caveman-distillate': 'dlepold/caveman-distillate/f2820c7362737f1c72d90415659d02e9c1643ef2/skills/caveman-distillate/SKILL.md',
  'caveman-micro': 'kuba-guzik/caveman-micro/e8c4904996539153ffb7789dc5e033c048b9f32e/caveman-micro.txt',
};
const body = text => text.replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '');
const sum = (rows, f) => rows.reduce((s, r) => s + f(r), 0);

async function main() {
  const prompts = { none: null, concise: 'Be concise.' };
  for (const [name, url] of Object.entries(OTHERS)) {
    const response = await fetch(RAW + url);
    if (!response.ok) throw new Error(`could not download ${name}: HTTP ${response.status}`);
    prompts[name] = body(await response.text());
  }
  prompts.simpleman = body(fs.readFileSync(path.join(__dirname, '..', 'skills', 'simpleman', 'SKILL.md'), 'utf8'));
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
      console.log(`${mode.padEnd(18)} tokens ${Math.round(avg(mode, r => r.tokens))}  saved ${saved(r => r.tokens)} %  money saved ${saved(r => r.cost || 0)} %  code OK ${checked.length ? `${checked.filter(r => r.ok).length}/${checked.length}` : '-'}`);
    }
  }
  console.log('Failures:', good.filter(r => r.ok === false).map(r => `${r.task} (${r.mode})`).join(', ') || 'none');
}
main();
