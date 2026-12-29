<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <b>Français</b> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>Moins de tokens, en parlant comme un simple humain.</b><br>
  Réponses courtes, zéro blabla, code intact.<br>
  Pour Claude, Codex, ChatGPT et toute IA qui accepte des consignes.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/tokens_de_sortie-%E2%88%9259%25-FF6B35" alt="59 % de tokens de sortie en moins">
  <img src="https://img.shields.io/badge/co%C3%BBt_estim%C3%A9-%E2%88%9224%25-2EA043" alt="Coût estimé réduit de 24 %">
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

#### ❌ Sans SimpleMan (1002 tokens)

> Une **API REST** est une façon standardisée pour deux programmes de communiquer entre eux via le web, en utilisant le protocole HTTP.
>
> - **API** (*Application Programming Interface*) : un « contrat » qui définit ce qu'un programme peut demander à un autre, et ce qu'il recevra en retour.
> - **REST** (*Representational State Transfer*) : un style d'architecture, c'est-à-dire un ensemble de principes pour concevoir ce contrat.
>
> **Une analogie :** au restaurant, vous (le client) ne rentrez pas en cuisine. Vous passez commande au serveur (l'API), qui la transmet à la cuisine (le serveur informatique) et vous rapporte le plat (la réponse).
>
> ## Les ressources et les verbes
>
> Tout est une **ressource** (utilisateur, produit, commande…) identifiée par une URL. On agit dessus avec des méthodes HTTP :
>
> | Méthode | Action | Exemple |
> |---|---|---|
> | `GET` | Lire | `GET /livres/42` : obtenir le livre 42 |
> | `POST` | Créer | `POST /livres` : ajouter un livre |
> | `PUT` | Remplacer | `PUT /livres/42` : remplacer le livre 42 |
> | `PATCH` | Modifier en partie | `PATCH /livres/42` : changer son prix |
> | `DELETE` | Supprimer | `DELETE /livres/42` : le supprimer |
>
> ## Un exemple
>
> Requête :
> ```http
> GET /livres/42 HTTP/1.1
> Host: api.exemple.com
> ```
>
> Réponse, généralement en JSON :
> ```http
> HTTP/1.1 200 OK
> Content-Type: application/json
>
> {
>   "id": 42,
>   "titre": "Le Petit Prince",
>   "auteur": "Antoine de Saint-Exupéry"
> }
> ```
>
> Le **code de statut** indique le résultat : `200` (succès), `201` (créé), `404` (introuvable), `401` (non authentifié), `500` (erreur du serveur).
>
> ## Les principes clés
>
> - **Client-serveur** : l'interface et les données sont séparées et peuvent évoluer indépendamment.
> - **Sans état** (*stateless*) : chaque requête contient tout ce qu'il faut pour être comprise, par exemple le jeton d'authentification.
> - **Interface uniforme** : les mêmes conventions s'appliquent à toutes les ressources.
> - **Mise en cache** : les réponses indiquent si elles peuvent être réutilisées.
> - **Système en couches** : des intermédiaires (proxy, répartiteur de charge) peuvent s'intercaler sans que le client le sache.
>
> ## Pourquoi c'est si répandu ?
>
> REST est simple, repose sur les standards du web et fonctionne avec n'importe quel langage. Une application mobile, un site web et un script Python peuvent ainsi utiliser la même API.

#### ✅ Avec SimpleMan (159 tokens)

> Une façon pour deux programmes de se parler via le web (HTTP). Chaque chose a une adresse, genre `/users/42`, et tu dis quoi en faire : `GET` pour lire, `POST` pour créer, `PUT`/`PATCH` pour modifier, `DELETE` pour supprimer. La réponse arrive souvent en JSON.
>
> Le serveur retient pas la conversation : chaque requête doit contenir tout ce qu'il faut.

---

### « Pourquoi mon site web est lent à charger ? »

#### ❌ Sans SimpleMan (749 tokens)

> Je ne peux pas le dire sans voir le site : je n'ai pas son adresse et je n'ai ici aucun outil pour le tester ou lire son code. Voici comment trouver la cause.
>
> **Mesurer d'abord**
> - Passez l'URL dans [PageSpeed Insights](https://pagespeed.web.dev/).
> - Dans Chrome, ouvrez F12 → onglet **Réseau**, cochez « Désactiver le cache », puis rechargez. Triez par taille et par durée.
>
> **Causes fréquentes**
>
> | Ce que vous observez | Cause probable | Solution |
> |---|---|---|
> | Première requête lente (TTFB supérieur à environ 0,8 s) | Serveur, base de données ou hébergement | Mise en cache, optimisation des requêtes SQL, meilleur hébergeur |
> | Images de plusieurs centaines de Ko ou de plusieurs Mo | Images non optimisées | Redimensionner, convertir en WebP ou AVIF, `loading="lazy"` pour celles hors écran |
> | Gros fichiers JS ou CSS | Code trop lourd ou bloquant l'affichage | Minifier, ajouter `defer` aux scripts, retirer l'inutile |
> | Beaucoup de requêtes vers d'autres domaines | Publicités, statistiques, widgets, polices | Supprimer ou différer |
> | Fichiers retéléchargés à chaque visite | Cache navigateur mal réglé | En-têtes `Cache-Control` |
> | Lent seulement loin du serveur | Distance géographique | CDN |
> | Transferts sans `content-encoding` | Pas de compression | Activer Brotli ou gzip |
>
> **Pour un diagnostic précis**, envoyez-moi :
> 1. les résultats de PageSpeed (texte copié ou capture d'écran) ;
> 2. la technologie utilisée (WordPress, React, PHP, etc.) et l'hébergeur ;
> 3. si la lenteur est permanente ou seulement à certains moments, et sur quelles pages.

#### ✅ Avec SimpleMan (92 tokens)

> Souvent les images, trop lourdes. À compresser. Sinon, envoie l'adresse du site ou un rapport PageSpeed Insights.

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
- **[`simpleman.txt`](prompt/simpleman.txt)** pour tout le reste : un texte à copier-coller (environ 1 200 caractères, en anglais).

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
| Questions (15) | 567 | 109 | **81 %** | **47 %** |  |
| Écrire une fonction (40) | 350 | 145 | **59 %** | **22 %** | 79/80 → 80/80 |
| Modifier des fichiers (10) | 513 | 393 | **23 %** | **4 %** | 20/20 → 20/20 |
| **Total** | **425** | **175** | **59 %** | **24 %** | **99/100 → 100/100** |

La réponse est plus courte avec SimpleMan sur les **65 tâches sur 65**. Selon la tâche, le gain va de 8 % à 91 %. Toutes les réponses avec du texte étaient en français.

Le seul échec est sans le skill : la tâche disait « entier positif » et notre vérification essaie aussi 0.


### Comparé à caveman

Les mêmes 65 tâches, en anglais, 2 essais chacune, avec quatre consignes : aucune, les deux mots « Be concise. » (sois concis), [caveman](https://github.com/JuliusBrussee/caveman) (son `skills/caveman/SKILL.md`, version `2178ed64`) et SimpleMan. 520 appels.

| Consigne | Tokens par réponse | Tokens économisés | Argent économisé | Code qui marche |
|---|---|---|---|---|
| Aucune | 329 | | | 100/100 |
| « Be concise. » | 307 | 7 % | 2 % | 100/100 |
| caveman | 260 | 21 % | 4 % | 100/100 |
| **SimpleMan** | **157** | **52 %** | **20 %** | **100/100** |

Tokens économisés par type de tâche :

| Type de tâche | « Be concise. » | caveman | SimpleMan |
|---|---|---|---|
| Questions | 9 % | 33 % | 83 % |
| Écrire une fonction | 6 % | 21 % | 50 % |
| Modifier des fichiers | 4 % | 4 % | 17 % |

**Les réponses de SimpleMan sont moins détaillées.** C'est une bonne partie de l'écart. caveman raccourcit les phrases et cherche à garder toutes les informations techniques ; SimpleMan laisse aussi tomber celles qu'il juge secondaires. Un exemple, « What is npm? » (c'est quoi npm ?) :

**caveman** (179 tokens)

> npm is the default package manager for Node.js (JavaScript). It does three things:
>
> - **Installs libraries:** `npm install express` downloads the package and its dependencies into `node_modules`, and records it in `package.json`.
> - **Runs project scripts:** `npm run build` or `npm test` runs commands defined in `package.json`.
> - **Hosts the registry:** the public online store where packages are published (`npm publish`).
>
> It ships with Node.js, so installing Node gives you npm. Alternatives: `yarn`, `pnpm`.

**SimpleMan** (36 tokens)

> Node's package manager. Downloads and manages JavaScript libraries your project uses, like an app store for code.

Comment lire ces chiffres :

- Ces tâches sont les nôtres et ont servi à mettre SimpleMan au point : ça l'avantage.
- Les tests de code vérifient que le code marche, pas qu'une explication est complète.
- Seule la façon de parler de caveman a été testée, pas ses outils qui réduisent ce que l'IA lit. En anglais et avec Claude Code uniquement.
- C'est une autre série d'essais, d'où un léger écart avec nos chiffres en anglais (52 % de tokens ici).

### Une conversation de 12 messages (en anglais)

Questions, code, fichiers et git à la suite, skill lancé avec `/simpleman`. 3 conversations avec, 3 sans.

| | Sans | Avec | Tokens économisés | Argent économisé |
|---|---|---|---|---|
| Messages 1 à 6 | 2219 | 987 | 56 % | |
| Messages 7 à 12 | 2009 | 842 | 58 % | |
| **Total** | **4227** | **1829** | **57 %** | **35 %** (0,079 $ → 0,052 $) |

Le style tient jusqu'au bout : pas de retour au blabla dans la deuxième moitié.

### Avec Codex (en anglais)

3 questions, 2 essais chacune, modèle `gpt-5.6-luna`. Total des tokens de sortie.

| | Tokens | Tokens économisés |
|---|---|---|
| Sans | 1835 | |
| Avec le texte (`AGENTS.md`) | 860 | **53 %** |
| Avec le skill (`$simpleman`) | 1074 | **41 %** |

### Les limites de ces chiffres

- **Lis la réponse en entier avant de lancer quoi que ce soit.** Avec Codex et le texte collé, l'avertissement de perte de données est arrivé après la commande les deux fois. Avec le skill, il était avant.
- **Rarement, la réponse arrive dans la mauvaise langue.** Une question en chinois sur 93 réponses avec du texte a reçu une réponse en français avec SimpleMan ; sans lui, une sur 130 en a reçu une en coréen. Aucune erreur en français ni en anglais, ni dans les 12 réponses de Codex.
- **Sur les modifications de fichiers, le gain est faible.** Ce que l'IA écrit dans ton fichier ne se raccourcit pas.
- **L'argent baisse moins que les tokens.** Le skill ajoute environ 1 100 tokens en entrée à chaque appel.
- **Ce sont des tâches courtes, écrites par nous.** Le total dépend du mélange : surtout des questions, le gain monte ; surtout des fichiers, il baisse. Au-delà de 12 messages, rien n'a été mesuré.
- **Pas de note de code pour la conversation.** La tâche ne nomme pas le champ de la quantité : une supposition raisonnable (`qty`) fait échouer notre vérification.

### Refaire les tests

Il te faut Node, et `claude` ou `codex` connecté. Ces commandes consomment ton quota.

```bash
node bench/french.js 2    # 65 tâches en français
node bench/bench.js 2     # les mêmes en anglais
node bench/chinese.js 2   # et en chinois
node bench/session.js 3   # la longue conversation
node bench/codex.js 2     # avec Codex
node bench/compare.js 2   # face à caveman (télécharge son skill)
```

## Questions fréquentes

**Ça rend l'IA moins bonne ?**
Sur le code testé, non : en français 100 vérifications réussies sur 100, en anglais 100 sur 100. Par contre les réponses aux questions contiennent moins de détails. C'est le principe.

**Le skill est en anglais, il répond en français ?**
Oui. Il demande à l'IA de répondre dans ta langue. Mesuré en français, en [anglais](README.md) et en [chinois](README.zh.md).

**C'est mieux que caveman ?**
Ses réponses sont plus courtes : dans [notre comparaison](#comparé-à-caveman) il économise plus de tokens, en partie parce qu'il donne moins de détails. Si tu veux toutes les informations techniques en peu de mots, caveman en garde plus.

**L'IA va écrire mes commits comme ça ?**
Non. Code, commentaires, commits, documents et mails restent écrits normalement, sauf si tu demandes.

## Contribuer

Une réponse trop longue, ou tellement courte qu'on comprend plus rien ? [Ouvre une issue](https://github.com/Nomnul/simpleman/issues) avec ta question et la réponse obtenue. Les pull requests sur [`SKILL.md`](skills/simpleman/SKILL.md) sont bienvenues.

## Crédits et licence

Idée inspirée de [caveman](https://github.com/JuliusBrussee/caveman) par Julius Brussee. Projet non affilié, texte écrit de zéro.

[MIT](LICENSE). Prends, modifie, partage.
