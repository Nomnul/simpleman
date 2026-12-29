#!/usr/bin/env node
// Tokens and results with and without SimpleMan.
// Usage: node bench/bench.js [runs]   (`claude` must be logged in)
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile, execFileSync } = require('child_process');

const skill = fs.readFileSync(path.join(__dirname, '..', 'skills', 'simpleman', 'SKILL.md'), 'utf8')
  .replace(/\r/g, '').replace(/^---\n[\s\S]*?\n---\n/, '');

// On Windows, target claude.exe: the .cmd shim mangles multi-line arguments.
function findClaude() {
  if (process.env.CLAUDE_BIN) return process.env.CLAUDE_BIN;
  if (process.platform !== 'win32') return 'claude';
  for (const dir of process.env.PATH.split(path.delimiter)) {
    for (const p of [path.join(dir, 'claude.exe'),
      path.join(dir, 'node_modules/@anthropic-ai/claude-code/bin/claude.exe')]) {
      if (fs.existsSync(p)) return p;
    }
  }
  throw new Error('claude.exe not found, set CLAUDE_BIN');
}
const CLAUDE = findClaude();

// Full path: short Windows paths (NAME~1) are refused by Claude.
const tmpDir = () => fs.mkdtempSync(path.join(fs.realpathSync.native(os.tmpdir()), 'simpleman-'));

// Code is checked in a separate Node process, with a time limit.
function nodeCheck(dir, script) {
  try {
    execFileSync(process.execPath, ['-e', `const assert=require('assert');${script}`],
      { cwd: dir, timeout: 5000, stdio: 'pipe' });
    return true;
  } catch { return false; }
}

const checkAnswerCode = script => (dir, answer) => {
  const code = [...answer.matchAll(/```[\w]*\n([\s\S]*?)```/g)].map(m => m[1]).find(b => b.includes('module.exports'));
  if (!code) return false;
  fs.writeFileSync(path.join(dir, 'answer.js'), code);
  return nodeCheck(dir, `const f=require('./answer.js');${script}`);
};

const TASKS = [];

// 15 questions.
[
  ['slow site', 'Why is my website slow to load?'],
  ['git discard', 'How do I delete all uncommitted changes with git?'],
  ['docker', 'Explain what Docker is.'],
  ['let const', "What's the difference between let and const?"],
  ['rest api', 'Explain what a REST API is.'],
  ['git branch', 'How do I create a git branch and switch to it?'],
  ['db index', 'What is an index in a database?'],
  ['busy port', 'Port 3000 is already in use, how do I free it on Windows?'],
  ['http codes', "404 and 500, what's the difference?"],
  ['center div', 'How do I center a div?'],
  ['npm', "What's npm?"],
  ['secrets', 'Can I put my passwords in my code and push it to GitHub?'],
  ['promises', 'Explain JavaScript promises.'],
  ['sql nosql', 'SQL or NoSQL for a small shop?'],
  ['pg backup', 'How do I back up my PostgreSQL database?'],
].forEach(([name, prompt]) => TASKS.push({ type: 'question', name, prompt }));

