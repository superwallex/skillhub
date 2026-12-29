# 参与贡献 (Contributing)

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | [한국어](CONTRIBUTING.ko.md) | 简体中文 | [繁體中文](CONTRIBUTING.zh-TW.md)

感谢关注与支持 **SkillHub**！欢迎提交 Issue、新客户端目录适配或交互体验改进。

## 开发原则

1. **保持核心与端侧解耦**：跨客户端扫描、解析、缓存逻辑统一放在 `shared/` 与 `ui/`；客户端特有差异（如侧边栏入口、会话跳转协议）仅在 `server/` 或 `adapters/` 中做轻量适配。
2. **严格只读，绝不破坏原客户端配置**：本工具定位为只读资产速查与项目关联看板，不要跨软件直接改写 Antigravity / Codex / Claude 的启用或安装配置文件。
3. **信息纯度与界面克制**：面向用户展示清晰的业务文案与实用口令，避免暴露冗余底层协议术语。

## 提交流程

1. Fork 本仓库并从 `main` 创建特性分支（如 `feat/codex-session-parser`）。
2. 完成代码后请确保本地类型检查、构建与测试全部通过（`npm run lint && npm run build && npm test`）。
3. 按照 PR 模板说明变更目的、影响范围与验证结果后提交 Pull Request。
