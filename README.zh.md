<p align="center"><img src="assets/banner.png" alt="SimpleMan" width="100%"></p>

<p align="center"><a href="README.md">English</a> · <a href="README.fr.md">Français</a> · <b>简体中文</b></p>

<p align="center">
  <b>更少 token，像普通人一样说话。</b><br>
  回答简短，没有废话，代码一字不改。<br>
  适用于 Claude、Codex、ChatGPT 以及任何能接收指令的 AI。
</p>

<p align="center">
  <img src="https://img.shields.io/badge/%E8%BE%93%E5%87%BA_token-%E2%88%9263%25-FF6B35" alt="输出 token 减少 63%">
  <img src="https://img.shields.io/badge/%E9%A2%84%E4%BC%B0%E8%B4%B9%E7%94%A8-%E2%88%9232%25-2EA043" alt="预估费用降低 32%">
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

#### ❌ 不用 SimpleMan（892 token）

> **Docker** 是一个开源的**容器化平台**，用来把应用程序和它运行所需的一切（代码、运行时、依赖库、配置）打包在一起，让它在任何装有 Docker 的环境中以一致的方式运行。它主要解决的是"在我电脑上能跑，到服务器上就不行了"这类问题。
>
> ## 核心概念
>
> | 概念 | 说明 | 类比 |
> |---|---|---|
> | **镜像 (Image)** | 只读模板，包含应用和依赖 | 类（class）/ 安装光盘 |
> | **容器 (Container)** | 镜像的运行实例，彼此隔离 | 对象（instance） |
> | **Dockerfile** | 描述如何构建镜像的文本文件 | 菜谱 |
> | **仓库 (Registry)** | 存储和分享镜像的地方，如 Docker Hub | 应用商店 |
>
> ## 容器和虚拟机的区别
>
> - **虚拟机**：每个都有完整的操作系统，占用空间通常是 GB 级，启动较慢。
> - **容器**：共享宿主机的操作系统内核，只隔离进程和文件系统等，通常是 MB 级，几秒内即可启动。
>
> 容器的隔离性一般弱于虚拟机。另外，在 Windows 和 macOS 上，Docker 实际是在一个轻量级 Linux 虚拟机里运行 Linux 容器（Windows 上通常借助 WSL 2）。
>
> ## 简单示例
>
> 一个 Python 应用的 `Dockerfile`：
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
> 构建并运行：
>
> ```bash
> docker build -t myapp .
> docker run -p 8000:8000 myapp
> ```
>
> `-p 8000:8000` 把宿主机的 8000 端口映射到容器的 8000 端口。
>
> ## 常见用途
>
> - **统一环境**：开发、测试、生产使用同一个镜像。
> - **快速搭建依赖**：一条命令启动 MySQL、Redis 等，不用在本机安装。
> - **微服务部署**：每个服务单独打包，独立更新和扩展。
> - **CI/CD**：在干净、可复现的环境里构建和测试。
>
> 如果需要同时运行多个容器（例如网站加数据库），可以用 **Docker Compose**；要在多台机器上大规模管理容器，通常用 **Kubernetes**。

#### ✅ 使用 SimpleMan（55 token）

> 把程序和它需要的环境一起打包成"容器"，换台电脑照样能跑。像虚拟机，但轻得多，因为共用系统内核。

---

### “为什么我的网站加载很慢？”

#### ❌ 不用 SimpleMan（751 token）

