<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><b>English</b> · <a href="README.fr.md">Français</a> · <a href="README.zh.md">简体中文</a></p>

<p align="center">
  <b>Fewer tokens, talking like a plain human.</b><br>
  Short answers, no filler, code untouched.<br>
  For Claude, Codex, ChatGPT and any AI that takes instructions.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/output_tokens-%E2%88%9254%25-FF6B35" alt="54 % fewer output tokens">
  <img src="https://img.shields.io/badge/estimated_cost-%E2%88%9214%25-2EA043" alt="14 % lower estimated cost">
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

#### ❌ Without SimpleMan (591 tokens)

> Docker is a tool for packaging an application together with everything it needs to run (code, runtime, libraries, system tools, settings) into a standard unit called a **container**. That container behaves the same way on your laptop, a test server or in the cloud, which largely solves the "it works on my machine" problem.
>
> **Core concepts**
>
> - **Dockerfile:** a text file with the steps for building an image.
> - **Image:** a read-only template containing the application and its dependencies.
> - **Container:** a running instance of an image. You can run many from the same image.
> - **Registry:** a place to store and share images, such as Docker Hub.
> - **Volume:** storage that persists after a container is removed.
>
> **Containers vs. virtual machines**
>
> A virtual machine runs a full guest operating system on virtualized hardware. A container shares the host's kernel and only isolates the processes, filesystem and network, so it starts much faster and uses less memory. The tradeoff is weaker isolation than a VM.
>
> Linux containers need a Linux kernel, so on Windows and macOS, Docker Desktop runs them inside a lightweight VM.
>
> **A small example**
>
> This Dockerfile packages a Python script:
>
> ```dockerfile
> FROM python:3.13-slim
> WORKDIR /app
> COPY app.py .
> CMD ["python", "app.py"]
> ```
>
> You then build and run it:
>
> ```
> docker build -t myapp .
> docker run myapp
> ```
>
> **Common uses**
>
> - Giving a team identical development environments
> - Running a database or other service locally without installing it
> - Running tests in clean, repeatable environments in CI
> - Deploying applications, often with an orchestrator such as Kubernetes
>
> For applications with several parts, such as a web server plus a database, **Docker Compose** lets you define them in one YAML file and start them all with `docker compose up`.

#### ✅ With SimpleMan (57 tokens)

> A tool that packs an app with everything it needs into a "container", so it runs the same on any machine. Like a lightweight virtual machine, but it shares the host's system kernel.

---

### "Why is my website slow to load?"

#### ❌ Without SimpleMan (524 tokens)