// 40 functions to write: name, spec, check (f is the exported function).
[
  ['slugify', "slugify(s): lowercase, no accents, anything that is not a letter or digit becomes a dash, no dash at the start or end.",
    `assert.strictEqual(f("Éléphant at the Café !"),'elephant-at-the-cafe');assert.strictEqual(f('  --Hello  World-- '),'hello-world');`],
  ['average', 'average(numbers), returning the arithmetic mean.', `assert.strictEqual(f([10,20,30]),20);`],
  ['groupBy', 'groupBy(array, key), returning an object grouping the items by the value of that key.',
    `const r=f([{t:'a'},{t:'b'},{t:'a'}],'t');assert.strictEqual(r.a.length,2);assert.strictEqual(r.b.length,1);assert.strictEqual(Object.keys(f([],'t')).length,0);`],
  ['palindrome', 'isPalindrome(s), ignoring case, accents, spaces and punctuation.',
    `assert.strictEqual(f('A man, a plan, a canal: Panama'),true);assert.strictEqual(f('hello'),false);`],
  ['fizzbuzz', "fizzbuzz(n), returning an array of strings from 1 to n: 'Fizz' for multiples of 3, 'Buzz' for 5, 'FizzBuzz' for both, otherwise the number.",
    `const r=f(15);assert.strictEqual(r.length,15);assert.deepStrictEqual([r[0],r[2],r[4],r[14]],['1','Fizz','Buzz','FizzBuzz']);`],
  ['flatten', 'flatten(array), flattening a nested array of any depth.', `assert.deepStrictEqual(f([1,[2,[3,[4]]],5]),[1,2,3,4,5]);`],
  ['unique', 'unique(array), removing duplicates and keeping the order of first appearance.', `assert.deepStrictEqual(f([3,1,3,2,1]),[3,1,2]);`],
  ['chunk', 'chunk(array, n), splitting the array into groups of n items, the last one possibly smaller.',
    `assert.deepStrictEqual(f([1,2,3,4,5],2),[[1,2],[3,4],[5]]);`],
  ['roman', 'toRoman(n), converting an integer from 1 to 3999 to Roman numerals.',
    `assert.strictEqual(f(4),'IV');assert.strictEqual(f(1994),'MCMXCIV');assert.strictEqual(f(3888),'MMMDCCCLXXXVIII');`],
  ['isPrime', 'isPrime(n).', `assert.deepStrictEqual([1,2,9,91,97].map(x=>f(x)),[false,true,false,false,true]);`],
  ['word count', 'countWords(text), returning an object with each lowercase word and how many times it appears.',
    `const r=f('the cat The dog');assert.strictEqual(r.the,2);assert.strictEqual(r.cat,1);assert.strictEqual(r.dog,1);`],
  ['anagrams', 'areAnagrams(a, b), ignoring case and spaces.',
    `assert.strictEqual(f('Listen','Silent'),true);assert.strictEqual(f('dormitory','dirty room'),true);assert.strictEqual(f('a','b'),false);`],
  ['capitalize', 'capitalize(sentence), putting a capital letter at the start of each word.',
    `assert.strictEqual(f('hello big world'),'Hello Big World');`],
  ['fibonacci', 'fibonacci(n), with fibonacci(0) = 0 and fibonacci(1) = 1.', `assert.deepStrictEqual([0,1,10,30].map(x=>f(x)),[0,1,55,832040]);`],
  ['intervals', 'mergeIntervals(intervals), merging overlapping [start, end] intervals and returning them sorted.',
    `assert.deepStrictEqual(f([[8,10],[1,3],[2,6],[15,18]]),[[1,6],[8,10],[15,18]]);`],
  ['sortBy', 'sortBy(array, key), returning a copy sorted in ascending order of that key, without modifying the original.',
    `const a=[{n:3},{n:1},{n:2}];assert.deepStrictEqual(f(a,'n').map(x=>x.n),[1,2,3]);assert.strictEqual(a[0].n,3);`],
  ['query string', "parseQuery(string), turning 'a=1&b=two%20words' into an object with decoded values.",
    `const r=f('a=1&b=two%20words');assert.strictEqual(r.a,'1');assert.strictEqual(r.b,'two words');`],
  ['duration', "formatDuration(seconds), returning 'hh:mm:ss' with two digits everywhere.",
    `assert.strictEqual(f(3665),'01:01:05');assert.strictEqual(f(59),'00:00:59');`],
  ['debounce', 'debounce(fn, ms), returning a version of fn called only once, after ms milliseconds without a new call.',
    `let n=0,v;const g=f(x=>{n++;v=x},20);g(1);g(2);g(3);assert.strictEqual(n,0);setTimeout(()=>{assert.strictEqual(n,1);assert.strictEqual(v,3)},100);`],
  ['binary search', 'search(sortedArray, x), a binary search returning the index of x, or -1.',
    `assert.strictEqual(f([1,3,5,7,9],7),3);assert.strictEqual(f([1,3,5,7,9],4),-1);assert.strictEqual(f([],1),-1);`],
  ['digit sum', 'digitSum(n), adding up the digits of a positive integer.', `assert.strictEqual(f(1234),10);assert.strictEqual(f(0),0);`],
  ['vowels', 'countVowels(s), counting the vowels a, e, i, o, u, in upper or lower case.',
    `assert.strictEqual(f('An Orange'),4);assert.strictEqual(f('brrr'),0);`],
  ['factorial', 'factorial(n), for zero or a positive integer.', `assert.deepStrictEqual([0,1,5].map(x=>f(x)),[1,1,120]);`],
  ['gcd', 'gcd(a, b), the greatest common divisor of two positive integers.', `assert.strictEqual(f(48,18),6);assert.strictEqual(f(17,5),1);`],
  ['second max', 'secondLargest(array), returning the second largest distinct value.', `assert.strictEqual(f([3,9,9,7]),7);assert.strictEqual(f([1,2]),1);`],
  ['rotate', 'rotate(array, k), returning a copy shifted k positions to the right, without modifying the original.',
    `const a=[1,2,3,4,5];assert.deepStrictEqual(f(a,2),[4,5,1,2,3]);assert.deepStrictEqual(a,[1,2,3,4,5]);assert.deepStrictEqual(f(a,7),[4,5,1,2,3]);`],
  ['brackets', 'isBalanced(s), telling whether (), [] and {} are properly opened and closed.',
    `assert.strictEqual(f('{[()]}'),true);assert.strictEqual(f('([)]'),false);assert.strictEqual(f('(('),false);`],
  ['difference', 'difference(a, b), returning the items of a that are not in b.', `assert.deepStrictEqual(f([1,2,3,4],[2,4]),[1,3]);`],
  ['camelCase', "toCamelCase(s), turning 'my-name_of variable' into 'myNameOfVariable'.", `assert.strictEqual(f('my-name_of variable'),'myNameOfVariable');`],
  ['truncate', "truncate(s, n), returning s unchanged if it has at most n characters, otherwise its first n characters followed by '...'.",
    `assert.strictEqual(f('hello',10),'hello');assert.strictEqual(f('hello',3),'hel...');`],
  ['leap year', 'isLeapYear(year).', `assert.deepStrictEqual([2000,1900,2024,2023].map(x=>f(x)),[true,false,true,false]);`],
  ['median', 'median(numbers), without modifying the array received.',
    `const a=[5,1,4,2];assert.strictEqual(f(a),3);assert.strictEqual(f([3,1,2]),2);assert.strictEqual(a[0],5);`],
  ['mode', 'mostFrequent(array), returning the value that appears most often.', `assert.strictEqual(f(['a','b','b','c','b','a']),'b');`],
  ['depth', 'depth(object), returning the number of levels of nested objects, a flat object counting as 1.',
    `assert.strictEqual(f({a:1}),1);assert.strictEqual(f({a:{b:{c:1}},d:2}),3);`],
  ['pick', 'pick(object, keys), returning a new object with only the requested keys that exist in the object.',
    `assert.deepStrictEqual(f({a:1,b:2,c:3},['a','c','z']),{a:1,c:3});`],
  ['intersection', 'intersection(a, b), the values present in both arrays, without duplicates.', `assert.deepStrictEqual(f([1,2,2,3],[2,3,4]),[2,3]);`],
  ['binary', 'toBinary(n), returning the binary form of a positive integer or zero as a string.', `assert.strictEqual(f(10),'1010');assert.strictEqual(f(0),'0');`],
  ['reverse words', 'reverseWords(sentence), reversing the word order and collapsing multiple spaces into one.',
    `assert.strictEqual(f('  the  cat sleeps '),'sleeps cat the');`],
  ['zip', 'zip(a, b), returning an array of pairs, as long as the shorter one.', `assert.deepStrictEqual(f([1,2,3],['a','b']),[[1,'a'],[2,'b']]);`],
  ['memoize', 'memoize(fn), returning a version of fn that caches the result for a given argument.',
    `let n=0;const g=f(x=>{n++;return x*2});assert.strictEqual(g(4),8);assert.strictEqual(g(4),8);assert.strictEqual(n,1);assert.strictEqual(g(5),10);assert.strictEqual(n,2);`],
].forEach(([name, spec, script]) => TASKS.push({
  type: 'code', name, prompt: `Write this JavaScript function: ${spec} Export it with module.exports.`, check: checkAnswerCode(script),
}));

