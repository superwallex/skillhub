# SkillHub (`rocky-skillhub-mcp`)

> [English](README.md) | 简体中文

面向 **Antigravity、Codex 与 Claude（桌面端 & CLI）** 的纯本地统一技能与插件资产看板。

只需维护一套代码，即可同时盘点多个 AI 编码助手中已安装的插件、技能与项目实际使用情况，把零散的英文说明提纯为可一键复制触发口令的结构化速查手册。

---

## 核心能力

- **三端统一扫描**：自动索引 Antigravity（`~/.gemini/`）、多端共享目录（`~/.agents/skills/`）、Codex（`~/.codex/`）、Claude（`~/.claude/`）以及项目级 `.agents/skills/`、`AGENTS.md`、`CLAUDE.md` 配置。
- **结构化速查与口令复制**：提纯原理分工、子能力列表、可复制触发口令与避坑贴士；支持增量缓存与会话 AI 批量提炼。
- **跨端同步缺口提醒**：直观展示三端启用/缺失矩阵，并提供一行补装或共享目录迁移提示。
- **项目维度反查与会话跳转**：结合静态配置与历史会话日志统计各项目使用次数；在 Antigravity 内支持定位历史会话，在 Codex / Claude 内自动降级为复制会话 ID 或打开项目目录。
- **个人备忘本地持久化**：所有备注自动写入 `~/.skillhub/user-data.json`。
- **双语界面（默认英文）**：默认展示纯正英文界面，右上角支持一键切换 `中文` / `EN`。
- **零依赖单文件运行时**：已预打包为单文件 `bundle/skillhub-mcp.mjs`，通过插件市场拉取后无需 `npm install` 或手动编译即可直接运行。

---

## 极简安装与使用（免克隆 / 免手动改配置）

### 1. Codex（桌面端 & CLI）—— 插件市场直装

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

*（如后续发布到 npm：`codex mcp add skillhub -- npx -y rocky-skillhub-mcp`）*

**使用方式**：在 Codex 对话中直接说 `"Open SkillHub"`、`"Check cross-client sync gaps"` 或 `"Export a Markdown cheat sheet via SkillHub"`。

---

### 2. Claude Code（CLI & IDE）—— 插件市场直装

在 Claude Code 会话内运行：

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

或在终端运行：

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

*（如后续发布到 npm：`claude mcp add skillhub --scope user -- npx -y rocky-skillhub-mcp`）*

**使用方式**：运行 `claude mcp list` 或 `/plugin` 确认启用后，在会话中说 `"Open SkillHub dashboard"` 或 `"查看当前项目用到了哪些技能和插件"`。

---

### 3. Claude 桌面端（Claude Desktop）—— `.mcpb` 双击安装

1. 前往 [GitHub Releases](https://github.com/superwallex/skillhub/releases) 下载 **`rocky-skillhub-mcp.mcpb`**。
2. **双击 `.mcpb` 文件**，在弹出的桌面端提示窗口中点击安装即可（完全免手改 `claude_desktop_config.json`）。

*（本地也可执行 `npm run build && npm run build:mcpb` 生成 `dist/rocky-skillhub-mcp.mcpb`。）*

---

### 4. Antigravity

因仓库已预置零依赖单文件 `bundle/skillhub-mcp.mjs`，终端无需执行 `npm install`：

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

安装后即可从左侧全局栏、右侧边栏 `+` 菜单或对话中直接输入 `"Open SkillHub"` 打开看板。

---

## 隐私与安全边界

- **100% 本地只读扫描**：不向任何外部服务器上报源码、会话日志或配置信息。
- **白名单字段与正则脱敏**：读取各客户端配置文件时主动过滤 `env`、`apiKey`、`token`、`secret`、`password` 等敏感键，并对提取文本进行常见密钥格式脱敏。
- **独立存储**：用户备忘与缓存仅保存在 `~/.skillhub/`，绝不篡改 Antigravity / Codex / Claude 的原生启用状态。

---

## 开发、构建与发布

环境要求：Node.js `>= 20.0.0`（推荐 Node 22+）。

```bash
npm install
npm run lint
npm run build        # 重新打包 ui/app.html 与 bundle/skillhub-mcp.mjs
npm run build:mcpb   # 生成 dist/rocky-skillhub-mcp.mcpb
npm test             # 运行单元测试与端到端协议测试
```

后续如需发布至 npm（包名 `rocky-skillhub-mcp`）：

```bash
npm login
npm publish --access public
```

## 许可证

基于 [MIT License](LICENSE) 开源发布。