> I can't tell yet, because I haven't seen your site, and I have no way here to open pages, run commands or read files. With a few details from you I can narrow it down.
>
> **Run a test first.** Put your URL into [PageSpeed Insights](https://pagespeed.web.dev/). Or open the site in Chrome, press F12, go to the **Network** tab, tick **Disable cache** and reload.
>
> **Then match what you see:**
>
> | What you see | Likely cause | First fix |
> |---|---|---|
> | The first request (the HTML) waits more than about 0.8 s | Slow server, database or hosting, or no caching | Turn on page caching and check slow queries |
> | Large image or video files | Unoptimized media | Resize, convert to WebP or AVIF, lazy-load images below the fold |
> | Big JavaScript or CSS files | Heavy themes, libraries or plugins | Remove unused code and `defer` scripts |
> | Many requests to other domains | Ads, analytics, chat widgets, fonts | Remove what you don't need and load the rest later |
> | Slow only for visitors far away | No CDN | Put a CDN in front of the site |
>
> **Send me any of these and I can be more specific:**
> - The PageSpeed results (pasted text or a screenshot)
> - What the site is built with (WordPress, Shopify, Next.js, custom code, etc.) and where it's hosted
> - Whether it's always been slow or started recently, and if recently, what changed
> - The relevant code or config, pasted here

#### ✅ With SimpleMan (47 tokens)

> Probably heavy images. Run it through [PageSpeed Insights](https://pagespeed.web.dev), or send me the URL and code.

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
- **[`simpleman.txt`](prompt/simpleman.txt)** for everything else: a text to paste (about 1,200 characters).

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
| Questions (15) | 412 | 69 | **83 %** | **31 %** |  |
| Write a function (40) | 266 | 128 | **52 %** | **14 %** | 80/80 → 80/80 |
| Edit files (10) | 452 | 374 | **17 %** | **none (4 % more)** | 20/20 → 20/20 |
| **Total** | **328** | **152** | **54 %** | **14 %** | **100/100 → 100/100** |

The answer is shorter with SimpleMan on **65 tasks out of 65**. Depending on the task, the saving goes from 1 % to 92 %.

### Compared with caveman

The same 65 tasks, 2 runs each, under four instructions: none, the two words "Be concise.", [caveman](https://github.com/JuliusBrussee/caveman) (its `skills/caveman/SKILL.md`, version `2178ed64`) and SimpleMan. 520 calls.

| Instruction | Tokens per answer | Tokens saved | Money saved | Working code |
|---|---|---|---|---|
| None | 329 | | | 100/100 |
| "Be concise." | 307 | 7 % | 2 % | 100/100 |
| caveman | 260 | 21 % | 4 % | 100/100 |
| **SimpleMan** | **157** | **52 %** | **20 %** | **100/100** |

Tokens saved by task type:

| Task type | "Be concise." | caveman | SimpleMan |
|---|---|---|---|
| Questions | 9 % | 33 % | 83 % |
| Write a function | 6 % | 21 % | 50 % |
| Edit files | 4 % | 4 % | 17 % |

**SimpleMan's answers are less detailed.** That is a large part of the gap. caveman trims the wording and tries to keep every technical fact; SimpleMan also drops facts it judges secondary. One example, "What is npm?":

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

How to read this:

- We wrote these tasks and used them while building SimpleMan, which favours it.
- The code checks verify that code works, not that an explanation is complete.
- Only caveman's talking style was tested, not its tools that reduce what the AI reads. English and Claude Code only.
- It is a separate run from the table above, so SimpleMan's figures differ a little (52 % of tokens here, 54 % above; 20 % of money here, 14 % above).

### A 12-message conversation

Questions, code, files and git in a row, skill started with `/simpleman`. 3 conversations with, 3 without.

| | Without | With | Tokens saved | Money saved |
|---|---|---|---|---|
| Messages 1 to 6 | 2219 | 987 | 56 % | |
| Messages 7 to 12 | 2009 | 842 | 58 % | |
| **Total** | **4227** | **1829** | **57 %** | **35 %** |

The style holds to the end: the filler doesn't come back in the second half.

### With Codex

3 questions, 2 runs each, model `gpt-5.6-luna`. Total output tokens.

| | Tokens | Tokens saved |
|---|---|---|
| Without | 1835 | |
| With the text (`AGENTS.md`) | 860 | **53 %** |
| With the skill (`$simpleman`) | 1074 | **41 %** |

### What these numbers don't say

- **Read the whole answer before running anything.** With Codex and the pasted text, the data-loss warning came after the command in both runs. With the skill it came first.
- **Rarely, the answer comes back in the wrong language.** One Chinese question out of 93 text answers got a French reply with SimpleMan; without it, one out of 130 got a Korean one. No mistake in English or French, nor in the 12 Codex answers.
- **File edits save little, and no money.** What the AI writes into your file doesn't get shorter.
- **Money drops less than tokens.** The skill adds about 1,100 input tokens to each call.
- **These are short tasks, written by us.** The total depends on the mix: mostly questions, the saving goes up; mostly files, it goes down. Nothing was measured past 12 messages.
- **No code score for the conversation.** The task never names the quantity field, so a reasonable guess (`qty`) fails our check.
- In the 65 tasks the skill text was put in the system prompt; only the conversation goes through `/simpleman`.

### Run the tests yourself

You need Node, and `claude` or `codex` logged in. These commands use your quota.

```bash
node bench/bench.js 2     # the 65 tasks in English
node bench/french.js 2    # the same 65 in French
node bench/chinese.js 2   # and in Chinese
node bench/session.js 3   # the long conversation
node bench/codex.js 2     # with Codex
node bench/compare.js 2   # against caveman (downloads its skill)
```

## FAQ

**Does it make the AI worse?**
Not on the code we tested: 100 checks passed out of 100 with the skill, 100 out of 100 without. Answers to questions do carry less detail. That's the point.

**Does it work in other languages?**
The skill is written in English and tells the AI to answer in yours. It doesn't always (see the limits above). Measured in English, [French](README.fr.md) and [Chinese](README.zh.md).

**Is it better than caveman?**
It gives shorter answers: in [our comparison](#compared-with-caveman) it saved more tokens, partly by giving less detail. If you want every technical fact in few words, caveman keeps more.

**Will the AI write my commits like that?**
No. Code, comments, commits, documents and emails are written normally, unless you ask.

## Contributing

An answer too long, or so short you can't follow it? [Open an issue](https://github.com/Nomnul/simpleman/issues) with your question and the answer you got. Pull requests on [`SKILL.md`](skills/simpleman/SKILL.md) are welcome.

## Credits and license

Idea inspired by [caveman](https://github.com/JuliusBrussee/caveman) by Julius Brussee. Not affiliated, text written from scratch.

[MIT](LICENSE). Take it, change it, share it.
