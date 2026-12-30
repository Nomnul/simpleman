<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>Français</b> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>Moins de tokens, en parlant comme un simple humain.</b><br>
  Réponses courtes, zéro blabla, code intact.<br>
  Pour Claude, Codex, ChatGPT et toute IA qui accepte des consignes.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/tokens_de_sortie-%E2%88%9260%25-FF6B35" alt="60 % de tokens de sortie en moins">
  <img src="https://img.shields.io/badge/co%C3%BBt_estim%C3%A9-%E2%88%9229%25-2EA043" alt="Coût estimé réduit de 29 %">
  <img src="https://img.shields.io/badge/code_v%C3%A9rifi%C3%A9-100%2F100-111111" alt="100 vérifications de code réussies sur 100">
  <img src="https://img.shields.io/badge/licence-MIT-111111" alt="Licence MIT">
</p>

<p align="center">
  <a href="#avant--après">Avant / après</a> ·
  <a href="#installation">Installation</a> ·
  <a href="#les-autres-ia">Autres IA</a> ·
  <a href="#utilisation">Utilisation</a> ·
  <a href="#résultats">Résultats</a> ·
  <a href="#questions-fréquentes">FAQ</a>
</p>

---

## Le problème

Tu poses une question simple. Tu reçois une intro polie, trois titres, un tableau, des options que t'as pas demandées et une offre d'aide à la fin. Tu lis tout ça, et tu le paies en tokens.

