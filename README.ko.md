# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | [日本語](README.ja.md) | 한국어 | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

**Antigravity, Codex, Claude(Desktop & CLI)** 를 위한 100% 로컬 기반 통합 **스킬 및 플러그인 인벤토리·치트시트 대시보드**입니다.

여러 AI 코딩 어시스턴트에 수많은 플러그인과 스킬을 설치하다 보면 각 도구의 역할, 호출 프롬프트, 사용 프로젝트를 잊기 쉽습니다. **SkillHub**는 3개 클라이언트를 하나의 로컬 워크벤치에서 통합 색인해 흩어진 `SKILL.md`와 `plugin.json`을 검색 가능한 보드, 원클릭 복사 프롬프트, 클라이언트 간 동기화 누락 알림으로 정리해 줍니다.

![SkillHub 대시보드 개요](docs/screenshots/dashboard-overview.png)

---

## 주요 기능

- **3개 클라이언트 통합 스캔**: Antigravity(`~/.gemini/`), 공유 스킬(`~/.agents/skills/`), Codex(`~/.codex/`), Claude(`~/.claude/`) 및 프로젝트별 `.agents/skills/`, `AGENTS.md`, `CLAUDE.md` 설정을 자동 색인합니다.
- **구조화된 치트시트 & 프롬프트 복사**: 각 플러그인과 스킬의 핵심 요약, 그룹별 명령어, 원클릭 복사 프롬프트, 실전 팁을 한눈에 보여줍니다.
- **클라이언트 간 동기화 매트릭스**: Antigravity, Codex, Claude에서의 활성화 상태를 표시하고 누락된 클라이언트에 대한 동기화·공유 명령을 제공합니다.
- **프로젝트별 사용 현황 & 세션 추적**: 정적 설정과 로컬 세션 로그(Antigravity `transcript.jsonl`, Codex `sessions/*.jsonl`)를 연결해 프로젝트별 사용 기록을 표시합니다.
- **로컬 개인 메모 자동 저장**: 자주 쓰는 옵션과 주의사항을 `~/.skillhub/user-data.json`에 자동 저장합니다.
- **9개 언어 UI 지원(기본 영어)**: English, Français, Deutsch, Español, Português, 日本語, 한국어, 简体中文, 繁體中文을 상단 언어 선택 메뉴에서 전환·저장할 수 있습니다.

<details>
<summary>자산 상세 및 명령어 치트시트 화면 보기</summary>

![SkillHub 자산 상세](docs/screenshots/asset-detail.png)

</details>

---

## 설치 및 사용 방법

로컬 실행에는 **Node.js `>= 20.0.0`**(Node 22+ 권장)이 필요하며, Claude Desktop에서는 `.mcpb` 데스크톱 패키지를 바로 설치할 수 있습니다. 의존성 없는 사전 빌드 파일 `bundle/skillhub-mcp.mjs`가 포함되어 있어 클론 후 `npm install` 없이 바로 설치할 수 있습니다.

| 클라이언트 | 지원 여부 | 권장 설치 방법 | 로컬 스크립트 |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` 후 `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code (CLI & IDE)** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex (Desktop & CLI)** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Releases에서 `rocky-skillhub-mcp.mcpb` 다운로드 후 더블 클릭 | — |

> **3개 클라이언트 한 번에 설치(클론 후)**: `node adapters/install.mjs --dry-run`으로 대상 경로를 먼저 확인한 뒤 `node adapters/install.mjs --target all`을 실행하세요(기존 설정 수정 전 `.bak-skillhub` 백업을 자동 생성합니다).

### 1. Codex (Desktop & CLI)

GitHub 플러그인 마켓플레이스에서 설치:

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**사용법**:
- Codex Desktop 또는 CLI에서 다음과 같이 요청하세요:
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code (CLI & IDE)

Claude Code 세션 내에서 실행:

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

또는 터미널에서 실행:

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**사용법**:
- `/plugin` 또는 `claude mcp list`로 `skillhub` 활성화를 확인합니다.
- 대화창에서 *"Open SkillHub dashboard"* 또는 *"이 프로젝트에서 사용 중인 스킬과 플러그인을 보여 줘"*라고 물어보세요.

---

### 3. Claude Desktop

1. [GitHub Releases](https://github.com/superwallex/skillhub/releases)에서 **`rocky-skillhub-mcp.mcpb`**를 다운로드합니다.
2. `.mcpb` 파일을 **더블 클릭**하면 Claude Desktop에 바로 설치됩니다.

---

### 4. Antigravity

저장소를 클론하고 설치 스크립트를 실행합니다:

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**사용법**:
- 왼쪽 전역 사이드바, 오른쪽 사이드 패널 `+` 메뉴 또는 대화창에 *"Open SkillHub"*를 입력해 실행합니다.
- 프로젝트 사용 기록에서 **세션 열기**를 클릭하면 해당 Antigravity 대화로 이동할 수 있습니다.

---

## 개인정보 보호 및 보안

SkillHub는 **100% 로컬에서 실행**되며 기존 클라이언트 설정을 **읽기 전용**으로만 접근합니다:

1. **네트워크 전송 없음**: 소스 코드, 프롬프트, 세션 로그, 자산 목록이 외부로 전송되지 않습니다.
2. **허용 목록 기반 설정 읽기**: `~/.gemini/config/config.json`, `~/.codex/config.toml`, `~/.claude/settings.json`에서 플러그인 활성 여부와 프로젝트 경로만 읽고 `env`, `apiKey`, `token`, `secret`, `password`, `credentials`는 무시합니다.
3. **민감 정보 자동 마스킹**: 추출한 Markdown 텍스트는 표시·캐싱 전 시크릿 패턴을 가립니다.
4. **격리된 로컬 저장소**: 개인 메모와 요약 캐시는 `~/.skillhub/`에만 저장됩니다.
5. **허용 경로 기반 폴더 열기**: 로컬 폴더 열기는 색인된 경로로 엄격히 제한됩니다.

자세한 내용은 [SECURITY.ko.md](SECURITY.ko.md)를 참고하세요.

---

## 로컬 개발

```bash
npm install
npm run lint
npm run build        # ui/app.html 및 독립 실행 서버 번들 빌드
npm run build:mcpb   # dist/rocky-skillhub-mcp.mcpb 생성
npm test             # 단위 및 통합 테스트 실행
```

## 관련 문서

- [기술 아키텍처](docs/ARCHITECTURE.ko.md)
- [클라이언트 어댑터 및 로컬 설치 가이드](adapters/README.ko.md)
- [기여 가이드](CONTRIBUTING.ko.md)
- [보안 정책](SECURITY.ko.md)

## 라이선스

[MIT License](LICENSE)로 배포됩니다.
