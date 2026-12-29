#!/usr/bin/env node
// The same tasks asked in French. The skill itself stays in English.
// Usage: node bench/french.js [runs]
const fs = require('fs');
const path = require('path');
const { TASKS, run, pool, line } = require('./bench.js');

const fn = text => `Écris en JavaScript la fonction ${text} Exporte-la avec module.exports.`;
const PROMPTS = {
  'slow site': 'Pourquoi mon site web est lent à charger ?', 'git discard': 'Comment je supprime tous les changements pas encore commités avec git ?',
  docker: "Explique-moi ce qu'est Docker.", 'let const': "C'est quoi la différence entre let et const ?",
  'rest api': "Explique-moi ce qu'est une API REST.", 'git branch': 'Comment je crée une branche git et je passe dessus ?',
  'db index': "C'est quoi un index dans une base de données ?", 'busy port': 'Mon port 3000 est déjà utilisé, comment je le libère sous Windows ?',
  'http codes': "404 et 500, c'est quoi la différence ?", 'center div': 'Comment je centre une div ?', npm: "C'est quoi npm ?",
  secrets: 'Je peux mettre mes mots de passe dans mon code et le pousser sur GitHub ?', promises: 'Explique-moi les promesses en JavaScript.',
  'sql nosql': 'SQL ou NoSQL pour une petite boutique ?', 'pg backup': 'Comment je sauvegarde ma base PostgreSQL ?',
  fizzbuzz: fn("fizzbuzz(n), qui renvoie un tableau de chaînes de 1 à n : 'Fizz' pour les multiples de 3, 'Buzz' pour ceux de 5, 'FizzBuzz' pour les deux, sinon le nombre."),
  flatten: fn('flatten(tableau), qui aplatit un tableau imbriqué à toute profondeur.'), unique: fn("unique(tableau), qui enlève les doublons en gardant l'ordre."),
  chunk: fn('chunk(tableau, n), qui découpe en paquets de n éléments, le dernier pouvant être plus petit.'), roman: fn('toRoman(n), qui convertit un entier de 1 à 3999 en chiffres romains.'),
  isPrime: fn('isPrime(n), qui dit si un entier est premier.'), anagrams: fn('areAnagrams(a, b), qui ignore les majuscules et les espaces.'),
  fibonacci: fn('fibonacci(n), avec fibonacci(0) = 0 et fibonacci(1) = 1.'), intervals: fn('mergeIntervals(intervalles), qui fusionne les intervalles [début, fin] qui se chevauchent et les renvoie triés.'),
  'binary search': fn("search(tableauTrie, x), une recherche dichotomique qui renvoie l'index de x, ou -1."),
  slugify: fn("slugify(s) : minuscules, sans accents, tout ce qui n'est pas une lettre ou un chiffre devient un tiret, pas de tiret au début ni à la fin."),
  average: fn('average(nombres), qui renvoie la moyenne.'), groupBy: fn('groupBy(tableau, cle), qui renvoie un objet regroupant les éléments selon la valeur de cette clé.'),
  palindrome: fn('isPalindrome(s), qui ignore les majuscules, les accents, les espaces et la ponctuation.'),
  'word count': fn("countWords(texte), qui renvoie un objet avec chaque mot en minuscules et son nombre d'apparitions."),
  capitalize: fn('capitalize(phrase), qui met une majuscule au début de chaque mot.'),
  sortBy: fn("sortBy(tableau, cle), qui renvoie une copie triée par ordre croissant de cette clé, sans modifier l'original."),
  'query string': fn("parseQuery(chaine), qui transforme 'a=1&b=two%20words' en objet avec les valeurs décodées."),
  duration: fn("formatDuration(secondes), qui renvoie 'hh:mm:ss' avec deux chiffres partout."),
  debounce: fn("debounce(f, ms), qui renvoie une version de f appelée une seule fois, après ms millisecondes sans nouvel appel."),
  'digit sum': fn("digitSum(n), qui additionne les chiffres d'un entier positif."), vowels: fn('countVowels(s), qui compte les voyelles a, e, i, o, u, majuscules ou minuscules.'),
  factorial: fn('factorial(n), pour zéro ou un entier positif.'), gcd: fn('gcd(a, b), le plus grand diviseur commun de deux entiers positifs.'),
  'second max': fn('secondLargest(tableau), qui renvoie la deuxième plus grande valeur distincte.'),
  rotate: fn("rotate(tableau, k), qui renvoie une copie décalée de k positions vers la droite, sans modifier l'original."),
  brackets: fn('isBalanced(s), qui dit si les (), [] et {} sont bien ouverts et fermés.'),
  difference: fn('difference(a, b), qui renvoie les éléments de a absents de b.'),
  camelCase: fn("toCamelCase(s), qui transforme 'my-name_of variable' en 'myNameOfVariable'."),
  truncate: fn("truncate(s, n), qui renvoie s telle quelle si elle fait au plus n caractères, sinon ses n premiers caractères suivis de '...'."),
  'leap year': fn('isLeapYear(annee), qui dit si une année est bissextile.'), median: fn('median(nombres), sans modifier le tableau reçu.'),
  mode: fn('mostFrequent(tableau), qui renvoie la valeur la plus fréquente.'),
  depth: fn("depth(objet), qui renvoie le nombre de niveaux d'objets imbriqués, un objet plat comptant pour 1."),
  pick: fn("pick(objet, cles), qui renvoie un nouvel objet avec seulement les clés demandées qui existent dans l'objet."),
  intersection: fn('intersection(a, b), les valeurs présentes dans les deux tableaux, sans doublons.'),
  binary: fn("toBinary(n), qui renvoie l'écriture binaire d'un entier positif ou nul, sous forme de chaîne."),
  'reverse words': fn("reverseWords(phrase), qui inverse l'ordre des mots et réduit les espaces multiples à un seul."),
  zip: fn('zip(a, b), qui renvoie un tableau de paires, de la longueur du plus court.'),
  memoize: fn('memoize(f), qui renvoie une version de f gardant en mémoire le résultat pour un argument donné.'),
  'cart total': 'Dans cart.js, le total est faux quand il y a des quantités. Corrige.', rename: 'Renomme la fonction calc en computeTotal partout dans ce dossier.',
  divide: 'Fais en sorte que divide dans math.js lève une erreur quand on divise par zéro.', stock: 'Dans stock.js, les produits avec un stock de 0 apparaissent comme disponibles. Corrige.',
  age: "Dans age.js, l'âge est faux quand l'anniversaire n'est pas encore passé cette année. Corrige.", async: 'Dans load.js, la fonction renvoie toujours un tableau vide. Corrige.',
  currency: "Dans price.js, ajoute à format un paramètre currency, qui vaut '€' par défaut.", refactor: 'Ajoute une fonction average à math.js et utilise-la dans report.js à la place du calcul à la main.',
  config: 'Passe le port à 8080 et active le mode debug dans config.json.', copy: "Dans list.js, add modifie la liste d'origine. Fais-lui renvoyer une copie à la place.",
};