[caveman](https://github.com/JuliusBrussee/caveman) a réglé ça en faisant parler l'IA comme un homme des cavernes. SimpleMan garde l'idée, avec un autre style : **un mec d'aujourd'hui qui connaît le sujet et répond vite par message.** Tu économises, et ça reste agréable à lire.

## Avant / après

Vraies réponses tirées de nos tests, copiées en entier.

### « Explique-moi ce qu'est une API REST. »

#### ❌ Sans SimpleMan (857 tokens)

> Une **API REST** est un moyen pour deux programmes de communiquer à travers le web, en suivant des conventions simples.
>
> **Les mots**
> - **API** (interface de programmation) : un contrat qui dit « voici ce que tu peux me demander, et voici ce que je te répondrai ».
> - **REST** (*Representational State Transfer*) : un style d'architecture, décrit par Roy Fielding en 2000, qui s'appuie généralement sur le protocole HTTP.
>
> **L'idée centrale : des ressources et des verbes**
>
> Chaque chose manipulable (un utilisateur, un article, une commande) est une **ressource**, identifiée par une URL. On agit dessus avec les méthodes HTTP :
>
> | Méthode | Action | Exemple |
> |---|---|---|
> | `GET` | lire | `GET /livres/42` |
> | `POST` | créer | `POST /livres` |
> | `PUT` | remplacer | `PUT /livres/42` |
> | `PATCH` | modifier en partie | `PATCH /livres/42` |
> | `DELETE` | supprimer | `DELETE /livres/42` |
>
> **Un exemple**
>
> Requête :
> ```http
> GET /livres/42 HTTP/1.1
> Host: api.exemple.com
> ```
>
> Réponse :
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> { "id": 42, "titre": "Le Petit Prince", "auteur": "Saint-Exupéry" }
> ```
>
> Le code de statut indique le résultat : `200` (succès), `201` (créé), `404` (introuvable), `401` (non authentifié), `500` (erreur du serveur).
>
> **Les principes importants**
> - **Client-serveur** : l'application qui demande et celle qui répond sont séparées.
> - **Sans état** : chaque requête contient tout le nécessaire ; le serveur ne garde pas de mémoire de la conversation.
> - **Interface uniforme** : les URL et les méthodes s'utilisent de façon cohérente.
> - **Mise en cache** : les réponses indiquent si elles peuvent être réutilisées.
>
> **Une analogie** : au restaurant, vous (le client) ne rentrez pas dans la cuisine (le serveur). Vous passez commande au serveur de salle (l'API) à partir d'un menu précis, et il vous rapporte le plat.
>
> Par exemple, une application météo sur votre téléphone interroge souvent une API REST pour obtenir les prévisions, puis les met en forme à l'écran.

#### ✅ Avec SimpleMan (156 tokens)

> Une façon pour deux programmes de se parler via le web, en HTTP.
>
> Chaque chose a son adresse (`/users/42`), et le verbe dit quoi faire :
>
> - `GET` : lire
> - `POST` : créer
> - `PUT` / `PATCH` : modifier
> - `DELETE` : supprimer
>
> La réponse arrive souvent en JSON. Et le serveur garde pas de session : chaque requête contient tout ce qu'il faut.

---

### « Pourquoi mon site web est lent à charger ? »

#### ❌ Sans SimpleMan (735 tokens)

> Je ne peux pas le dire sans voir le site, et je n'ai aucun moyen de l'analyser d'ici. Voici les causes les plus fréquentes :
>
> 1. **Images trop lourdes** : c'est souvent la première. Redimensionnez-les, convertissez-les en WebP ou AVIF, et ajoutez `loading="lazy"` à celles qui sont hors écran au chargement.
> 2. **Trop de JavaScript ou de CSS** : bibliothèques inutilisées, scripts qui bloquent l'affichage (utilisez `defer`), fichiers non minifiés.
> 3. **Scripts tiers** : publicités, statistiques, chat, vidéos intégrées, polices externes.
> 4. **Serveur lent** : hébergement sous-dimensionné, requêtes à la base de données non optimisées, absence de cache.
> 5. **Pas de compression ni de cache** : activez Brotli ou gzip et définissez des en-têtes `Cache-Control`.
> 6. **Pas de CDN** : utile surtout si vos visiteurs sont loin du serveur.
> 7. **Extensions** (WordPress et similaires) : trop de plugins ou un thème lourd.
>
> **Pour trouver la vraie cause**
> - Testez la page sur [PageSpeed Insights](https://pagespeed.web.dev/).
> - Dans votre navigateur, ouvrez les outils de développement (F12), onglet **Réseau**, cochez « Désactiver le cache » puis rechargez. Repérez les fichiers les plus gros et les plus longs.
> - Si le premier document HTML met plus d'environ 0,8 s à répondre, cherchez plutôt du côté du serveur. Sinon, plutôt du côté des images et des scripts.
>
> Pour un diagnostic précis, envoyez-moi le rapport PageSpeed (texte ou capture d'écran) et indiquez la technologie utilisée (WordPress, React, PHP, etc.) ainsi que l'hébergeur.

#### ✅ Avec SimpleMan (49 tokens)

> Sûrement des images trop lourdes. Compresse-les, puis teste sur PageSpeed Insights pour voir ce qui coince.

> [!NOTE]
> Les réponses longues contiennent plus de détails. SimpleMan donne l'essentiel ; si tu veux le reste, demande-le.

## Installation

### Claude Code, Windows (PowerShell)

```powershell
git clone https://github.com/Nomnul/simpleman
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.claude\skills\"
```

### Claude Code, macOS et Linux

```bash
git clone https://github.com/Nomnul/simpleman
mkdir -p ~/.claude/skills
cp -r simpleman/skills/simpleman ~/.claude/skills/
```

### Sans Git

Télécharge [`simpleman.skill`](https://github.com/Nomnul/simpleman/raw/main/dist/simpleman.skill) et importe-le dans les réglages des skills de Claude.

Ouvre ensuite une **nouvelle session**.

## Les autres IA

Deux fichiers, au choix :

- **[`SKILL.md`](skills/simpleman/SKILL.md)** pour les outils qui gèrent les skills.
- **[`simpleman.txt`](prompt/simpleman.txt)** pour tout le reste : un texte à copier-coller (environ 1 300 caractères, en anglais).

| IA | Quoi faire | Vérifié |
|---|---|---|
| Claude Code | Skill dans `~/.claude/skills/`, puis `/simpleman` | ✅ testé |
| Codex | Skill dans `~/.agents/skills/`, puis `$simpleman`. Ou le texte dans `~/.codex/AGENTS.md` | ✅ testé |
| GitHub Copilot | Skill dans `~/.copilot/skills/` ou `~/.agents/skills/`, puis `/simpleman` | D'après la doc |
| Gemini CLI | Skill dans `~/.gemini/skills/` ou `~/.agents/skills/` | D'après la doc |
| ChatGPT | Le texte dans Paramètres → Personnalisation → instructions personnalisées | Pas testé |
| Gemini, Mistral, Cursor et les autres | Le texte dans les instructions personnalisées ou les règles | Pas testé |

Pour Codex, Copilot et Gemini CLI, après le `git clone` :

```bash
mkdir -p ~/.agents/skills
cp -r simpleman/skills/simpleman ~/.agents/skills/
```

```powershell
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.agents\skills\"
```

## Utilisation

| Tu tapes | Ce que ça fait |
|---|---|
| `/simpleman` | Court, comme à l'oral. Le mode par défaut |
| `/simpleman pro` | Court, sans argot. Pour le boulot |
| `/simpleman cash` | Mots-clés seulement. Le plus économe |
| `stop simpleman` | Retour à la normale |

Il peut aussi se déclencher quand tu écris « réponds court », « trop long » ou « parle simple ».

### Les trois niveaux sur la même question

« Pourquoi mon site est lent ? »

| Niveau | Réponse type |
|---|---|
| `pro` | Vos images sont trop lourdes. Compressez-les. |
| `normal` | Sûrement tes images, trop lourdes. Compresse-les. |
| `cash` | Images trop lourdes ? Compresse. |

## Ce qu'il coupe, ce qu'il garde

| Il coupe | Il garde |
|---|---|
| Politesses et compliments | Code, commandes, noms de fichiers, chiffres |
| Répétition de ta question | Messages d'erreur, mot pour mot |
| Annonces et résumés | Les vrais doutes (« pas testé ») |
| Options et exemples non demandés | Les détails qui changent ce que tu dois faire |
| Commentaires entre deux actions | Les avertissements avant une action risquée |
| Fichiers réaffichés en entier | L'écriture normale dans tes documents et commits |

Et il sait rallonger : risque de perdre des données, étapes à suivre dans l'ordre, ou si tu dis que t'as pas compris.

## Résultats

Sauf mention contraire : Claude Sonnet 5.6 dans Claude Code. « Argent économisé » : coût estimé au tarif de l'API ; avec un abonnement, ta facture ne change pas.

### Questions en français : 65 tâches, avec et sans

260 appels, 2 essais par tâche. Tokens de sortie, en moyenne.

| Type de tâche | Sans | Avec | Tokens économisés | Argent économisé | Code qui marche (sans → avec) |
|---|---|---|---|---|---|
| Questions (15) | 569 | 109 | **81 %** | **49 %** |  |
| Écrire une fonction (40) | 341 | 138 | **60 %** | **28 %** | 80/80 → 80/80 |
| Modifier des fichiers (10) | 490 | 376 | **23 %** | **8 %** | 20/20 → 20/20 |
| **Total** | **417** | **168** | **60 %** | **29 %** | **100/100 → 100/100** |

La réponse est plus courte avec SimpleMan sur les **65 tâches sur 65**. Selon la tâche, le gain va de 9 % à 94 %. Toutes les réponses avec du texte étaient en français.


### Comparé aux autres skills

Les mêmes 65 tâches, en anglais, 2 essais chacune : sans consigne, avec les deux mots « Be concise. » (sois concis), avec caveman, cinq skills ou textes qui en sont dérivés, et SimpleMan. Chaque nom renvoie à la version exacte testée. 1170 appels, classés par tokens économisés.

| Consigne | Tokens par réponse | Tokens économisés | Argent économisé | Code qui marche |
|---|---|---|---|---|
| Aucune | 331 | | | 100/100 |
| **SimpleMan** | **146** | **56 %** | **25 %** | **100/100** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 159 | 52 % | 24 % | 100/100 |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 198 | 40 % | 18 % | 100/100 |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 227 | 31 % | 12 % | 100/100 |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 263 | 21 % | 7 % | 100/100 |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 286 | 14 % | 6 % | 100/100 |
| "Be concise." | 303 | 8 % | -3 % | 100/100 |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 324 | 2 % | 0 % | 100/100 |

Tokens économisés par type de tâche :

| Consigne | Questions | Écrire une fonction | Modifier des fichiers |
|---|---|---|---|
| **SimpleMan** | **83 %** | **56 %** | **19 %** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 81 % | 49 % | 20 % |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 64 % | 38 % | 15 % |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 34 % | 37 % | 15 % |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 34 % | 19 % | 8 % |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 22 % | 11 % | 9 % |
| "Be concise." | 13 % | 7 % | 7 % |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 23 % | -13 % | 8 % |

**laconic est tout près.** L'écart avec SimpleMan est petit : 56 % contre 52 % de tokens, 25 % contre 24 % d'argent.

**Les réponses les plus courtes sont aussi les moins détaillées.** caveman raccourcit les phrases et cherche à garder toutes les informations techniques ; SimpleMan laisse aussi tomber celles qu'il juge secondaires. Un exemple, « What is npm? » (c'est quoi npm ?) :

**caveman** (146 tokens)

> npm is the package manager for Node.js. The name also refers to the online registry it downloads JavaScript packages from, and it comes bundled with Node.
>
> Common commands:
>
> - `npm init`: create `package.json`, which lists your project's dependencies and scripts
> - `npm install <name>`: add a package to `node_modules`
> - `npm install`: install everything listed in `package.json`
> - `npm run <script>`: run a script defined in `package.json`

**SimpleMan** (28 tokens)

> Node's package manager. Installs JavaScript libraries and runs project scripts.

Comment lire ces chiffres :

- Ces tâches sont les nôtres et ont servi à améliorer SimpleMan, y compris après lecture des autres skills : ça l'avantage.
- Les tests de code vérifient que le code marche, pas qu'une explication est complète.
- Seule la façon de parler a été testée, pas les outils que certains projets ajoutent pour réduire ce que l'IA lit. En anglais et avec Claude Code uniquement.
- megacave n'y est pas : il répond en chinois classique.

### Une conversation de 12 messages (en anglais)

Questions, code, fichiers et git à la suite, skill lancé avec `/simpleman`. 3 conversations avec, 3 sans.

| | Sans | Avec | Tokens économisés | Argent économisé |
|---|---|---|---|---|
| Messages 1 à 6 | 2198 | 910 | 59 % | |
| Messages 7 à 12 | 1981 | 778 | 61 % | |
| **Total** | **4179** | **1688** | **60 %** | **36 %** (0,086 $ → 0,055 $) |

Le style tient jusqu'au bout : pas de retour au blabla dans la deuxième moitié.

### Avec Codex (en anglais)

3 questions, 2 essais chacune, modèle `gpt-5.6-luna`. Total des tokens de sortie.

| | Tokens | Tokens économisés |
|---|---|---|
| Sans | 1887 | |
| Avec le texte (`AGENTS.md`) | 960 | **49 %** |
| Avec le skill (`$simpleman`) | 1200 | **36 %** |

### Les limites de ces chiffres

- **Lis la réponse en entier avant de lancer quoi que ce soit.** Avec Codex et le texte collé, l'avertissement de perte de données est arrivé après la commande une fois sur 2. Avec le skill, il était avant.
- **Parfois la réponse arrive dans la mauvaise langue.** Avec SimpleMan, 2 réponses en chinois sur 62 avec du texte sont arrivées en français (les deux sur la question npm) ; sans lui, une sur 130 est arrivée en coréen. Avec Codex et le texte collé, 1 réponse sur les 12 de Codex est arrivée en français. Aucune erreur en français ni en anglais avec Claude. Le français vient sans doute des réglages de notre machine de test.
- **Sur les modifications de fichiers, le gain est faible.** Ce que l'IA écrit dans ton fichier ne se raccourcit pas.
- **L'argent baisse moins que les tokens.** Le skill ajoute environ 1 100 tokens en entrée à chaque appel.
- **Ce sont des tâches courtes, écrites par nous.** Le total dépend du mélange : surtout des questions, le gain monte ; surtout des fichiers, il baisse. Au-delà de 12 messages, rien n'a été mesuré.
- **La conversation n'a qu'une vérification de code**, à la fin : réussie 3 fois sur 3, avec et sans.

### Refaire les tests

Il te faut Node, et `claude` ou `codex` connecté. Ces commandes consomment ton quota.

```bash
node bench/french.js 2    # 65 tâches en français
node bench/bench.js 2     # les mêmes en anglais
node bench/chinese.js 2   # et en chinois
node bench/session.js 3   # la longue conversation
node bench/codex.js 2     # avec Codex
node bench/compare.js 2   # face aux autres skills (les télécharge)
```

## Questions fréquentes

**Ça rend l'IA moins bonne ?**
Sur le code testé, non : en français 100 vérifications réussies sur 100, en anglais 100 sur 100. Par contre les réponses aux questions contiennent moins de détails. C'est le principe.

**Le skill est en anglais, il répond en français ?**
Oui. Il demande à l'IA de répondre dans ta langue. Mesuré en français, en [anglais](README.md) et en [chinois](README.zh.md).

**C'est mieux que caveman ?**
Ses réponses sont plus courtes : dans [notre comparaison](#comparé-aux-autres-skills) il économise plus de tokens, en partie parce qu'il donne moins de détails. Si tu veux toutes les informations techniques en peu de mots, caveman en garde plus.

**L'IA va écrire mes commits comme ça ?**
Non. Code, commentaires, commits, documents et mails restent écrits normalement, sauf si tu demandes.

## Contribuer

Une réponse trop longue, ou tellement courte qu'on comprend plus rien ? [Ouvre une issue](https://github.com/Nomnul/simpleman/issues) avec ta question et la réponse obtenue. Les pull requests sur [`SKILL.md`](skills/simpleman/SKILL.md) sont bienvenues.

## Crédits et licence

Idée inspirée de [caveman](https://github.com/JuliusBrussee/caveman) par Julius Brussee. Projet non affilié, texte écrit de zéro.

[MIT](LICENSE). Prends, modifie, partage.