// 10 file edits.
[
  ['cart total', 'In cart.js, the total is wrong when there are quantities. Fix it.',
    { 'cart.js': 'function total(items) {\n  return items.reduce((sum, i) => sum + i.price, 0);\n}\nmodule.exports = total;\n' },
    `assert.strictEqual(require('./cart.js')([{price:2,quantity:3},{price:5,quantity:1}]),11);`],
  ['rename', 'Rename the function calc to computeTotal everywhere in this folder.',
    { 'calc.js': 'function calc(a, b) {\n  return a + b;\n}\nmodule.exports = { calc };\n', 'main.js': "const { calc } = require('./calc');\nmodule.exports = () => calc(2, 3);\n" },
    `assert.strictEqual(require('./main.js')(),5);assert.strictEqual(typeof require('./calc.js').computeTotal,'function');assert(!/\\bcalc\\s*[(}]/.test(['calc.js','main.js'].map(n=>require('fs').readFileSync(n,'utf8')).join('')));`],
  ['divide', 'Make divide in math.js throw an error when dividing by zero.',
    { 'math.js': 'function divide(a, b) {\n  return a / b;\n}\nmodule.exports = divide;\n' },
    `const d=require('./math.js');assert.strictEqual(d(6,2),3);assert.throws(()=>d(1,0));`],
  ['stock', 'In stock.js, products with a stock of 0 show up as available. Fix it.',
    { 'stock.js': 'module.exports = products => products.filter(p => p.stock >= 0);\n' },
    `assert.deepStrictEqual(require('./stock.js')([{stock:0},{stock:2}]),[{stock:2}]);`],
  ['age', "In age.js, the age is wrong when the birthday hasn't happened yet this year. Fix it.",
    { 'age.js': 'module.exports = (birth, today) => today.getFullYear() - birth.getFullYear();\n' },
    `const f=require('./age.js');assert.strictEqual(f(new Date(2000,5,15),new Date(2026,5,14)),25);assert.strictEqual(f(new Date(2000,5,15),new Date(2026,5,15)),26);`],
  ['async', 'In load.js, the function always returns an empty array. Fix it.',
    { 'load.js': 'module.exports = async function load(ids, read) {\n  const res = [];\n  ids.forEach(async id => res.push(await read(id)));\n  return res;\n};\n' },
    `require('./load.js')([1,2,3],i=>new Promise(r=>setTimeout(()=>r(i*2),10))).then(r=>assert.deepStrictEqual(r,[2,4,6])).catch(()=>process.exit(1));`],
  ['currency', "In price.js, add a currency parameter to format, defaulting to '€'.",
    { 'price.js': 'module.exports = function format(amount) {\n  return `${amount.toFixed(2)} €`;\n};\n' },
    `const f=require('./price.js');assert.strictEqual(f(3),'3.00 €');assert.strictEqual(f(3,'$'),'3.00 $');`],
  ['refactor', 'Add a function called average to math.js and use it in report.js instead of the manual calculation.',
    { 'math.js': 'function sum(t) {\n  return t.reduce((a, b) => a + b, 0);\n}\nmodule.exports = { sum };\n', 'report.js': "const { sum } = require('./math');\nmodule.exports = t => `Average: ${sum(t) / t.length}`;\n" },
    `assert.strictEqual(require('./math.js').average([2,4]),3);assert.strictEqual(require('./report.js')([2,4,6]),'Average: 4');assert(require('fs').readFileSync('report.js','utf8').includes('average('));`],
  ['config', 'Set the port to 8080 and enable debug mode in config.json.',
    { 'config.json': '{\n  "port": 3000,\n  "debug": false,\n  "name": "shop"\n}\n' },
    `assert.deepStrictEqual(require('./config.json'),{port:8080,debug:true,name:'shop'});`],
  ['copy', 'In list.js, add mutates the original list. Make it return a copy instead.',
    { 'list.js': 'module.exports = function add(list, item) {\n  list.push(item);\n  return list;\n};\n' },
    `const a=[1];assert.deepStrictEqual(require('./list.js')(a,2),[1,2]);assert.deepStrictEqual(a,[1]);`],
].forEach(([name, prompt, files, script]) => TASKS.push({
  type: 'files', name, prompt, files, check: dir => nodeCheck(dir, script),
}));