> 目前我还不知道具体原因：我没看到你的网站，这个会话里也没有能访问网页、运行命令或读取文件的工具。你可以先按下面的方法定位。
>
> **第一步：测一下（几分钟）**
> - 打开 [PageSpeed Insights](https://pagespeed.web.dev/)，输入网址。
> - 或在 Chrome 里按 `F12`，打开 **Network** 面板，勾选 "Disable cache"，然后刷新页面。
>
> **第二步：看慢在哪里**
>
> | 现象 | 常见原因 | 解决办法 |
> |---|---|---|
> | 首个 HTML 请求的 "Waiting (TTFB)" 很长（超过约 0.8 秒） | 服务器慢、数据库查询慢、没有缓存、服务器离访客太远 | 加缓存、优化查询、用 CDN、升级或迁移主机 |
> | 图片或视频体积很大 | 没有压缩、尺寸远大于实际显示尺寸 | 转 WebP/AVIF、缩小尺寸、首屏以外的图片懒加载 |
> | JS/CSS 文件又大又多 | 框架或插件臃肿、阻塞渲染 | 删掉不用的代码、代码拆分、脚本加 `defer` |
> | 某些第三方请求很慢 | 广告、统计、字体、客服插件 | 删除或延迟加载；在国内访问时，Google Fonts 等境外资源尤其容易卡住 |
> | 静态文件传输慢 | 没开压缩和缓存 | 启用 Brotli/gzip，设置 `Cache-Control` |
>
> **把这些发给我，我可以帮你具体分析：**
> 1. 网址，以及 PageSpeed 报告或 Network 面板的截图（按耗时排序）
> 2. 网站用什么搭的（WordPress、Next.js、自己写的后端等），部署在哪里
> 3. 访客主要在哪个地区
> 4. 是一直很慢，还是最近才变慢（如果是最近，改过什么）

#### ✅ 使用 SimpleMan（51 token）

> 可能是图片太大了，压缩一下。把网址发我，或者浏览器按 F12 看 Network 里哪个最慢，截给我。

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
- **[`simpleman.txt`](prompt/simpleman.txt)**：给其他所有工具，一段可直接粘贴的文字（约 1300 个字符，英文）。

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
| 问答（15） | 632 | 86 | **86%** | **55%** |  |
| 写函数（40） | 380 | 151 | **60%** | **30%** | 80/80 → 80/80 |
| 改文件（10） | 507 | 374 | **26%** | **11%** | 19/20 → 20/20 |
| **合计** | **457** | **170** | **63%** | **32%** | **99/100 → 100/100** |

65 个任务中有 **65 个**用了 SimpleMan 后回答更短。带文字的回答 62 个里有 60 个是中文；两次（都是 npm 问题）用法语回答了。

唯一没通过的代码检查出现在不用技能时：任务没说明“数量”字段叫什么，Claude 猜的是 `qty`，并明确说了这是假设；我们的检查要求的是 `quantity`。

### 与其他技能对比

同样的 65 个任务（英文提问），各跑 2 次：无指令、两个单词 “Be concise.”（回答简洁些）、caveman、五个由它衍生的技能或提示词，以及 SimpleMan。每个名称链接到实际测试的版本。共 1170 次调用，按省下的 token 排序。

| 指令 | 每个回答的 token | 省 token | 省钱 | 代码可运行 |
|---|---|---|---|---|
| 无 | 331 | | | 100/100 |
| **SimpleMan** | **146** | **56%** | **25%** | **100/100** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 159 | 52% | 24% | 100/100 |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 198 | 40% | 18% | 100/100 |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 227 | 31% | 12% | 100/100 |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 263 | 21% | 7% | 100/100 |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 286 | 14% | 6% | 100/100 |
| "Be concise." | 303 | 8% | -3% | 100/100 |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 324 | 2% | 0% | 100/100 |

各类任务省下的 token：

| 指令 | 问答 | 写函数 | 改文件 |
|---|---|---|---|
| **SimpleMan** | **83%** | **56%** | **19%** |
| [laconic](https://github.com/GabrielBarberini/laconic/blob/475ad6dc/skills/laconic/SKILL.md) | 81% | 49% | 20% |
| [ultracave](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/ultracave/SKILL.md) | 64% | 38% | 15% |
| [caveman-skill](https://github.com/Shawnchee/caveman-skill/blob/b82f3a6b/caveman/SKILL.md) | 34% | 37% | 15% |
| [caveman](https://github.com/JuliusBrussee/caveman/blob/95227c7c/skills/caveman/SKILL.md) | 34% | 19% | 8% |
| [caveman-micro](https://github.com/kuba-guzik/caveman-micro/blob/e8c49049/caveman-micro.txt) | 22% | 11% | 9% |
| "Be concise." | 13% | 7% | 7% |
| [caveman-distillate](https://github.com/dlepold/caveman-distillate/blob/f2820c73/skills/caveman-distillate/SKILL.md) | 23% | -13% | 8% |

**laconic 非常接近。** 与 SimpleMan 的差距很小：token 56% 对 52%，费用 25% 对 24%。

**回答越短，细节也越少。** caveman 精简措辞，并尽量保留所有技术信息；SimpleMan 还会舍掉它认为次要的信息。例如 “What is npm?”（npm 是什么？）：

**caveman**（146 token）

> npm is the package manager for Node.js. The name also refers to the online registry it downloads JavaScript packages from, and it comes bundled with Node.
>
> Common commands:
>
> - `npm init`: create `package.json`, which lists your project's dependencies and scripts
> - `npm install <name>`: add a package to `node_modules`
> - `npm install`: install everything listed in `package.json`
> - `npm run <script>`: run a script defined in `package.json`

**SimpleMan**（28 token）

> Node's package manager. Installs JavaScript libraries and runs project scripts.

怎么看这些数字：

- 这些任务是我们自己写的，改进 SimpleMan 时（包括读过其他技能之后）也用过，对它有利。
- 代码检查只验证代码能不能运行，不验证解释是否完整。
- 只测了说话风格，没有测某些项目附带的、减少 AI 读取内容的工具。仅限英文和 Claude Code。
- 没有包括 megacave：它用文言文回答。

### 长对话：12 条消息（英文提问）

问答、代码、文件和 git 连续进行，用 `/simpleman` 启用。使用和不用各 3 次对话。

| | 不用 | 使用 | 省 token | 省钱 |
|---|---|---|---|---|
| 第 1–6 条 | 2198 | 910 | 59% | |
| 第 7–12 条 | 1981 | 778 | 61% | |
| **合计** | **4179** | **1688** | **60%** | **36%** |

### Codex（英文提问）

3 个问题，各跑 2 次，模型 `gpt-5.6-luna`。输出 token 总数。

| | token | 省 token |
|---|---|---|
| 不用 | 1887 | |
| 粘贴文字（`AGENTS.md`） | 960 | **49%** |
| 使用技能（`$simpleman`） | 1200 | **36%** |

### 这些数字没说明的事

- **执行任何命令前，请读完整个回答。** 用 Codex 加粘贴文字时，2 次测试中有 1 次删除数据的警告出现在命令之后；用技能时警告在前。
- **有时会用错语言。** 带 SimpleMan 时，62 个带文字的中文提问回答里有 2 个是法语（都是 npm 问题）；不带时，130 个里有 1 个是韩语。用 Codex 加粘贴文字时，Codex 的 12 个回答里有 1 个是法语。Claude 的英文和法文回答没有出错。出现法语大概是测试电脑的设置造成的。
- **改文件省得很少。** AI 写进文件的内容不会变短。
- **省钱比例低于省 token 比例。** 技能每次调用会多占约 1100 个输入 token。
- **都是我们自己写的短任务。** 总比例取决于任务构成：问答多就省得多，改文件多就省得少。超过 12 条消息的对话没有测过。
- 长对话只在最后有一项代码检查：使用和不用都是 3 次全部通过。

### 自己跑测试

需要 Node，以及已登录的 `claude` 或 `codex`。这些命令会消耗你的额度。

```bash
node bench/chinese.js 2   # 65 个中文任务
node bench/bench.js 2     # 同样任务的英文版
node bench/french.js 2    # 法文版
node bench/session.js 3   # 长对话
node bench/codex.js 2     # Codex
node bench/compare.js 2   # 与其他技能对比（会下载它们）
```

## 常见问题

**会让 AI 变笨吗？**
没有：中文和英文测试里，代码检查全部通过（各 100 项）。问答的细节确实更少，这正是目的。

**技能是英文写的，能用中文吗？**
能。它要求 AI 用你的语言回答，但偶尔会出错（见上面的说明）。

**比 caveman 好吗？**
它的回答更短：在[我们的对比](#与其他技能对比)里省的 token 更多，部分原因是细节更少。如果你想用很少的字保留所有技术信息，caveman 保留得更多。

**AI 会用这种口气写我的提交信息吗？**
不会。代码、注释、提交信息、文档和邮件照常书写，除非你另有要求。

## 参与贡献

回答太长，或者短到看不懂？带上你的问题和得到的回答[提个 issue](https://github.com/Nomnul/simpleman/issues)。欢迎对 [`SKILL.md`](skills/simpleman/SKILL.md) 提交 PR。

## 致谢与许可证

灵感来自 Julius Brussee 的 [caveman](https://github.com/JuliusBrussee/caveman)。本项目与其无关联，文字从零写成。

[MIT](LICENSE)。随便用、随便改、随便分享。
