# 보안 정책 (Security Policy)

> [English](SECURITY.md) | [Français](SECURITY.fr.md) | [Deutsch](SECURITY.de.md) | [Español](SECURITY.es.md) | [Português](SECURITY.pt.md) | [日本語](SECURITY.ja.md) | 한국어 | [简体中文](SECURITY.zh-CN.md) | [繁體中文](SECURITY.zh-TW.md)

## 데이터 처리 원칙

**SkillHub**는 100% 로컬에서 실행되는 데스크톱 보조 도구입니다:

1. **완전 로컬 스캔**: 플러그인 매니페스트, 스킬 파일 및 프로젝트 세션 로그는 모두 사용자 기기 내부에서만 읽고 색인합니다. **소스 코드, 대화 기록, 토큰 또는 개인 메모를 어떠한 외부 서버로도 전송하지 않습니다.**
2. **민감 정보 격리**: 클라이언트 설정 파일(`config.toml`, `settings.json` 등)을 스캔할 때는 허용 목록 방식을 사용하여 설치된 플러그인/스킬 식별자와 작업 공간 경로만 읽으며, API 키, 환경 변수 시크릿 또는 계정 자격 증명은 절대 파싱·표시·캐시하지 않습니다.
3. **읽기 전용 안전 경계**: 모든 어시스턴트 디렉터리는 읽기 전용으로 스캔합니다. 개인 메모와 요약 캐시는 SkillHub 전용 로컬 저장소(`~/.skillhub/`)에만 기록됩니다.

## 취약점 제보

잠재적인 보안 위험이나 민감 정보 노출 경로를 발견한 경우 공개 Issue로 등록하지 마시고, 저장소의 GitHub Security Advisories 채널을 통해 비공개로 제보해 주세요.
