# 기여 가이드 (Contributing)

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | [日本語](CONTRIBUTING.ja.md) | 한국어 | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

**SkillHub**에 관심을 가져주셔서 감사합니다! Issue 제보, 새로운 클라이언트 디렉터리 어댑터 추가, UX 개선 제안을 언제든 환영합니다.

## 개발 원칙

1. **핵심 로직과 클라이언트 어댑터 분리**: 클라이언트 공통 스캔·파싱·캐시 로직은 `shared/`와 `ui/`에 두고, 사이드바 진입점이나 세션 이동 프로토콜 같은 호스트별 차이만 `server/` 또는 `adapters/`에서 가볍게 처리합니다.
2. **기존 클라이언트 설정에 대한 엄격한 읽기 전용 원칙**: 이 도구는 읽기 전용 자산 조회 및 프로젝트 연결 대시보드입니다. Antigravity / Codex / Claude의 활성화 또는 설치 설정 파일을 직접 수정하지 마세요.
3. **명확한 문구와 절제된 UI**: 불필요한 내부 프로토콜 용어를 노출하지 않고, 사용자에게 직관적인 설명과 실용적인 프롬프트를 제공합니다.

## Pull Request 절차

1. 저장소를 Fork한 뒤 `main`에서 기능 브랜치를 생성합니다(예: `feat/codex-session-parser`).
2. 로컬에서 타입 검사, 빌드 및 테스트가 모두 통과하는지 확인합니다(`npm run lint && npm run build && npm test`).
3. PR 템플릿에 맞춰 변경 목적, 영향 범위, 검증 결과를 작성한 뒤 Pull Request를 제출해 주세요.
