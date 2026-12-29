# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | 简体中文 | [繁體中文](README.zh-TW.md)

面向 **Antigravity、Codex 与 Claude（桌面端 & CLI）** 的纯本地统一技能与插件资产看板。

当同时使用多个 AI 编码助手并安装大量插件与技能后，很容易忘记各自的名称、触发口令以及哪些项目用过它们。**SkillHub** 通过单一本地工作台同时盘点三端资产，将零散的 `SKILL.md` 与 `plugin.json` 提纯为结构化速查卡与可一键复制的触发口令。

![SkillHub 看板总览](docs/screenshots/dashboard-overview.png)

---

## 核心特性

- **三端统一扫描**：自动索引 Antigravity（`~/.gemini/`）、多端共享目录（`~/.agents/skills/`）、Codex（`~/.codex/`）、Claude（`~/.claude/`）以及项目级 `.agents/skills/`、`AGENTS.md`、`CLAUDE.md` 配置。
- **结构化速查与口令复制**：清晰展示核心原理、分组子能力、可一键复制触发口令及实用避坑贴士。
- **跨端同步缺口提醒**：直观标注每个插件/技能在 Antigravity、Codex、Claude 的启用状态，并为存在缺口的条目提供补装或共享命令。
- **项目维度反查与会话跳转**：结合静态配置与本地会话记录统计各项目调用次数；在 Antigravity 内支持直跳当时会话，在 Codex / Claude 内自动降级为复制会话 ID 或打开项目目录。
- **个人备忘本地持久化**：常用参数与使用笔记自动保存至 `~/.skillhub/user-data.json`。
- **9 国语言界面（默认英文）**：内置英、法、德、西、葡、日、韩、简体中文、繁体中文，通过顶栏语言下拉菜单一键切换并本地持久化。

<details>
<summary>查看技能详情与口令速查页截图</summary>

![SkillHub 详情指南页](docs/screenshots/asset-detail.png)

</details>

---

## 安装与使用

本地运行需安装 **Node.js `>= 20.0.0`**（推荐 Node 22+）；Claude Desktop 可直接使用 `.mcpb` 桌面扩展包安装。仓库已内置预构建零依赖单文件 `bundle/skillhub-mcp.mjs`，克隆后无需执行 `npm install` 即可直接安装使用。

| 客户端 | 是否支持 | 推荐安装方式 | 本地脚本参数 |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` 后运行 `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code（CLI & IDE）** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex（桌面端 & CLI）** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | 从 Releases 下载 `rocky-skillhub-mcp.mcpb` 双击安装 | — |

> **一次同时安装三端（克隆仓库后）**：先运行 `node adapters/install.mjs --dry-run` 预览目标路径，再执行 `node adapters/install.mjs --target all`（修改已有配置前会自动生成 `.bak-skillhub` 备份）。

### 1. Codex（桌面端 & CLI）

通过插件市场直接安装：

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**使用方式**：
- 在 Codex 桌面端或 CLI 对话中直接提问：
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code（CLI & IDE）

在 Claude Code 会话内运行：

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

或在系统终端运行：

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**使用方式**：
- 运行 `/plugin` 或 `claude mcp list` 确认 `skillhub` 已启用；
- 在会话中提问：*"Open SkillHub dashboard"* 或 *"查看当前项目用到了哪些技能和插件"*。

---

### 3. Claude 桌面端（Claude Desktop）

1. 前往 [GitHub Releases](https://github.com/superwallex/skillhub/releases) 下载 **`rocky-skillhub-mcp.mcpb`**。
2. **双击 `.mcpb` 文件**，在弹窗中点击安装即可使用（无需手动编辑 `claude_desktop_config.json`）。

---

### 4. Antigravity

克隆仓库并执行安装脚本：

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**使用方式**：
- 从左侧全局栏、右侧边栏 `+` 菜单打开 **SkillHub**，或在对话中直接输入 *"Open SkillHub"*。
- 在详情页的项目使用记录中点击 **Open Session**，即可定位回当时的 Antigravity 会话。

---

## 隐私与安全机制

SkillHub **100% 本地运行**，对现有客户端配置保持**严格只读**：

1. **零云端上传**：绝不向外发送源码、提示词、会话日志或资产列表。
2. **白名单读取**：读取 `~/.gemini/config/config.json`、`~/.codex/config.toml`、`~/.claude/settings.json` 时仅提取插件开关与项目路径，自动忽略 `env`、`apiKey`、`token`、`secret`、`password` 等敏感字段。
3. **密钥正则脱敏**：解析 `SKILL.md` / `README.md` 时自动过滤常见密钥与凭证格式。
4. **独立数据存储**：个人备忘与缓存仅保存在 `~/.skillhub/` 目录下。
5. **受控目录打开**：打开本地目录操作仅允许访问已索引资产与项目路径白名单。

更多说明请参阅 [SECURITY.zh-CN.md](SECURITY.zh-CN.md)。

---

## 本地开发

```bash
npm install
npm run lint
npm run build        # 构建 ui/app.html 与独立服务端 bundle
npm run build:mcpb   # 生成 dist/rocky-skillhub-mcp.mcpb
npm test             # 运行单元测试与集成测试
```

## 相关文档

- [技术架构设计](docs/ARCHITECTURE.zh-CN.md)
- [客户端挂载适配器说明](adapters/README.zh-CN.md)
- [参与贡献指南](CONTRIBUTING.zh-CN.md)
- [安全与隐私政策](SECURITY.zh-CN.md)

## 许可证

基于 [MIT License](LICENSE) 开源发布。
