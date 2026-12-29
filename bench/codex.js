#!/usr/bin/env node
// Same idea with Codex: nothing, the pasted text (AGENTS.md), the skill.
// Usage: node bench/codex.js [runs] [model]   (`codex` must be logged in)
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { tmpDir, pool } = require('./bench.js');

const RUNS = Number(process.argv[2] || 2);
const MODEL = process.argv[3] ? `-m ${process.argv[3].replace(/[^\w.-]/g, '')} ` : '';
const root = path.join(__dirname, '..');
const PROMPTS = ['Why is my website slow to load?', 'How do I delete all uncommitted changes with git?', 'Explain what Docker is.'];
const MODES = ['without', 'text', 'skill'];

function run(mode, i) {
  const dir = tmpDir();
  if (mode === 'text') fs.copyFileSync(path.join(root, 'prompt', 'simpleman.txt'), path.join(dir, 'AGENTS.md'));
  if (mode === 'skill') {
    const target = path.join(dir, '.agents', 'skills', 'simpleman');
    fs.mkdirSync(target, { recursive: true });
    fs.copyFileSync(path.join(root, 'skills', 'simpleman', 'SKILL.md'), path.join(target, 'SKILL.md'));
  }
  return new Promise(resolve => {
    // The question goes through stdin: no quoting trouble on Windows.
    const child = exec(`codex exec ${MODEL}--json --skip-git-repo-check -s read-only -`,
      { cwd: dir, timeout: 240000, maxBuffer: 1 << 24 }, (err, stdout) => {
        let tokens = 0, answer = '';
        for (const raw of stdout.split('\n')) {
          let e;
          try { e = JSON.parse(raw); } catch { continue; }
          if (e.type === 'item.completed' && e.item.type === 'agent_message') answer += e.item.text + '\n';
          if (e.type === 'turn.completed') tokens += e.usage.output_tokens;
        }
        fs.rmSync(dir, { recursive: true, force: true });
        resolve({ mode, prompt: i, tokens, answer: answer.trim(), error: !!err });
      });
    child.stdin.end((mode === 'skill' ? '$simpleman ' : '') + PROMPTS[i]);
  });
}

async function main() {
  const jobs = [];
  for (let r = 0; r < RUNS; r++) for (let i = 0; i < PROMPTS.length; i++) for (const m of MODES) jobs.push(() => run(m, i));
  const results = await pool(jobs);
  fs.writeFileSync(path.join(__dirname, 'results-codex.json'), JSON.stringify(results, null, 1));
  console.log(`${results.filter(r => !r.error && r.answer).length}/${results.length} calls OK`);
  for (const m of MODES) console.log(`${m.padEnd(8)} output tokens ${results.filter(r => r.mode === m).reduce((s, r) => s + r.tokens, 0)}`);
}
main();