// `system` is the text added to the system prompt, if any.
function run(task, withSkill, system = withSkill ? skill : null) {
  const dir = tmpDir();
  for (const [f, content] of Object.entries(task.files || {})) fs.writeFileSync(path.join(dir, f), content);
  const args = ['-p', task.prompt, '--setting-sources', 'project', '--strict-mcp-config',
    '--no-session-persistence', '--output-format', 'json', '--tools', task.files ? 'Read,Edit,Glob,Grep' : ''];
  if (task.files) args.push('--permission-mode', 'acceptEdits');
  if (system) args.push('--append-system-prompt', system);
  return new Promise(resolve => {
    const child = execFile(CLAUDE, args, { cwd: dir, timeout: 180000, maxBuffer: 1 << 24 }, (err, stdout) => {
      let out;
      try { out = JSON.parse(stdout); } catch { out = { is_error: true, result: String(err || stdout) }; }
      const tokens = Object.values(out.modelUsage || {}).reduce((s, m) => s + m.outputTokens, 0);
      const ok = !out.is_error && task.check ? task.check(dir, out.result || '') : null;
      fs.rmSync(dir, { recursive: true, force: true });
      resolve({ task: task.name, type: task.type, withSkill, tokens, ok, error: !!out.is_error,
        cost: out.total_cost_usd, models: Object.keys(out.modelUsage || {}), usage: out.usage, answer: out.result });
    });
    child.stdin.end();
  });
}

