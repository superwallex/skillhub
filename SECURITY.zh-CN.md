# 安全与隐私政策 (Security Policy)

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | [한국어](SECURITY.ko.md) | 简体中文 | [繁體中文](SECURITY.zh-TW.md)

## 数据处理原则

**SkillHub** 是一款纯本地运行的桌面级辅助工具：

1. **全本地扫描**：插件清单、技能文件与项目会话记录均仅在本机读取与索引，**不向任何外部服务器上报用户源码、对话历史、Token 或个人笔记**。
2. **敏感信息隔离**：扫描各类客户端配置文件（如 `config.toml`、`settings.json`）时，采用白名单机制仅读取已安装插件/技能标识与工作区路径，绝不解析、展示或缓存 API Key、环境变量密钥或账号凭证。
3. **只读安全边界**：默认对所有客户端目录执行只读扫描，用户个人备忘与摘要缓存仅写入 SkillHub 自有的独立本地存储目录（`~/.skillhub/`）。

## 漏洞反馈

如发现潜在安全风险或敏感信息泄露路径，请勿公开提交至普通 Issue，可通过仓库安全通告渠道（GitHub Security Advisories）私下联系维护者处理。