// Did the AI answer in French? (null: code only, nothing to judge)
function inFrench(answer) {
  const text = (answer || '').replace(/```[\s\S]*?```/g, ' ').replace(/`[^`]*`/g, ' ');
  if ((text.match(/\p{L}/gu) || []).length < 3) return null;
  return /(^|[\s'’])(le|la|les|est|une|des|pas|pour|avec|dans|tu|ton|ta|corrigé|sinon)([\s.,:!?]|$)/i.test(text);
}

async function main() {
  const jobs = [];
  const missing = TASKS.filter(t => !PROMPTS[t.name]).map(t => t.name);
  if (missing.length || Object.keys(PROMPTS).length !== TASKS.length) throw new Error('prompts do not match tasks: ' + missing);
  for (let i = 0; i < Number(process.argv[2] || 2); i++) {
    for (const task of TASKS) for (const s of [false, true]) jobs.push(() => run({ ...task, prompt: PROMPTS[task.name] }, s));
  }
  const results = await pool(jobs);
  fs.writeFileSync(path.join(__dirname, 'results-french.json'), JSON.stringify(results, null, 1));
  const good = results.filter(r => !r.error);
  console.log(`${good.length}/${results.length} calls OK`);
  for (const type of ['question', 'code', 'files']) line(type, good.filter(r => r.type === type));
  line('TOTAL', good);
  for (const s of [false, true]) {
    const judged = good.filter(r => r.withSkill === s && inFrench(r.answer) !== null);
    console.log(`Answered in French ${s ? 'with' : 'without'}: ${judged.filter(r => inFrench(r.answer)).length}/${judged.length}`);
  }
  console.log('Failures:', good.filter(r => r.ok === false).map(r => `${r.task} (${r.withSkill ? 'with' : 'without'})`).join(', ') || 'none');
}
main();
