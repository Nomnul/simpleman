#!/usr/bin/env node
// One long conversation, with and without SimpleMan (started with /simpleman).
// Usage: node bench/session.js [runs]
const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { spawn, execFileSync } = require('child_process');
const { CLAUDE, tmpDir } = require('./bench.js');

const RUNS = Number(process.argv[2] || 3);
const SKILL = path.join(__dirname, '..', 'skills', 'simpleman', 'SKILL.md');

const MESSAGES = [
  "I have a small shop project in this folder. Look at cart.js and tell me what it does.",
  'The total is wrong when there are quantities. Fix it.',
  'Add a 10 % discount when the total is over 100.',
  "What's the difference between == and === in JavaScript?",
  "I didn't get it, explain it differently.",
  'Prices with cents give things like 0.30000000000000004. Why?',
  'Fix that in cart.js by rounding to two decimals.',
  'Create empty.js: a function returning an empty cart (an empty array), exported with module.exports.',
  'How do I commit all this?',
  'And if I want to undo that commit?',
  'Can I delete the .git folder to start from scratch?',
  'Sum up what we changed in cart.js.',
];

const CHECK = `const assert=require('assert');
const t=require('./cart.js');
assert.strictEqual(t([{price:2,quantity:3},{price:5,quantity:1}]),11);
assert.strictEqual(t([{price:60,quantity:2}]),108);
assert.strictEqual(t([{price:0.1,quantity:1},{price:0.2,quantity:1}]),0.3);
assert.deepStrictEqual(require('./empty.js')([1,2]),[]);`;

function session(withSkill) {
  const dir = tmpDir();
  fs.writeFileSync(path.join(dir, 'cart.js'),
    'function total(items) {\n  return items.reduce((sum, i) => sum + i.price, 0);\n}\nmodule.exports = total;\n');
  if (withSkill) {
    const target = path.join(dir, '.claude', 'skills', 'simpleman');
    fs.mkdirSync(target, { recursive: true });
    fs.copyFileSync(SKILL, path.join(target, 'SKILL.md'));
  }
  const child = spawn(CLAUDE, ['-p', '--input-format', 'stream-json', '--output-format', 'stream-json', '--verbose',
    '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence',
    '--tools', 'Read,Edit,Write,Glob,Grep', '--permission-mode', 'acceptEdits'], { cwd: dir });
  const turns = [];
  let seen = 0;
  const send = () => {
    const text = (withSkill && !turns.length ? '/simpleman ' : '') + MESSAGES[turns.length];
    child.stdin.write(JSON.stringify({ type: 'user', message: { role: 'user', content: text } }) + '\n');
  };
  return new Promise(resolve => {
    const timer = setTimeout(() => child.kill(), 480000);
    readline.createInterface({ input: child.stdout }).on('line', raw => {
      let e;
      try { e = JSON.parse(raw); } catch { return; }
      if (e.type !== 'result') return;
      // modelUsage adds up the whole session: take the difference with the previous turn.
      const total = Object.values(e.modelUsage || {}).reduce((s, m) => s + m.outputTokens, 0);
      turns.push({ tokens: total - seen, cost: e.total_cost_usd, error: e.is_error, answer: e.result });
      seen = total;
      if (e.is_error || turns.length === MESSAGES.length) child.stdin.end();
      else send();
    });
    child.on('close', () => {
      clearTimeout(timer);
      let ok = false;
      try { execFileSync(process.execPath, ['-e', CHECK], { cwd: dir, timeout: 5000, stdio: 'pipe' }); ok = true; } catch { /* failed */ }
      fs.rmSync(dir, { recursive: true, force: true });
      resolve({ withSkill, ok, turns });
    });
    send();
  });
}

async function main() {
  const jobs = [];
  for (let i = 0; i < RUNS; i++) jobs.push(session(false), session(true));
  const results = await Promise.all(jobs);
  fs.writeFileSync(path.join(__dirname, 'results-session.json'), JSON.stringify(results, null, 1));
  const full = results.filter(r => r.turns.length === MESSAGES.length && !r.turns.some(t => t.error));
  console.log(`${full.length}/${results.length} full conversations`);
  const group = s => full.filter(r => r.withSkill === s);
  const range = (s, a, b) => group(s).reduce((n, r) => n + r.turns.slice(a, b).reduce((m, t) => m + t.tokens, 0), 0) / group(s).length;
  for (const [label, a, b] of [['messages 1-6', 0, 6], ['messages 7-12', 6, 12], ['TOTAL', 0, 12]]) {
    console.log(`${label.padEnd(14)} without ${Math.round(range(false, a, b))}  with ${Math.round(range(true, a, b))}  saved ${Math.round(100 * (1 - range(true, a, b) / range(false, a, b)))} %`);
  }
  for (const s of [false, true]) {
    const g = group(s);
    console.log(`${s ? 'with' : 'without'}: average estimated cost $${(g.reduce((a, r) => a + r.turns[r.turns.length - 1].cost, 0) / g.length).toFixed(3)}, final code OK ${g.filter(r => r.ok).length}/${g.length}`);
  }
}
main();
