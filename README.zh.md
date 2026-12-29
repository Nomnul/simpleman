<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.fr.md">Français</a> · <b>简体中文</b></p>

<p align="center">
  <b>更少 token，像普通人一样说话。</b><br>
  回答简短，没有废话，代码一字不改。<br>
  适用于 Claude、Codex、ChatGPT 以及任何能接收指令的 AI。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/%E8%BE%93%E5%87%BA_token-%E2%88%9260%25-FF6B35" alt="输出 token 减少 60%">
  <img src="https://img.shields.io/badge/%E9%A2%84%E4%BC%B0%E8%B4%B9%E7%94%A8-%E2%88%9227%25-2EA043" alt="预估费用降低 27%">
  <img src="https://img.shields.io/badge/%E4%BB%A3%E7%A0%81%E6%A3%80%E6%9F%A5-100%2F100-111111" alt="代码检查通过 100/100">
  <img src="https://img.shields.io/badge/%E8%AE%B8%E5%8F%AF%E8%AF%81-MIT-111111" alt="MIT 许可证">
</p>

<p align="center">
  <a href="#前后对比">前后对比</a> ·
  <a href="#安装">安装</a> ·
  <a href="#其他-ai">其他 AI</a> ·
  <a href="#用法">用法</a> ·
  <a href="#测试结果">测试结果</a> ·
  <a href="#常见问题">常见问题</a>
</p>

---

## 问题在哪

你只问了个简单问题，却收到一段客套开场、三个标题、一张表格、一堆你没要的选项，最后还问你要不要帮忙。这些你都得读，而且都要花 token。

