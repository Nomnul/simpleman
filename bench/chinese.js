#!/usr/bin/env node
// The same tasks asked in Chinese. The skill itself stays in English.
// Usage: node bench/chinese.js [runs]
const fs = require('fs');
const path = require('path');
const { TASKS, run, pool, line } = require('./bench.js');

const fn = text => `用 JavaScript 写这个函数：${text}用 module.exports 导出。`;
const PROMPTS = {
  'slow site': '为什么我的网站加载很慢？', 'git discard': '怎么用 git 删除所有还没提交的修改？', docker: '解释一下 Docker 是什么。',
  'let const': 'let 和 const 有什么区别？', 'rest api': '解释一下什么是 REST API。', 'git branch': '怎么创建一个 git 分支并切换过去？',
  'db index': '数据库里的索引是什么？', 'busy port': '3000 端口被占用了，在 Windows 上怎么释放？', 'http codes': '404 和 500 有什么区别？',
  'center div': '怎么让一个 div 居中？', npm: 'npm 是什么？', secrets: '我可以把密码写在代码里然后推到 GitHub 吗？',
  promises: '解释一下 JavaScript 的 Promise。', 'sql nosql': '小商店用 SQL 还是 NoSQL？', 'pg backup': '怎么备份我的 PostgreSQL 数据库？',
  fizzbuzz: fn("fizzbuzz(n)，返回 1 到 n 的字符串数组：3 的倍数是 'Fizz'，5 的倍数是 'Buzz'，同时是两者的倍数是 'FizzBuzz'，否则是数字本身。"),
  flatten: fn('flatten(array)，把任意深度的嵌套数组展平。'), unique: fn('unique(array)，去掉重复元素，保持首次出现的顺序。'),
  chunk: fn('chunk(array, n)，把数组分成每组 n 个元素，最后一组可以更少。'), roman: fn('toRoman(n)，把 1 到 3999 的整数转成罗马数字。'),
  isPrime: fn('isPrime(n)，判断整数是不是质数。'), anagrams: fn('areAnagrams(a, b)，忽略大小写和空格。'),
  fibonacci: fn('fibonacci(n)，其中 fibonacci(0) = 0，fibonacci(1) = 1。'), intervals: fn('mergeIntervals(intervals)，合并重叠的 [开始, 结束] 区间，按顺序返回。'),
  'binary search': fn('search(sortedArray, x)，二分查找，返回 x 的下标，找不到返回 -1。'),
  slugify: fn('slugify(s)：转成小写，去掉重音符号，所有非字母非数字的内容变成一个短横线，开头和结尾不能有短横线。'),
  average: fn('average(numbers)，返回平均值。'), groupBy: fn('groupBy(array, key)，返回一个对象，按该键的值把元素分组。'),
  palindrome: fn('isPalindrome(s)，判断是不是回文，忽略大小写、重音符号、空格和标点。'),
  'word count': fn('countWords(text)，返回一个对象，记录每个小写单词出现的次数。'),
  capitalize: fn('capitalize(sentence)，把每个单词的首字母大写。'),
  sortBy: fn('sortBy(array, key)，返回按该键升序排列的副本，不修改原数组。'),
  'query string': fn("parseQuery(string)，把 'a=1&b=two%20words' 转成对象，值要解码。"),
  duration: fn("formatDuration(seconds)，返回 'hh:mm:ss'，每部分都是两位数。"),
  debounce: fn('debounce(fn, ms)，返回 fn 的防抖版本：在 ms 毫秒内没有新的调用后，只执行一次。'),
  'digit sum': fn('digitSum(n)，把一个正整数的各位数字相加。'), vowels: fn('countVowels(s)，统计元音 a、e、i、o、u 的个数，不分大小写。'),
  factorial: fn('factorial(n)，n 是 0 或正整数。'), gcd: fn('gcd(a, b)，两个正整数的最大公约数。'),
  'second max': fn('secondLargest(array)，返回第二大的不同的值。'),
  rotate: fn('rotate(array, k)，返回向右移动 k 位的副本，不修改原数组。'),
  brackets: fn('isBalanced(s)，判断 ()、[]、{} 是否正确配对。'),
  difference: fn('difference(a, b)，返回在 a 中但不在 b 中的元素。'),
  camelCase: fn("toCamelCase(s)，把 'my-name_of variable' 转成 'myNameOfVariable'。"),
  truncate: fn("truncate(s, n)，如果 s 最多 n 个字符就原样返回，否则返回前 n 个字符加上 '...'。"),
  'leap year': fn('isLeapYear(year)，判断是不是闰年。'), median: fn('median(numbers)，求中位数，不修改传入的数组。'),
  mode: fn('mostFrequent(array)，返回出现次数最多的值。'),
  depth: fn('depth(object)，返回对象嵌套的层数，扁平对象算 1 层。'),
  pick: fn('pick(object, keys)，返回一个新对象，只包含指定的且原对象里存在的键。'),
  intersection: fn('intersection(a, b)，两个数组里都有的值，不重复。'),
  binary: fn('toBinary(n)，把非负整数转成二进制字符串。'),
  'reverse words': fn('reverseWords(sentence)，把单词顺序倒过来，多个空格合并成一个。'),
  zip: fn('zip(a, b)，返回配对数组，长度以较短的为准。'),
  memoize: fn('memoize(fn)，返回带缓存的版本：同一个参数只计算一次。'),
  'cart total': 'cart.js 里有数量时总价算错了。请修复。', rename: '把这个文件夹里所有的 calc 函数改名为 computeTotal。',
  divide: '让 math.js 里的 divide 在除以零时抛出错误。', stock: 'stock.js 里库存为 0 的商品显示为有货。请修复。',
  age: 'age.js 里，今年生日还没到的时候年龄算错了。请修复。', async: 'load.js 里的函数总是返回空数组。请修复。',
  currency: "在 price.js 里给 format 加一个货币参数，默认值是 '€'。", refactor: '在 math.js 里加一个求平均值的函数 average，并在 report.js 里用它代替手动计算。',
  config: '在 config.json 里把端口改成 8080 并开启 debug 模式。', copy: 'list.js 里的 add 会修改原列表。改成返回一个副本。',
};

