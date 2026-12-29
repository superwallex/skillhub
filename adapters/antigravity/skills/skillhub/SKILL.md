---
name: skillhub
description: >-
  Open the SkillHub unified inventory and cheat-sheet dashboard to inspect plugins, skills, copyable prompts, project usage history, and cross-client sync gaps across Antigravity, Codex, and Claude. Trigger when the user asks to "open SkillHub", "list installed skills", "check how to use a plugin", "check cross-client gaps", or "打开 SkillHub" / "查看已装技能".
metadata:
  icon: dashboard
---

# SkillHub

Call `open_skillhub` to launch the unified dashboard for Antigravity, Codex, and Claude skills and plugins.

## Common Workflows

1. **Open Dashboard**: Call `open_skillhub` (optionally pass `project`, `category`, `client`, `query`, or `lang: "en" | "fr" | "de" | "es" | "pt" | "ja" | "ko" | "zh-CN" | "zh-TW"`).
2. **Summarize Fallback Guides**: When asked to refine guides, call `list_pending_summaries` and persist concise structured cheat sheets via `save_skillhub_summary`.
3. **Export Cheat Sheet**: Call `export_skillhub_guide` to output a Markdown reference.
