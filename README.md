# AI Guide

**把 AI 从「会聊天」推进到「能稳定交付」**

面向有经验开发者：选型 → Agent → 实战 → 交付

AI 编程入门与选型 → Agent 工具 → Agent 工程 → Coding Agent 上手实战 → Vibe Coding 项目实战 → 场景实战 → 学习资源 → 应用选型

[![在线阅读](https://img.shields.io/static/v1?label=%E5%9C%A8%E7%BA%BF%E9%98%85%E8%AF%BB&message=rockyflux.github.io%2Fai-guide&color=blue&style=for-the-badge)](https://rockyflux.github.io/ai-guide/)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![VitePress](https://img.shields.io/badge/VitePress-1.6-42b883)
[![GitHub stars](https://img.shields.io/github/stars/rockyflux/ai-guide?style=flat&logo=github)](https://github.com/rockyflux/ai-guide/stargazers)

---

## 这是什么

中文实践指南，内容按任务组织：选模型与工具、搭 Agent 体系、用编程与场景实战跑通闭环。

适合已有开发经验、想把 AI 编程、多 Agent 协作和项目级 SOP 落到真实仓库里的人。

![AI Guide](assets/images/index/flow.png)

## 八条主线

| 主线 | 解决什么问题 |
|------|----------------|
| [AI 编程入门与选型](https://rockyflux.github.io/ai-guide/programming/full-pipeline.html) | 全流程、模型评测、IDE / Coding Agent、套餐与渠道、省钱、开发环境与 WSL |
| [Agent 工具](https://rockyflux.github.io/ai-guide/agent-tools/account-switch.html) | 账号切换、安装脚本、多 Agent 工作区、终端、浏览器操控、路由网关、记忆检索 |
| [Agent 工程](https://rockyflux.github.io/ai-guide/agent/prompt.html) | Prompt / Rules / Skills / MCP / Hooks / Subagents、工作流、多 Agent 协作与开发实践 |
| [Coding Agent 上手实战](https://rockyflux.github.io/ai-guide/practice/cursor.html) | Cursor、Codex、Claude Code、Kiro 的安装、配置与首次项目操作 |
| [Vibe Coding 项目实战](https://rockyflux.github.io/ai-guide/vb-coding/prep.html) | 部署与上线准备，以及浏览器插件、桌面、小程序、移动 App、Web 与智能硬件 |
| [场景实战](https://rockyflux.github.io/ai-guide/scenarios/chatgpt-guide.html) | ChatGPT、桌面 Agent、办公 CLI、设计原型、绘图与设计到代码 |
| [学习资源](https://rockyflux.github.io/ai-guide/resources/ai-learning-guide.html) | 系统学习、社区资源与教程速查 |
| [应用选型](https://rockyflux.github.io/ai-guide/products/ai-product.html) | 产品导航，以及办公 Agent、对话、智能体、绘图视频与 OpenClaw 生态 |

### 1. 选模型、选工具、配环境、控成本

- [全流程总览](https://rockyflux.github.io/ai-guide/programming/full-pipeline.html) — 把选型、接入、Agent 与上下文串成一条线
- [模型评测与榜单](https://rockyflux.github.io/ai-guide/programming/leaderboard.html) — 先看能力，再定档
- [IDE 与编程工具](https://rockyflux.github.io/ai-guide/programming/vb-code-tool.html) — IDE / 插件 / Agent 工具
- [Coding Agent 横评](https://rockyflux.github.io/ai-guide/programming/code-cli.html) — Claude Code / Codex / Gemini CLI 等
- [Coding Plan 与渠道](https://rockyflux.github.io/ai-guide/programming/coding-plan.html) · [API 中转站](https://rockyflux.github.io/ai-guide/programming/api-relay-station.html) — 套餐与接入
- [省钱与 Token 治理](https://rockyflux.github.io/ai-guide/programming/ai-coding-save-money.html) — 免费额度、Token 与多端复用
- [开发环境准备](https://rockyflux.github.io/ai-guide/programming/dev-start.html) — Node / Git / 终端底座
- [WSL 开发环境](https://rockyflux.github.io/ai-guide/practice/wsl.html) — Windows 下的 Linux 开发环境
- [卸载与清理](https://rockyflux.github.io/ai-guide/programming/cleanup-uninstall.html) — 换工具时清干净

### 2. Agent 周边工具

- [账号与供应商切换](https://rockyflux.github.io/ai-guide/agent-tools/account-switch.html) · [安装脚本与 IDE 插件](https://rockyflux.github.io/ai-guide/agent-tools/bootstrap-ide.html) · [多 Agent 工作区](https://rockyflux.github.io/ai-guide/agent-tools/agent-workspace.html) · [终端与 CLI Agent](https://rockyflux.github.io/ai-guide/agent-tools/terminal-cli.html)
- [浏览器与桌面操控](https://rockyflux.github.io/ai-guide/agent-tools/browser-desktop.html) · [路由与本地网关](https://rockyflux.github.io/ai-guide/agent-tools/routing-gateway.html) · [记忆 · 上下文 · 检索](https://rockyflux.github.io/ai-guide/agent-tools/memory-retrieval.html)

### 3. 搭可长期复用的 Agent 体系

侧栏顺序：

- [Prompt](https://rockyflux.github.io/ai-guide/agent/prompt.html) → [Rules](https://rockyflux.github.io/ai-guide/agent/rules.html) → [Agent Skills](https://rockyflux.github.io/ai-guide/agent/skills.html) → [MCP](https://rockyflux.github.io/ai-guide/agent/mcp.html) → [Hooks](https://rockyflux.github.io/ai-guide/agent/hooks.html) → [Subagents](https://rockyflux.github.io/ai-guide/agent/subagents.html)
- [Agent Workflow](https://rockyflux.github.io/ai-guide/agent/workflow.html) → [多 Agent 协作工作流](https://rockyflux.github.io/ai-guide/programming/ccg-workflow.html) → [Agent 日常开发实践](https://rockyflux.github.io/ai-guide/resources/ai-dev-notes.html)，把阶段、工具编排、测试与 Review 串成闭环

### 4. Coding Agent 上手实战：按工具跑通首次项目

- [Cursor](https://rockyflux.github.io/ai-guide/practice/cursor.html) · [Codex](https://rockyflux.github.io/ai-guide/practice/codex.html) · [Claude Code](https://rockyflux.github.io/ai-guide/practice/best-practices.html) · [Kiro](https://rockyflux.github.io/ai-guide/practice/kiro-practice.html)

### 5. Vibe Coding 项目实战：按端把想法落地

- [部署与上线准备](https://rockyflux.github.io/ai-guide/vb-coding/prep.html)
- [浏览器插件](https://rockyflux.github.io/ai-guide/vb-coding/browser-extension.html) · [桌面应用](https://rockyflux.github.io/ai-guide/vb-coding/desktop-app.html) · [小程序](https://rockyflux.github.io/ai-guide/vb-coding/mini-program.html)
- [移动 App](https://rockyflux.github.io/ai-guide/vb-coding/mobile-app.html) · [Web 应用](https://rockyflux.github.io/ai-guide/vb-coding/web-app.html) · [智能硬件（ESP32）](https://rockyflux.github.io/ai-guide/vb-coding/esp32.html)

### 6. 场景实战：ChatGPT、办公与设计

- [ChatGPT 上手指南](https://rockyflux.github.io/ai-guide/scenarios/chatgpt-guide.html)
- [WorkBuddy 与豆包工作](https://rockyflux.github.io/ai-guide/scenarios/workbuddy-doubao-work.html) · [桌面 Agent 接入办公 CLI](https://rockyflux.github.io/ai-guide/scenarios/ai-office-practice.html) · [从需求到设计原型](https://rockyflux.github.io/ai-guide/scenarios/requirements-to-design-prototype.html)
- [GPT-Image-2](https://rockyflux.github.io/ai-guide/scenarios/gpt-image.html) · [豆包 AI 绘图](https://rockyflux.github.io/ai-guide/scenarios/ai-drawing-practice.html) · [从设计到代码](https://rockyflux.github.io/ai-guide/scenarios/google-stitch-figma-mcp.html)

### 7. 系统学习与站外资源

- [AI 课程与学习路径](https://rockyflux.github.io/ai-guide/resources/ai-learning-guide.html) — 大厂官方课、名校公开课与学习路径
- [Agent 工程师入门学习路线](https://rockyflux.github.io/ai-guide/resources/agent-engineer-roadmap.html) — 检索、工具、上下文与业务系统接起来
- [AI 开源学习资源](https://rockyflux.github.io/ai-guide/resources/open-source-learning.html) — GitHub 精选仓库与中文开源书
- [AI 社区与资讯导航](https://rockyflux.github.io/ai-guide/resources/ai-resources-guide.html) — 社区、编程工具站、资讯与周刊
- [菜鸟教程 AI / 智能开发](https://rockyflux.github.io/ai-guide/resources/runoob-online-tutorials.html) — RUNOOB 中文 AI 教程速查
- [GitHub 周边工具速查](https://rockyflux.github.io/ai-guide/resources/github-extensions.html) — 加速、仓库阅读与效率工具

### 8. 按场景选 AI 应用

- [AI 产品导航](https://rockyflux.github.io/ai-guide/products/ai-product.html) — 站外导航与榜单入口
- [AI 办公桌面端](https://rockyflux.github.io/ai-guide/products/ai-office-desktop.html) — WorkBuddy、DuMate、千问办公等
- [AI 对话工具](https://rockyflux.github.io/ai-guide/products/ai-chat-tools.html) — ChatGPT、豆包、Kimi、DeepSeek 等
- [AI 智能体平台](https://rockyflux.github.io/ai-guide/products/ai-super-agent.html) — Manus、AutoGLM、Genspark、天工等
- [AI 绘图工具](https://rockyflux.github.io/ai-guide/products/ai-image-tools.html) · [AI 视频工具](https://rockyflux.github.io/ai-guide/products/ai-video-tools.html)
- [Claw 生态](https://rockyflux.github.io/ai-guide/products/awesome-openclaw.html) — OpenClaw 生态速览
- [AI 开发软件](https://rockyflux.github.io/ai-guide/products/ai-software.html)

按任务跳读见 [阅读指南](https://rockyflux.github.io/ai-guide/reading-guide.html)，背景见 [前言](https://rockyflux.github.io/ai-guide/preface.html)。

## 仓库结构

```text
ai-guide/
├── preface/ programming/ agent-tools/ agent/ practice/ vb-coding/ scenarios/ resources/ products/  # 篇章正文（顺序见 .vitepress/book.mjs）
├── website/                     # 首页、目录、阅读指南与专题
├── .vitepress/                  # VitePress 配置、导航与阅读主题
├── assets/images/               # 正文插图
├── public/                      # 图标、社交分享图等站点静态资源
├── scripts/                     # 内容 / 构建检查与维护脚本
├── tests/                       # 导航回归与浏览器测试
└── .github/workflows/           # 构建发布、依赖审计与外链巡检
```

## 本地开发

需要 **Node.js 22+**：

```bash
npm ci
npm run dev
```

默认地址由终端输出，路径前缀为 `/ai-guide/`。完整校验（`npm run verify`）、浏览器测试与发布说明见 [WEBSITE.md](https://github.com/rockyflux/ai-guide/blob/main/WEBSITE.md)。

## 参与贡献

- [贡献指南](https://github.com/rockyflux/ai-guide/blob/main/CONTRIBUTING.md) — Fork → 改章节 Markdown → 本地预览 → PR
- [安全策略](https://github.com/rockyflux/ai-guide/blob/main/SECURITY.md)
- [Issues](https://github.com/rockyflux/ai-guide/issues) · [Discussions](https://github.com/rockyflux/ai-guide/discussions)

## 许可证

[MIT](https://github.com/rockyflux/ai-guide/blob/main/LICENSE)

---

如果这个仓库对你有帮助，欢迎点个 Star。
