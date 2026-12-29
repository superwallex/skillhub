# SkillHub 클라이언트 어댑터

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | 한국어 | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

SkillHub는 의존성 없는 사전 빌드 런타임(`bundle/skillhub-mcp.mjs`)과 **Antigravity**, **Codex**, **Claude**용 마켓플레이스 매니페스트를 제공합니다.

## 마켓플레이스 및 패키지 설치 (권장)

- **Codex**: `codex plugin marketplace add superwallex/skillhub` -> `codex plugin add skillhub@superwallex-skillhub`
- **Claude Code**: `/plugin marketplace add superwallex/skillhub` -> `/plugin install skillhub@superwallex-skillhub`
- **Claude Desktop**: GitHub Releases에서 `rocky-skillhub-mcp.mcpb`를 다운로드한 뒤 더블 클릭해 설치합니다.

## 로컬 설치 스크립트 (`adapters/install.mjs`)

로컬에 클론한 저장소용:

```bash
# 파일을 쓰지 않고 대상 경로 미리 보기
node adapters/install.mjs --dry-run

# 3개 클라이언트 모두 설치(.bak-skillhub 백업 자동 생성)
node adapters/install.mjs --target all

# 또는 특정 클라이언트만 설치
node adapters/install.mjs --target antigravity
node adapters/install.mjs --target codex
node adapters/install.mjs --target claude
```