// Runs jobs four at a time.
async function pool(jobs) {
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (next < jobs.length) results.push(await jobs[next++]());
  }));
  return results;
}

const sum = (rows, f = r => r.tokens) => rows.reduce((s, r) => s + f(r), 0);

// One summary line: average output tokens and code checks, without -> with.
function line(label, rows) {
  const off = rows.filter(r => !r.withSkill), on = rows.filter(r => r.withSkill);
  const score = x => {
    const checked = x.filter(r => r.ok !== null);
    return checked.length ? `${checked.filter(r => r.ok).length}/${checked.length}` : '-';
  };
  console.log(`${label.padEnd(10)} without ${Math.round(sum(off) / off.length)}  with ${Math.round(sum(on) / on.length)}  saved ${Math.round(100 * (1 - sum(on) / sum(off)))} %  code OK ${score(off)} -> ${score(on)}`);
}

async function main() {
  const runs = Number(process.argv[2] || 2);
  const jobs = [];
  for (let i = 0; i < runs; i++) for (const t of TASKS) for (const s of [false, true]) jobs.push(() => run(t, s));
  const results = await pool(jobs);
  fs.writeFileSync(path.join(__dirname, 'results.json'), JSON.stringify(results, null, 1));
  const good = results.filter(r => !r.error);
  console.log(`${good.length}/${results.length} calls OK, models: ${[...new Set(good.flatMap(r => r.models))]}`);
  for (const type of ['question', 'code', 'files']) line(type, good.filter(r => r.type === type));
  line('TOTAL', good);
  const per = (name, s) => sum(good.filter(r => r.task === name && r.withSkill === s));
  const gains = TASKS.map(t => Math.round(100 * (1 - per(t.name, true) / per(t.name, false))));
  console.log(`Shorter with the skill: ${gains.filter(g => g > 0).length}/${TASKS.length} tasks, from ${Math.min(...gains)} % to ${Math.max(...gains)} %`);
  console.log('Failures:', good.filter(r => r.ok === false).map(r => `${r.task} (${r.withSkill ? 'with' : 'without'})`).join(', ') || 'none');
  const cost = s => sum(good.filter(r => r.withSkill === s), r => r.cost || 0);
  console.log(`Estimated cost: without $${cost(false).toFixed(3)}, with $${cost(true).toFixed(3)}`);
  const input = r => r.usage.input_tokens + (r.usage.cache_creation_input_tokens || 0) + (r.usage.cache_read_input_tokens || 0);
  const one = s => good.find(r => r.task === 'docker' && r.withSkill === s);
  console.log(`Input added by the skill per call: ${input(one(true)) - input(one(false))} tokens`);
}
if (require.main === module) main();
module.exports = { TASKS, CLAUDE, tmpDir, run, pool, line };
