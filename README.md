<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><b>English</b> · <a href="README.fr.md">Français</a> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>Fewer tokens, talking like a plain human.</b><br>
  Short answers, no filler, code untouched.<br>
  For Claude, Codex, ChatGPT and any AI that takes instructions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/output_tokens-%E2%88%9256%25-FF6B35" alt="56 % fewer output tokens">
  <img src="https://img.shields.io/badge/estimated_cost-%E2%88%9225%25-2EA043" alt="25 % lower estimated cost">
  <img src="https://img.shields.io/badge/code_checks-100%2F100-111111" alt="100 code checks passed out of 100">
  <img src="https://img.shields.io/badge/license-MIT-111111" alt="MIT license">
</p>

<p align="center">
  <a href="#before--after">Before / after</a> ·
  <a href="#install">Install</a> ·
  <a href="#other-ais">Other AIs</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#results">Results</a> ·
  <a href="#faq">FAQ</a>
</p>

---

## The problem

You ask a simple question. You get a polite intro, three headings, a table, options you didn't ask for and an offer of help at the end. You read all of it, and you pay for it in tokens.

[caveman](https://github.com/JuliusBrussee/caveman) fixed that by making the AI talk like a caveman. SimpleMan keeps the idea with another voice: **someone of today who knows the subject and answers fast by text.** You save, and it stays pleasant to read.

## Before / after

Real answers from our tests, copied in full.

### "Explain what Docker is."

#### ❌ Without SimpleMan (606 tokens)

> Docker is a tool for packaging an application together with everything it needs to run (code, runtime, libraries, system tools and settings) so it behaves the same on any machine. It addresses the "it works on my machine" problem.
>
> **Core concepts**
>
> - **Image:** a read-only template containing your app and its dependencies.
> - **Container:** a running instance of an image, isolated from other processes. You can start many from one image.
> - **Dockerfile:** a text file of instructions for building an image.
> - **Registry:** a place to store and share images, such as Docker Hub.
> - **Volume:** storage that persists after a container is removed.
>
> **Example**
>
> A Dockerfile for a small Python app:
>
> ```dockerfile
> FROM python:3.13-slim
> WORKDIR /app
> COPY requirements.txt .
> RUN pip install -r requirements.txt
> COPY . .
> CMD ["python", "app.py"]
> ```
>
> Build and run it:
>
> ```powershell
> docker build -t myapp .
> docker run myapp
> ```
>
> **Containers vs. virtual machines**
>
> A virtual machine runs a full guest operating system on virtualized hardware. Containers share the host's kernel and isolate only the processes, so they're usually much smaller, start faster and use less memory. The trade-off is weaker isolation than a VM.
>
> On Windows and macOS, Docker Desktop runs Linux containers inside a lightweight VM (on Windows, typically through WSL 2), since they need a Linux kernel.
>
> **Common uses**
>
> - Giving a team identical development environments
> - Running databases or other services locally without installing them
> - Building and testing in CI pipelines
> - Deploying apps to servers or the cloud, often managed by Kubernetes
>
> **Docker Compose**, a companion tool, lets you define several containers (say a web app and its database) in one YAML file and start them all with `docker compose up`.

#### ✅ With SimpleMan (60 tokens)

> Runs an app in a box with everything it needs, so it behaves the same on any machine. The box is a container: like a light virtual machine, but it shares the host's system, so it starts fast.

---

### "Why is my website slow to load?"

#### ❌ Without SimpleMan (588 tokens)

> I can't tell yet: I haven't seen your site, and I have no tools here to load it or read your files. These are the most common causes:
>
> - **Large images:** photos uploaded at full size, often several MB each.
> - **Too much JavaScript or CSS:** heavy themes, page builders, or unused plugins.
> - **Third-party scripts:** ads, analytics, chat widgets, embedded videos, web fonts.
> - **Slow server response:** cheap or overloaded hosting, slow database queries, no page caching.
> - **No caching, compression or CDN:** visitors download everything each time, possibly from far away.
>
> To find out which applies, open the site in Chrome, press F12, go to the **Network** tab, tick **Disable cache** and reload. Then check:
>
> | What you see | Likely problem |
> |---|---|
> | The first request (the page itself) has a long "Waiting for server response" time, say over 1 second | Server, database or hosting |
> | A few files are very large (sort by **Size**) | Images, video or big scripts |
> | There are hundreds of requests | Plugins or third-party scripts |
> | Files arrive quickly but the page still appears late | Scripts or styles blocking rendering |
>
> You can also run the URL through [PageSpeed Insights](https://pagespeed.web.dev/), which lists specific fixes.
>
> **Send me the PageSpeed results or a screenshot of the Network tab**, and tell me what the site is built with (WordPress, Shopify, React, etc.) and where it's hosted. I can then narrow down the cause and suggest what to fix first. Pasting the page's HTML or your server config also helps.

#### ✅ With SimpleMan (53 tokens)

> Probably images that are too big. Run it through [PageSpeed Insights](https://pagespeed.web.dev) and send me the URL or results for the real cause.

> [!NOTE]
> The long answers hold more detail. SimpleMan gives the essentials; ask if you want the rest.

## Install

### Claude Code, Windows (PowerShell)

```powershell
git clone https://github.com/Nomnul/simpleman
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.claude\skills\"
```

### Claude Code, macOS and Linux

```bash
git clone https://github.com/Nomnul/simpleman
mkdir -p ~/.claude/skills
cp -r simpleman/skills/simpleman ~/.claude/skills/
```

### Without Git

Download [`simpleman.skill`](https://github.com/Nomnul/simpleman/raw/main/dist/simpleman.skill) and import it in Claude's skill settings.

Then open a **new session**.

## Other AIs

Two files, take your pick:

- **[`SKILL.md`](skills/simpleman/SKILL.md)** for tools that handle skills.
- **[`simpleman.txt`](prompt/simpleman.txt)** for everything else: a text to paste (about 1,300 characters).

| AI | What to do | Checked |
|---|---|---|
| Claude Code | Skill in `~/.claude/skills/`, then `/simpleman` | ✅ tested |
| Codex | Skill in `~/.agents/skills/`, then `$simpleman`. Or the text in `~/.codex/AGENTS.md` | ✅ tested |
| GitHub Copilot | Skill in `~/.copilot/skills/` or `~/.agents/skills/`, then `/simpleman` | From the docs |
| Gemini CLI | Skill in `~/.gemini/skills/` or `~/.agents/skills/` | From the docs |
| ChatGPT | The text in Settings → Personalization → custom instructions | Not tested |
| Gemini, Mistral, Cursor and others | The text in custom instructions or rules | Not tested |

For Codex, Copilot and Gemini CLI, after the `git clone`:

```bash
mkdir -p ~/.agents/skills
cp -r simpleman/skills/simpleman ~/.agents/skills/
```

```powershell
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.agents\skills\"
```

## Usage

| You type | What it does |
|---|---|
| `/simpleman` | Short, like talking. The default |
| `/simpleman pro` | Short, no slang. For work |
| `/simpleman cash` | Keywords only. Saves the most |
| `normal mode` or `stop simpleman` | Back to normal |

It can also start when you write "be brief", "too wordy", "less tokens", "no fluff" or "talk like a normal person".

### The three levels on one question

"Why is my site slow?"

| Level | Typical answer |
|---|---|
| `pro` | Your images are too large. Please compress them. |
| `normal` | Probably your images, way too big. Compress 'em. |
| `cash` | Big images? Compress. |

## What it cuts, what it keeps

| It cuts | It keeps |
|---|---|
| Politeness and compliments | Code, commands, file names, numbers |
| Repeating your question | Error messages, word for word |
| Announcements and summaries | Real doubts ("not tested") |
| Options and examples you didn't ask for | Details that change what you should do |
| Commentary between two actions | Warnings before a risky action |
| Whole files shown again | Normal writing in your documents and commits |

And it knows when to take more room: risk of losing data, steps to follow in order, or when you say you didn't get it.

## Results

Unless said otherwise: Claude Sonnet 5.6 in Claude Code, questions asked in English. "Money saved" is the estimated cost at API prices; on a subscription your bill doesn't change.

### 65 tasks, 2 runs each, with and without

260 calls. Average output tokens per run.

| Task type | Without | With | Tokens saved | Money saved | Working code (without → with) |
|---|---|---|---|---|---|
| Questions (15) | 405 | 68 | **83 %** | **46 %** |  |
| Write a function (40) | 258 | 114 | **56 %** | **24 %** | 80/80 → 80/80 |
| Edit files (10) | 464 | 374 | **19 %** | **7 %** | 20/20 → 20/20 |
| **Total** | **324** | **143** | **56 %** | **25 %** | **100/100 → 100/100** |

The answer is shorter with SimpleMan on **65 tasks out of 65**. Depending on the task, the saving goes from 7 % to 91 %.

### Compared with other skills

The same 65 tasks, 2 runs each: no instruction, the two words "Be concise.", caveman, five skills or prompts derived from it, and SimpleMan. Each name links to the exact version tested. 1170 calls, sorted by tokens saved.

| Instruction | Tokens per answer | Tokens saved | Money saved | Working code |
|---|---|---|---|---|
| None | 331 | | | 100/100 |
| **SimpleMan** | **146** | **56 %** | **25 %** | **100/100** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 159 | 52 % | 24 % | 100/100 |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 198 | 40 % | 18 % | 100/100 |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 227 | 31 % | 12 % | 100/100 |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 263 | 21 % | 7 % | 100/100 |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 286 | 14 % | 6 % | 100/100 |
| "Be concise." | 303 | 8 % | -3 % | 100/100 |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 324 | 2 % | 0 % | 100/100 |

Tokens saved by task type:

| Instruction | Questions | Write a function | Edit files |
|---|---|---|---|
| **SimpleMan** | **83 %** | **56 %** | **19 %** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 81 % | 49 % | 20 % |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 64 % | 38 % | 15 % |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 34 % | 37 % | 15 % |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 34 % | 19 % | 8 % |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 22 % | 11 % | 9 % |
| "Be concise." | 13 % | 7 % | 7 % |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 23 % | -13 % | 8 % |

**laconic comes close.** The gap with SimpleMan is small: 56 % against 52 % of tokens, 25 % against 24 % of money.

**The shortest answers are also the least detailed.** caveman trims the wording and tries to keep every technical fact; SimpleMan also drops facts it judges secondary. One example, "What is npm?":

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

How to read this:

- We wrote these tasks and used them while improving SimpleMan, including after reading the other skills. That favours it.
- The code checks verify that code works, not that an explanation is complete.
- Only the talking style was tested, not the extra tools some projects ship to reduce what the AI reads. English and Claude Code only.
- megacave is left out: it answers in Classical Chinese.

### A 12-message conversation

Questions, code, files and git in a row, skill started with `/simpleman`. 3 conversations with, 3 without.

| | Without | With | Tokens saved | Money saved |
|---|---|---|---|---|
| Messages 1 to 6 | 2198 | 910 | 59 % | |
| Messages 7 to 12 | 1981 | 778 | 61 % | |
| **Total** | **4179** | **1688** | **60 %** | **36 %** |

The style holds to the end: the filler doesn't come back in the second half.

### With Codex

3 questions, 2 runs each, model `gpt-5.6-luna`. Total output tokens.

| | Tokens | Tokens saved |
|---|---|---|
| Without | 1887 | |
| With the text (`AGENTS.md`) | 960 | **49 %** |
| With the skill (`$simpleman`) | 1200 | **36 %** |

### What these numbers don't say

- **Read the whole answer before running anything.** With Codex and the pasted text, the data-loss warning came after the command in one run out of 2. With the skill it came first.
- **Sometimes the answer comes back in the wrong language.** With SimpleMan, 2 Chinese answers out of 62 with text came in French (both on the npm question); without it, 1 out of 130 came in Korean. With Codex and the pasted text, 1 answer out of 12 Codex answers came in French. No mistake in English or French with Claude. The French probably comes from settings on our test machine.
- **File edits save little.** What the AI writes into your file doesn't get shorter.
- **Money drops less than tokens.** The skill adds about 1,100 input tokens to each call.
- **These are short tasks, written by us.** The total depends on the mix: mostly questions, the saving goes up; mostly files, it goes down. Nothing was measured past 12 messages.
- **The conversation has only one code check**, at the end: passed 3 times out of 3 with and without.
- In the 65 tasks the skill text was put in the system prompt; only the conversation goes through `/simpleman`.

### Run the tests yourself

You need Node, and `claude` or `codex` logged in. These commands use your quota.

```bash
node bench/bench.js 2     # the 65 tasks in English
node bench/french.js 2    # the same 65 in French
node bench/chinese.js 2   # and in Chinese
node bench/session.js 3   # the long conversation
node bench/codex.js 2     # with Codex
node bench/compare.js 2   # against the other skills (downloads them)
```

## FAQ

**Does it make the AI worse?**
Not on the code we tested: 100 checks passed out of 100 with the skill, 100 out of 100 without. Answers to questions do carry less detail. That's the point.

**Does it work in other languages?**
The skill is written in English and tells the AI to answer in yours. It doesn't always (see the limits above). Measured in English, [French](README.fr.md) and [Chinese](README.zh.md).

**Is it better than caveman?**
It gives shorter answers: in [our comparison](#compared-with-other-skills) it saved more tokens, partly by giving less detail. If you want every technical fact in few words, caveman keeps more.

**Will the AI write my commits like that?**
No. Code, comments, commits, documents and emails are written normally, unless you ask.

## Contributing

An answer too long, or so short you can't follow it? [Open an issue](https://github.com/Nomnul/simpleman/issues) with your question and the answer you got. Pull requests on [`SKILL.md`](skills/simpleman/SKILL.md) are welcome.

## Credits and license

Idea inspired by [caveman](https://github.com/JuliusBrussee/caveman) by Julius Brussee. Not affiliated, text written from scratch.

[MIT](LICENSE). Take it, change it, share it.