[caveman](https://github.com/JuliusBrussee/caveman) 的办法是让 AI 像原始人一样说话。SimpleMan 沿用这个思路，但换了一种口吻：**像一个懂行的现代人，发消息一样快速回答你。** 省了 token，读起来还是舒服的。

## 前后对比

测试中的真实回答，原样全文照搬。

### “解释一下 Docker 是什么。”

#### ❌ 不用 SimpleMan（904 token）

> Docker 是一个**容器化平台**，可以把应用连同它需要的运行环境（代码、运行时、依赖库、配置）打包在一起，让它在任何装了 Docker 的机器上以一致的方式运行。它解决的就是常说的"在我电脑上明明能跑"的问题。
>
> ## 核心概念
>
> | 概念 | 说明 | 类比 |
> |---|---|---|
> | **镜像（Image）** | 只读模板，包含应用及其依赖 | 安装光盘 / 类 |
> | **容器（Container）** | 镜像运行起来的实例，彼此隔离 | 正在运行的程序 / 对象 |
> | **Dockerfile** | 描述如何构建镜像的文本文件 | 菜谱 |
> | **仓库（Registry）** | 存放和分发镜像的地方，如 Docker Hub | 应用商店 |
>
> ## 和虚拟机的区别
>
> - **虚拟机**：每台都带一个完整的操作系统，通常占几 GB，启动要几十秒以上。
> - **容器**：共享宿主机的 Linux 内核，只隔离进程、文件系统和网络，通常只有几十到几百 MB，秒级启动。
>
> 代价是容器的隔离性弱于虚拟机。另外，在 Windows 和 macOS 上，Docker Desktop 会在后台运行一个轻量级虚拟机（Windows 上通常是 WSL 2）来提供 Linux 内核。
>
> ## 一个简单例子
>
> 假设有一个 Python 程序 `app.py`，依赖写在 `requirements.txt` 里。Dockerfile 这样写：
>
> ```dockerfile
> FROM python:3.12-slim
> WORKDIR /app
> COPY requirements.txt .
> RUN pip install -r requirements.txt
> COPY . .
> CMD ["python", "app.py"]
> ```
>
> 然后构建并运行：
>
> ```bash
> docker build -t myapp .   # 构建镜像
> docker run --rm myapp     # 启动容器，退出后自动删除
> ```
>
> ## 常见用途
>
> - **统一环境**：开发、测试、生产使用同一个镜像。
> - **快速搭建依赖**：例如一条命令启动数据库：`docker run -d -e POSTGRES_PASSWORD=secret postgres`
> - **微服务部署**：每个服务单独一个容器，用 Docker Compose 或 Kubernetes 编排。
> - **持续集成**：每次构建都从干净的环境开始。
>
> 一句话总结：**Docker 把"应用 + 环境"打成一个标准化的包，一次构建，到处运行**（前提是目标机器的 CPU 架构兼容）。

#### ✅ 使用 SimpleMan（96 token）

> Docker 是把程序和它需要的环境打包成"容器"的工具。好处：换台机器也照样跑，不会"我电脑上明明可以"。
>
> 像集装箱：里面装啥不管，到哪都能搬。比虚拟机轻，因为共用系统内核。

---

### “为什么我的网站加载很慢？”

#### ❌ 不用 SimpleMan（754 token）

> 我现在还看不到您的网站，这个会话里也没有能访问它或读取代码的工具，所以无法直接判断原因。先做下面的检查，基本能定位问题。
>
> **第一步：看慢在哪里**
>
> 在浏览器按 `F12`，打开 **Network（网络）** 面板，勾选 "Disable cache"，然后刷新页面。
>
> | 您看到的现象 | 可能原因 | 处理方向 |
> |---|---|---|
> | 第一个请求（HTML）的 Waiting/TTFB 超过约 0.8 秒 | 服务器慢、数据库查询慢、主机离访客远 | 加缓存、优化查询、换机房或用 CDN |
> | 图片或视频体积很大（几 MB） | 资源没压缩 | 转成 WebP/AVIF，按显示尺寸缩放，懒加载 |
> | JS/CSS 文件又多又大 | 打包臃肿、阻塞渲染 | 代码分割，使用 `defer`，删掉无用的库，开启 gzip/Brotli |
> | 某个外部域名的请求很慢 | 第三方脚本（统计、广告、字体、客服插件） | 移除或延迟加载 |
> | 请求都不大，但页面很久才显示内容 | 前端渲染或接口串行等待 | 服务端渲染，接口改为并行请求 |
>
> 也可以用 [PageSpeed Insights](https://pagespeed.web.dev/) 测一下，它会按影响大小列出问题。
>
> **第二步：把这些信息发给我**
>
> 1. 网站用什么做的（WordPress、Next.js、纯静态页面等），部署在哪里
> 2. PageSpeed 报告的内容，或 Network 面板的截图（分享前请遮住 Cookie、密钥等敏感信息）
> 3. 是一直很慢，还是最近才变慢；是所有人都慢，还是只有某些地区或网络慢
>
> 如果访客主要在中国大陆，而服务器在境外，或页面引用了 Google Fonts 等在大陆访问困难的资源，这也是很常见的原因。

#### ✅ 使用 SimpleMan（53 token）

> 多半是图片太大，先压缩一下。不确定的话，把网址发我，或在浏览器按 F12 看 Network 里哪个最慢。

> [!NOTE]
> 长回答的细节更多。SimpleMan 只给要点，想要其余内容，问一句就行。

## 安装

### Claude Code，Windows（PowerShell）

```powershell
git clone https://github.com/Nomnul/simpleman
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.claude\skills\"
```

### Claude Code，macOS 和 Linux

```bash
git clone https://github.com/Nomnul/simpleman
mkdir -p ~/.claude/skills
cp -r simpleman/skills/simpleman ~/.claude/skills/
```

### 不用 Git

下载 [`simpleman.skill`](https://github.com/Nomnul/simpleman/raw/main/dist/simpleman.skill)，在 Claude 的技能设置里导入。

然后打开一个**新会话**。

## 其他 AI

两个文件任选：

- **[`SKILL.md`](skills/simpleman/SKILL.md)**：给支持技能（skill）的工具。
- **[`simpleman.txt`](prompt/simpleman.txt)**：给其他所有工具，一段可直接粘贴的文字（约 1200 个字符，英文）。

| AI | 怎么做 | 是否验证 |
|---|---|---|
| Claude Code | 技能放到 `~/.claude/skills/`，然后输入 `/simpleman` | ✅ 已测试 |
| Codex | 技能放到 `~/.agents/skills/`，然后输入 `$simpleman`；或把那段文字放进 `~/.codex/AGENTS.md` | ✅ 已测试 |
| GitHub Copilot | 技能放到 `~/.copilot/skills/` 或 `~/.agents/skills/`，然后输入 `/simpleman` | 依据官方文档 |
| Gemini CLI | 技能放到 `~/.gemini/skills/` 或 `~/.agents/skills/` | 依据官方文档 |
| ChatGPT | 把文字贴到 设置 → 个性化 → 自定义指令 | 未测试 |
| Gemini、Mistral、Cursor 等 | 把文字贴到自定义指令或规则里 | 未测试 |

Codex、Copilot、Gemini CLI，在 `git clone` 之后：

```bash
mkdir -p ~/.agents/skills
cp -r simpleman/skills/simpleman ~/.agents/skills/
```

```powershell
New-Item -ItemType Directory -Force "$HOME\.agents\skills" | Out-Null
Copy-Item -Recurse -Force simpleman\skills\simpleman "$HOME\.agents\skills\"
```

## 用法

| 输入 | 效果 |
|---|---|
| `/simpleman` | 简短、口语化（默认） |
| `/simpleman pro` | 简短、不用俚语，适合工作场合 |
| `/simpleman cash` | 只给关键词，最省 |
| `stop simpleman` | 恢复正常 |

当你写“说简单点”“太长了”时，它也可能自动启用。

### 同一个问题，三个级别

“我的网站为什么慢？”

| 级别 | 大致回答 |
|---|---|
| `pro` | 您的图片过大，请压缩。 |
| `normal` | 多半是图片太大了，压一下。 |
| `cash` | 图太大？压缩。 |

## 删掉什么，保留什么

| 删掉 | 保留 |
|---|---|
| 客套话和夸奖 | 代码、命令、文件名、数字 |
| 重复你的问题 | 错误信息，一字不差 |
| 预告和总结 | 真实的不确定（“没测过”） |
| 你没要的选项和例子 | 会影响你下一步操作的细节 |
| 两次操作之间的解说 | 危险操作前的警告 |
| 整个文件重新贴一遍 | 文档和提交信息照常书写 |

该详细时它也会详细：有丢数据的风险、需要按顺序操作，或者你说没听懂。

## 测试结果

除另有说明外：Claude Code 中的 Claude Sonnet 5.6。“省钱”指按 API 价格估算的费用；订阅用户的账单不会变化。

### 中文提问：65 个任务，使用与不使用对比

共 260 次调用，每个任务各跑 2 次。数字为平均输出 token。

| 任务类型 | 不用 | 使用 | 省 token | 省钱 | 代码可运行（不用 → 使用） |
|---|---|---|---|---|---|
| 问答（15） | 625 | 91 | **85%** | **52%** |  |
| 写函数（40） | 383 | 169 | **56%** | **23%** | 80/80 → 80/80 |
| 改文件（10） | 526 | 381 | **28%** | **7%** | 20/20 → 20/20 |
| **合计** | **461** | **183** | **60%** | **27%** | **100/100 → 100/100** |

65 个任务中有 **65 个**用了 SimpleMan 后回答更短。带文字的回答 93 个里有 92 个是中文；有一次（npm 问题）用法语回答了。

### 与 caveman 对比

同样的 65 个任务（英文提问），各跑 2 次，使用四种指令：无指令、两个单词 “Be concise.”（回答简洁些）、[caveman](https://github.com/JuliusBrussee/caveman)（它的 `skills/caveman/SKILL.md`，版本 `2178ed64`）和 SimpleMan。共 520 次调用。

| 指令 | 每个回答的 token | 省 token | 省钱 | 代码可运行 |
|---|---|---|---|---|
| 无 | 329 | | | 100/100 |
| “Be concise.” | 307 | 7% | 2% | 100/100 |
| caveman | 260 | 21% | 4% | 100/100 |
| **SimpleMan** | **157** | **52%** | **20%** | **100/100** |

各类任务省下的 token：

| 任务类型 | “Be concise.” | caveman | SimpleMan |
|---|---|---|---|
| 问答 | 9% | 33% | 83% |
| 写函数 | 6% | 21% | 50% |
| 改文件 | 4% | 4% | 17% |

**SimpleMan 的回答细节更少。** 差距很大一部分来自这里。caveman 精简措辞，并尽量保留所有技术信息；SimpleMan 还会舍掉它认为次要的信息。例如 “What is npm?”（npm 是什么？）：

**caveman**（179 token）

> npm is the default package manager for Node.js (JavaScript). It does three things:
>
> - **Installs libraries:** `npm install express` downloads the package and its dependencies into `node_modules`, and records it in `package.json`.
> - **Runs project scripts:** `npm run build` or `npm test` runs commands defined in `package.json`.
> - **Hosts the registry:** the public online store where packages are published (`npm publish`).
>
> It ships with Node.js, so installing Node gives you npm. Alternatives: `yarn`, `pnpm`.

**SimpleMan**（36 token）

> Node's package manager. Downloads and manages JavaScript libraries your project uses, like an app store for code.

怎么看这些数字：

- 这些任务是我们自己写的，开发 SimpleMan 时也用过，对它有利。
- 代码检查只验证代码能不能运行，不验证解释是否完整。
- 只测了 caveman 的说话风格，没有测它减少 AI 读取内容的工具。仅限英文和 Claude Code。
- 这是另一轮测试，所以数字和我们的英文结果略有出入（这里省 52% token）。

### 长对话：12 条消息（英文提问）

问答、代码、文件和 git 连续进行，用 `/simpleman` 启用。使用和不用各 3 次对话。

| | 不用 | 使用 | 省 token | 省钱 |
|---|---|---|---|---|
| 第 1–6 条 | 2219 | 987 | 56% | |
| 第 7–12 条 | 2009 | 842 | 58% | |
| **合计** | **4227** | **1829** | **57%** | **35%** |

### Codex（英文提问）

3 个问题，各跑 2 次，模型 `gpt-5.6-luna`。输出 token 总数。

| | token | 省 token |
|---|---|---|
| 不用 | 1835 | |
| 粘贴文字（`AGENTS.md`） | 860 | **53%** |
| 使用技能（`$simpleman`） | 1074 | **41%** |

### 这些数字没说明的事

- **执行任何命令前，请读完整个回答。** 用 Codex 加粘贴文字时，两次测试里删除数据的警告都出现在命令之后；用技能时警告在前。
- **偶尔会用错语言。** 带 SimpleMan 时，93 个带文字的中文提问回答里有 1 个是法语；不带时，130 个里有 1 个是韩语。英文、法文提问和 Codex 的 12 个回答里没有出错。
- **改文件省得很少。** AI 写进文件的内容不会变短。
- **省钱比例低于省 token 比例。** 技能每次调用会多占约 1100 个输入 token。
- **都是我们自己写的短任务。** 总比例取决于任务构成：问答多就省得多，改文件多就省得少。超过 12 条消息的对话没有测过。
- 长对话不给代码分数：任务没说明数量字段的名字，合理的猜测也会让检查失败。

### 自己跑测试

需要 Node，以及已登录的 `claude` 或 `codex`。这些命令会消耗你的额度。

```bash
node bench/chinese.js 2   # 65 个中文任务
node bench/bench.js 2     # 同样任务的英文版
node bench/french.js 2    # 法文版
node bench/session.js 3   # 长对话
node bench/codex.js 2     # Codex
node bench/compare.js 2   # 与 caveman 对比（会下载它的技能）
```

## 常见问题

**会让 AI 变笨吗？**
没有：中文和英文测试里，代码检查全部通过（各 100 项）。问答的细节确实更少，这正是目的。

**技能是英文写的，能用中文吗？**
能。它要求 AI 用你的语言回答，但偶尔会出错（见上面的说明）。

**比 caveman 好吗？**
它的回答更短：在[我们的对比](#与-caveman-对比)里省的 token 更多，部分原因是细节更少。如果你想用很少的字保留所有技术信息，caveman 保留得更多。

**AI 会用这种口气写我的提交信息吗？**
不会。代码、注释、提交信息、文档和邮件照常书写，除非你另有要求。

## 参与贡献

回答太长，或者短到看不懂？带上你的问题和得到的回答[提个 issue](https://github.com/Nomnul/simpleman/issues)。欢迎对 [`SKILL.md`](skills/simpleman/SKILL.md) 提交 PR。

## 致谢与许可证

灵感来自 Julius Brussee 的 [caveman](https://github.com/JuliusBrussee/caveman)。本项目与其无关联，文字从零写成。

[MIT](LICENSE)。随便用、随便改、随便分享。