// Did the AI answer in Chinese? (null: code only, nothing to judge)
function inChinese(answer) {
  const text = (answer || '').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
  if ((text.match(/\p{L}/gu) || []).length < 3) return null;
  return /\p{Script=Han}/u.test(text);
}

async function main() {
  const jobs = [];
  const missing = TASKS.filter(t => !PROMPTS[t.name]).map(t => t.name);
  if (missing.length || Object.keys(PROMPTS).length !== TASKS.length) throw new Error('prompts do not match tasks: ' + missing);
  for (let i = 0; i < Number(process.argv[2] || 2); i++) {
    for (const task of TASKS) for (const s of [false, true]) jobs.push(() => run({ ...task, prompt: PROMPTS[task.name] }, s));
  }
  const results = await pool(jobs);
  fs.writeFileSync(path.join(__dirname, 'results-chinese.json'), JSON.stringify(results, null, 1));
  const good = results.filter(r => !r.error);
  console.log(`${good.length}/${results.length} calls OK`);
  for (const type of ['question', 'code', 'files']) line(type, good.filter(r => r.type === type));
  line('TOTAL', good);
  for (const s of [false, true]) {
    const judged = good.filter(r => r.withSkill === s && inChinese(r.answer) !== null);
    console.log(`Answered in Chinese ${s ? 'with' : 'without'}: ${judged.filter(r => inChinese(r.answer)).length}/${judged.length}`);
  }
  console.log('Failures:', good.filter(r => r.ok === false).map(r => `${r.task} (${r.withSkill ? 'with' : 'without'})`).join(', ') || 'none');
}
main();
