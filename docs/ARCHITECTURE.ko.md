# SkillHub 기술 아키텍처

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | [日本語](ARCHITECTURE.ja.md) | 한국어 | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. 핵심 설계: 단일 코어 + 3개 클라이언트 동시 마운트

Antigravity, Codex, Claude Code용으로 3개의 별도 코드베이스를 개발·유지보수하지 않기 위해, SkillHub는 개방형 **MCP Apps(SEP-1865)** 표준을 채택해 **단일 코드베이스로 3개 클라이언트를 모두 지원**합니다:

```text
SkillHub 단일 코어 저장소
├── shared/          # 로컬 읽기 전용 스캐너 (3개 클라이언트 폴더 + 세션 로그 + 메모/요약 캐시)
├── ui/              # 단일 페이지 대시보드 UI (MCP Apps JSON-RPC 기반 데스크톱 워크벤치 스타일)
├── server/          # 로컬 MCP 서버 (ui:// 리소스 및 다중 호스트 메타데이터 등록)
└── adapters/        # 동일한 서버 진입점을 각 클라이언트에 연결하는 설치 스크립트 및 매니페스트
```

## 2. 클라이언트 호환성 및 단계적 기능 축소 전략

1. **통합 리소스 및 진입점 메타데이터**:
   - `ui://skillhub/board.html`을 `mimeType: "text/html;profile=mcp-app"`으로 제공합니다.
   - 도구 `_meta`에 표준 `ui.resourceUri`, Antigravity 사이드바 진입점(`global` 및 `aux_pane`을 지원하는 `"com.google.antigravity/ui"`), OpenAI 위젯 힌트를 충돌 없이 함께 선언합니다.
2. **호스트 기능에 따른 우아한 폴백**:
   - **Antigravity**: 사이드바 아이콘에서 바로 대시보드를 열고 프로젝트 사용 기록에서 당시 세션으로 직접 이동할 수 있습니다.
   - **Codex / Claude (Desktop & CLI)**: 동일한 로컬 런타임(`bundle/skillhub-mcp.mjs` 또는 `server/index.mjs`)을 연결해 같은 대시보드를 표시하며, 세션 이동 기능이 없는 환경에서는 자동으로 '세션 ID 복사 / 프로젝트 폴더 열기'로 전환됩니다.
3. **반응형 레이아웃 전환**:
   - 컨테이너 너비에 따라 1열(좁은 사이드 패널)과 2열(전체 화면 패널) 사이를 자동으로 전환합니다.
