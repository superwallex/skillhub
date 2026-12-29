/**
 * 21 built-in plugin & skill guides: Korean (ko)
 */
export const GUIDES_KO = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "메인 세션의 전체 문맥으로 설계 문서를 작성한 뒤, 이전 기록이 없는 독립 리뷰 서브에이전트로 논리 공백과 문서-코드 괴리를 점검합니다.",
    quickCmd: "EGM으로 현재 프로젝트의 문서와 코드 괴리를 점검해 줘",
    principleTitle: "핵심 원리: 코끼리와 금붕어의 역할 분담",
    principleSummary:
      "Elephant(메인 세션)는 업무 배경과 의사결정을 유지하고, Goldfish(독립 리뷰어)는 선입견 없는 상태에서 문서와 소스 코드를 검토해 사각지대를 줄입니다.",
    skillGroups: [
      {
        title: "1. 신규 기능 설계 워크플로",
        items: [
          {
            title: "브레인스토밍",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <기능 설명>",
            desc: "범위와 트레이드오프를 정리하고 독립 리뷰 피드백을 concepts_brief.md에 모읍니다.",
          },
          {
            title: "설계 문서 초안 작성",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "섹션별 확인을 거치며 design_draft.md를 단계적으로 작성합니다.",
          },
          {
            title: "다각도 설계 리뷰",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "아키텍처, 간결성, 구현 준비도, 문체 관점의 독립 리뷰어를 병렬 호출합니다.",
          },
          {
            title: "리뷰 의견 정리",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "각 지적 사항의 수정·수용 여부를 결정하고 코딩 전 설계를 확정합니다.",
          },
        ],
      },
      {
        title: "2. 기존 코드베이스 점검 도구",
        items: [
          {
            title: "괴리 리포트",
            code: "egm-drift-report",
            cmd: "EGM을 사용해 이 저장소의 문서와 코드 괴리를 확인해 줘",
            desc: "저장소 문서와 현재 구현을 대조해 오래된 명세를 찾아냅니다.",
          },
          {
            title: "디렉터리 문서 자동 생성",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "하위 디렉터리를 재귀 스캔해 모듈별 README를 생성·갱신합니다.",
          },
          {
            title: "범용 리뷰 루프",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "임의의 명세서나 정책 문서에 대해 역할과 기준을 골라 다회차 리뷰를 실행합니다.",
          },
        ],
      },
    ],
    tips: [
      "데스크톱 UI에서 슬래시 명령이 바로 트리거되지 않으면 'EGM으로 docs/ 문서 괴리 확인해 줘'처럼 자연어로 요청하세요.",
      "'P1/P2/P3로 분류하고 P3는 통과, 최대 2라운드'를 덧붙이면 불필요한 반복을 막을 수 있습니다.",
      "AGENTS.md에 'EGM artifact directory: .dev/docs'를 지정하면 다른 클라이언트와 산출물 경로를 공유할 수 있습니다.",
    ],
  },
  "project-progress": {
    name: "프로젝트 진행 현황 (project-progress)",
    summary:
      "로컬 저장소 전반의 작업 패키지 진행 상황을 집계하고 Git main 커밋 및 백그라운드 작업 상태와 연동합니다.",
    quickCmd: "프로젝트 진행 현황 사이드 패널 열어 줘",
    principleTitle: "동작 및 연동 방식",
    principleSummary:
      "프로젝트 마일스톤 표를 파싱해 Git main 이력 및 백그라운드 작업 상태와 대조하고 관련 과거 세션으로 바로 연결합니다.",
    skillGroups: [
      {
        title: "주요 작업",
        items: [
          {
            title: "진행 보드 열기",
            code: "open_project_progress",
            cmd: "프로젝트 진행 현황 사이드 패널 열어 줘",
            desc: "프로젝트별 작업 패키지와 하위 항목의 단계별 진행률을 확인합니다.",
          },
          {
            title: "병합 대기 항목 대조",
            code: "reconcile",
            cmd: "리뷰 완료 후 main에 아직 병합되지 않은 패키지를 확인해 줘",
            desc: "리뷰 통과 후 미병합 항목과 상태 불일치를 표시합니다.",
          },
        ],
      },
    ],
    tips: [
      "저장소에 마일스톤 마크다운 표가 있거나 ~/.agent-autoloop/devloop/projects.json에 등록되어 있어야 합니다.",
    ],
  },
  "quota-dashboard": {
    name: "할당량 및 사용량 보드 (quota-dashboard)",
    summary:
      "주간·5시간 단위 토큰 소비량, 모델별 비중, 캐시 적중률, 고비용 세션을 분석합니다.",
    quickCmd: "전체 할당량 및 사용량 대시보드 열어 줘",
    principleTitle: "비용 및 캐시 진단",
    principleSummary:
      "단계별 토큰 타임스탬프와 캐시 읽기 비율을 집계해 과도한 추론 루프나 중량 모델 오용을 찾아냅니다.",
    skillGroups: [
      {
        title: "주요 작업",
        items: [
          {
            title: "할당량 보드 열기",
            code: "open_quota_dashboard",
            cmd: "전체 할당량 및 사용량 대시보드 열어 줘",
            desc: "프로젝트·모델별 주간/일간/5시간 토큰 추이를 확인합니다.",
          },
          {
            title: "주간 리포트 내보내기",
            code: "export_quota_report",
            cmd: "이번 주 AI 할당량 사용 리포트를 내보내 줘",
            desc: "주간 예산 점검용 Markdown 요약을 생성합니다.",
          },
        ],
      },
    ],
    tips: ["정기적으로 채널별 비중을 점검하고 일반 빌드·테스트 서브에이전트는 경량 모델로 배정하세요."],
  },
  "xiaoma-director": {
    name: "영상 스토리보드 디렉터 (xiaoma-director)",
    summary:
      "17개 영상 형식에 맞춰 타임코드·카메라 워크·내레이션이 담긴 스토리보드를 작성하고 리듬 검수 후 단일 HTML 보드로 내보냅니다.",
    quickCmd: "xiaoma-director로 45초 제품 출시 홍보 영상 스토리보드 기획해 줘",
    principleTitle: "제작 파이프라인",
    principleSummary:
      "영상 유형을 판별해 샷 리스트를 작성하고 이미지 생성 전 템포 자동 점검과 감독 리뷰를 거쳐 공유 가능한 HTML 보드를 생성합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "기획 및 스토리보드 작성",
            code: "storyboard",
            cmd: "xiaoma-director로 45초 제품 프로모 영상 스토리보드 만들어 줘",
            desc: "광고, 브랜드 영상, 숏폼, 튜토리얼, 모션그래픽 등 17개 형식을 지원합니다.",
          },
          {
            title: "리듬 검수 및 HTML 내보내기",
            code: "render-board",
            cmd: "현재 스토리보드 템포를 검수하고 단일 HTML 스토리보드로 내보내 줘",
            desc: "컷별 이미지를 생성하며 영상 모델 연동 시 7가지 품질 점검으로 클립을 생성합니다.",
          },
        ],
      },
    ],
    tips: [
      "단일 3×3 그리드 이미지 프롬프트만 필요하다면 ai-storyboard를 사용하세요.",
      "~/.agents/skills/에 저장되어 Antigravity, Codex, Claude에서 공통으로 동작합니다.",
    ],
  },
  "social-writing": {
    name: "소셜 콘텐츠 작성 (social-writing)",
    summary:
      "릴리스 노트나 긴 글을 설득력 있는 X 스레드·포스트로 재구성하고 서사 구조 및 AI 말투 제거 5대 점검을 수행합니다.",
    quickCmd: "social-writing으로 이번 릴리스 노트를 영문 X 스레드로 바꿔 줘",
    principleTitle: "서사 구조 및 품질 게이트",
    principleSummary:
      "작성 전 핵심 서사를 정하고 플랫폼 톤에 맞춰 초안을 쓴 뒤 5단계 검수로 기계적인 상투어를 제거합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "릴리스 노트를 X 스레드로 변환",
            code: "social-rewrite",
            cmd: "social-writing으로 최신 릴리스 노트를 읽기 좋은 X 스레드로 재작성해 줘",
            desc: "도입 훅을 강화하고 공허한 수식어를 정리합니다.",
          },
          {
            title: "초안 다듬기",
            code: "copy-review",
            cmd: "이 제품 공지 초안을 리뷰해서 어색한 AI 표현을 자연스럽게 고쳐 줘",
            desc: "구체적인 사실과 사용자 가치를 유지합니다.",
          },
        ],
      },
    ],
    tips: ["대외 제품 홍보 및 소셜 게시물 전용이며 내부 개발 문서에는 사용하지 마세요."],
  },
  "ui-ux-pro-max": {
    name: "UI/UX 디자인 인텔리전스 (ui-ux-pro-max)",
    summary:
      "80개 시각 스타일, 192개 컬러 팔레트, 120개 UX 가이드라인을 내장해 코딩 전 일관된 디자인 시스템을 수립합니다.",
    quickCmd: "ui-ux-pro-max로 이 화면의 색상 팔레트와 타이포그래피 토큰을 정의해 줘",
    principleTitle: "로컬 디자인 시스템 참조",
    principleSummary:
      "제품 도메인에 맞는 배색, 폰트 조합, 대비 규칙을 조회해 천편일률적인 템플릿 UI를 방지합니다.",
    skillGroups: [
      {
        title: "대표 활용",
        items: [
          {
            title: "디자인 시스템 정의",
            code: "--design-system",
            cmd: "ui-ux-pro-max로 색상, 타이포그래피 위계, 간격 규칙을 정해 줘",
            desc: "스타일시트 작성 전에 일관된 디자인 토큰을 산출합니다.",
          },
          {
            title: "UX 및 대비 감사",
            code: "ux-audit",
            cmd: "ui-ux-pro-max 기준으로 현재 인터페이스의 시각 노이즈와 대비를 점검해 줘",
            desc: "접근성 대비, 터치 영역, 시각 일관성을 검증합니다.",
          },
        ],
      },
    ],
    tips: ["~/.agents/skills/로 이동하면 Antigravity, Codex, Claude에서 자동 공유됩니다."],
  },
  "chrome-devtools": {
    name: "브라우저 개발자 도구 모음 (chrome-devtools)",
    summary:
      "실제 브라우저 세션에 연결해 쿠키·인증 리다이렉트, LCP 병목, 메모리 누수, 접근성 이슈를 진단합니다.",
    quickCmd: "cookie-debugging으로 이 페이지의 인증 리다이렉트와 세션 쿠키를 점검해 줘",
    principleTitle: "런타임 브라우저 진단",
    principleSummary:
      "정적 코드만으로 파악하기 어려운 401/403 루프, 초기 렌더링 지연, 힙 메모리 증가를 실시간으로 분석합니다.",
    skillGroups: [
      {
        title: "포함된 스킬",
        items: [
          {
            title: "쿠키 및 인증 디버깅",
            code: "cookie-debugging",
            cmd: "cookie-debugging으로 401/403 리다이렉트와 Set-Cookie 헤더를 추적해 줘",
            desc: "SameSite, Partitioned 쿠키와 인증 세션 상태를 점검합니다.",
          },
          {
            title: "LCP 로딩 최적화",
            code: "debug-optimize-lcp",
            cmd: "debug-optimize-lcp로 초기 렌더링이 느린 원인을 찾아 줘",
            desc: "렌더링 차단 스크립트와 최대 콘텐츠 페인트를 프로파일링합니다.",
          },
          {
            title: "메모리 누수 진단",
            code: "memory-leak-debugging",
            cmd: "memory-leak-debugging으로 힙 스냅샷을 비교해 잔류 객체를 찾아 줘",
            desc: "분리된 DOM 노드와 누적되는 리스너를 탐지합니다.",
          },
          {
            title: "접근성 감사",
            code: "a11y-debugging",
            cmd: "a11y-debugging으로 키보드 탐색과 ARIA 시맨틱을 점검해 줘",
            desc: "시맨틱 랜드마크, 포커스 상태, 명도 대비를 확인합니다.",
          },
        ],
      },
    ],
    tips: ["브라우저 연결이나 페이지 이동이 실패하면 troubleshooting 스킬을 함께 사용하세요."],
  },
  "frontend-design": {
    name: "프론트엔드 디자인 가이드 (frontend-design)",
    summary:
      "새 페이지 구축이나 UI 개편 시 의도적인 미적 방향, 타이포그래피 원칙, 탈템플릿 디자인 지침을 제공합니다.",
    quickCmd: "frontend-design으로 이 페이지의 타이포그래피와 레이아웃을 다듬어 줘",
    principleTitle: "디자인 철학",
    principleSummary:
      "컴포넌트 구현 전 통일된 시각 톤, 여백 리듬, 명확한 정보 위계를 먼저 확립합니다.",
    skillGroups: [
      {
        title: "활용법",
        items: [
          {
            title: "페이지 비주얼 리팩터링",
            code: "frontend-design",
            cmd: "frontend-design으로 이 대시보드를 깔끔한 데스크톱 팔레트로 재설계해 줘",
            desc: "랜딩 페이지, 워크벤치, 프로토타입 고도화에 적합합니다.",
          },
        ],
      },
    ],
    tips: ["체계적인 색상표나 UX 체크리스트가 필요하면 ui-ux-pro-max와 함께 사용하세요."],
  },
  "agent-autoloop": {
    name: "에이전트 자동화 오케스트레이터 (agent-autoloop)",
    summary:
      "백그라운드 자동화 규칙, 프로젝트 검증 명령, 승인 채널, 멀티 에이전트 라우팅을 구성합니다.",
    quickCmd: "이 프로젝트의 agent-autoloop 자동화 규칙을 확인하거나 추가해 줘",
    principleTitle: "백그라운드 오케스트레이션",
    principleSummary:
      "이벤트 트리거, 테스트 훅, 승인 채널을 중앙 관리해 장기 개발과 점검 작업을 자동으로 실행합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "프로젝트 규칙 설정",
            code: "agent-autoloop",
            cmd: "agent-autoloop으로 이 저장소에 정기 점검이나 이벤트 트리거 규칙을 추가해 줘",
            desc: "트리거 조건, 실행 매뉴얼, 승인 채널, 대상 실행기를 설정합니다.",
          },
        ],
      },
    ],
    tips: ["3개 클라이언트 모두 설정되어 있으며 projects.json에서 프로젝트 정의를 읽어옵니다."],
  },
  "dev-loop-handoff": {
    name: "백그라운드 개발 핸드오프 (dev-loop-handoff)",
    summary:
      "대화에서 확정한 명세와 완료 기준을 백그라운드 실행기로 넘겨 구현·검증·자동 리뷰를 진행합니다.",
    quickCmd: "합의한 명세를 백그라운드 dev-loop로 넘겨 구현과 리뷰를 진행해 줘",
    principleTitle: "비동기 실행 흐름",
    principleSummary:
      "요구사항과 인수 기준이 확정되면 격리 브랜치 파이프라인으로 작업을 패키징해 자동 코딩과 리뷰를 실행합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "구현 및 리뷰 위임",
            code: "dev-loop-handoff",
            cmd: "이 기능을 백그라운드 dev-loop로 넘겨 Codex로 구현하고 Claude로 리뷰해 줘",
            desc: "개발·리뷰 역할을 지정하고 자동 테스트 검증까지 실행합니다.",
          },
        ],
      },
    ],
    tips: ["인계 전 인수 기준(AC)과 테스트 명령이 명확한지 확인하세요."],
  },
  "doc-review-handoff": {
    name: "비동기 문서 리뷰 핸드오프 (doc-review-handoff)",
    summary:
      "커밋된 설계 문서나 ADR을 백그라운드에 전달해 Claude, Codex, Antigravity의 독립 리뷰를 받습니다.",
    quickCmd: "이 설계 문서를 비동기 Codex 리뷰로 보내 줘",
    principleTitle: "비동기 리뷰 파이프라인",
    principleSummary:
      "백그라운드에서 독립 리뷰어를 실행하고 구조화된 리뷰 결과를 저장소에 기록해 추후 검토할 수 있게 합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "백그라운드 문서 리뷰 요청",
            code: "doc-review-handoff",
            cmd: "docs/designs/xxx.md에 대해 비동기 Codex 리뷰를 요청해 줘",
            desc: "지정된 산출물 디렉터리에 리뷰 결과를 저장합니다.",
          },
        ],
      },
    ],
    tips: ["코드 작업은 dev-loop-handoff, 문서 리뷰는 doc-review-handoff를 사용하세요."],
  },
  "deep-research": {
    name: "다각도 심층 리서치 (deep-research)",
    summary:
      "복잡한 주제를 병렬 서브에이전트 조사로 분해하고 근거를 교차 검증해 구조화된 비교 리포트를 작성합니다.",
    quickCmd: "deep-research로 이 기술 옵션들의 트레이드오프를 비교 조사해 줘",
    principleTitle: "병렬 조사 및 종합",
    principleSummary:
      "광범위한 조사를 독립 관점으로 분할 탐색하고 상충하는 근거를 정리해 증거 기반 결론을 도출합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "기술 비교 조사",
            code: "deep-research",
            cmd: "deep-research로 이 3가지 접근법의 구현 비용과 리스크를 비교해 줘",
            desc: "아키텍처 선정, 시장 조사, 심층 감사에 적합합니다.",
          },
        ],
      },
    ],
    tips: ["단순 사실 확인은 deep-research 없이 바로 질문하세요."],
  },
  "product-demo-video": {
    name: "제품 데모 영상 편집 (product-demo-video)",
    summary:
      "화면 녹화와 공식 소스를 바탕으로 인트로, 챕터 카드, 내레이션, BGM, 브랜드 로고가 포함된 제품 데모 영상을 제작합니다.",
    quickCmd: "product-demo-video로 이 녹화 영상들을 제품 출시 데모로 편집해 줘",
    principleTitle: "제작 파이프라인",
    principleSummary:
      "원본 녹화를 인트로·챕터·내레이션·배경음악·아웃트로 구조로 편집해 완성도 높은 데모 영상을 만듭니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "데모 영상 구성",
            code: "product-demo-video",
            cmd: "product-demo-video로 이 화면 녹화들을 내레이션 데모 영상으로 합쳐 줘",
            desc: "신규 런칭 영상 제작과 기존 편집본 보정을 모두 지원합니다.",
          },
        ],
      },
    ],
    tips: ["핵심 대본과 깔끔한 화면 녹화를 미리 준비하면 편집 품질이 높아집니다."],
  },
  "video-shotcraft": {
    name: "시네마틱 제품 영상 (video-shotcraft)",
    summary:
      "샷 레시피 카드와 실제 웹 스크린샷으로 2.5D 카메라 무빙과 비트 싱크 사운드가 적용된 홍보 영상을 만듭니다.",
    quickCmd: "video-shotcraft로 이 웹 앱을 30초 프로모 영상으로 만들어 줘",
    principleTitle: "레시피 기반 모션",
    principleSummary:
      "실제 UI를 고해상도로 캡처해 Remotion에서 음악 비트에 맞춘 2.5D 카메라 연출로 렌더링합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "웹 페이지를 프로모 영상으로 변환",
            code: "video-shotcraft",
            cmd: "video-shotcraft로 현재 프론트엔드에서 30초 제품 소개 영상을 생성해 줘",
            desc: "Ink Press 같은 검증 템플릿과 개별 샷 카드를 재사용할 수 있습니다.",
          },
        ],
      },
    ],
    tips: ["고해상도 UI 캡처를 위해 로컬 개발 서버를 먼저 실행해 두세요."],
  },
  "modern-web-guidance": {
    name: "모던 웹 표준 가이드 (modern-web-guidance)",
    summary:
      "다이얼로그, 팝오버, 폼, CSS 레이아웃, 접근성, Core Web Vitals의 최신 브라우저 표준을 구현 전에 조회합니다.",
    quickCmd: "이 팝오버와 복사 버튼을 구현하기 전에 modern-web-guidance를 확인해 줘",
    principleTitle: "최신 표준 조회",
    principleSummary:
      "구식 CSS/JS 패턴 대신 최신 브라우저 지원 범위와 폴백 전략이 포함된 표준 방식을 안내합니다.",
    skillGroups: [
      {
        title: "대표 활용",
        items: [
          {
            title: "네이티브 웹 패턴 조회",
            code: "modern-web-guidance",
            cmd: "접근성 높은 드롭다운과 복사 버튼 규칙을 modern-web-guidance에서 찾아 줘",
            desc: "다이얼로그, 폼, 자동완성, 앵커 포지셔닝, 보안, CWV를 다룹니다.",
          },
        ],
      },
    ],
    tips: ["백엔드 SQL, CLI 도구나 인프라 작업에는 호출하지 마세요."],
  },
  "design-taste-frontend": {
    name: "절제된 프론트엔드 디자인 (design-taste-frontend)",
    summary:
      "AI 템플릿 느낌을 배제하고 일관된 시각 체계, 실제 제품 화면, 브라우저 마감 검증으로 완성도 높은 웹사이트를 제작합니다.",
    quickCmd: "design-taste-frontend로 이 제품 랜딩 페이지를 다듬어 줘",
    principleTitle: "시각적 절제",
    principleSummary:
      "단일 디자인 시스템, 균형 잡힌 화면 호흡, 실제 이미지 중심으로 과도한 카드 남발을 방지합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "랜딩 페이지 리디자인",
            code: "design-taste-frontend",
            cmd: "design-taste-frontend로 이 랜딩 페이지의 레이아웃과 카피 완성도를 높여 줘",
            desc: "React, Next.js, Vue, Svelte, Astro 및 정적 HTML을 지원합니다.",
          },
        ],
      },
    ],
    tips: ["고밀도 관리자 대시보드는 ui-ux-pro-max와 병행하는 것이 좋습니다."],
  },
  "ui-ux-designer": {
    name: "UI/UX 와이어프레임 및 시스템 (ui-ux-designer)",
    summary:
      "정보 구조, 와이어프레임, 접근성 기준, 재사용 가능한 컴포넌트 시스템을 설계합니다.",
    quickCmd: "ui-ux-designer로 이 새 페이지의 레이아웃과 인터랙션 흐름을 구성해 줘",
    principleTitle: "설계 프로세스",
    principleSummary:
      "시각 구현 전에 핵심 사용자 여정, 빈 상태·오류 상태, 반응형 분기점을 먼저 정리합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "와이어프레임 및 위계 계획",
            code: "ui-ux-designer",
            cmd: "ui-ux-designer로 이 보드의 와이어프레임과 상태 설계를 제안해 줘",
            desc: "탐색 구조, 접근성, 반응형 동작을 포괄합니다.",
          },
        ],
      },
    ],
    tips: ["~/.agents/skills/에 위치해 3개 클라이언트 모두에서 공유됩니다."],
  },
  "aceternity-ui": {
    name: "Aceternity UI 컴포넌트 (aceternity-ui)",
    summary:
      "히어로 패럴랙스, 인터랙티브 카드 등 100개 이상의 React/Next.js + Tailwind 애니메이션 블록 통합을 안내합니다.",
    quickCmd: "aceternity-ui로 절제된 인터랙티브 히어로 쇼케이스를 추가해 줘",
    principleTitle: "컴포넌트 통합",
    principleSummary:
      "Tailwind v4 및 shadcn CLI 호환 이슈를 해결하면서 부드러운 애니메이션 성능을 유지하도록 돕습니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "애니메이션 섹션 통합",
            code: "aceternity-ui",
            cmd: "aceternity-ui로 인터랙티브 기능 하이라이트 섹션을 구현해 줘",
            desc: "마케팅 페이지와 제품 히어로 영역에 적합합니다.",
          },
        ],
      },
    ],
    tips: ["운영 대시보드는 차분하게 유지하고 무거운 전체 화면 효과 중첩은 피하세요."],
  },
  "3d-web-experience": {
    name: "Web 3D 익스피리언스 (3d-web-experience)",
    summary:
      "Three.js, React Three Fiber, Spline 기반 3D 씬의 에셋 용량, 카메라 제어, 폴백, FPS 성능을 구축·감사합니다.",
    quickCmd: "3d-web-experience로 이 3D 씬의 로딩 속도와 폴백 동작을 점검해 줘",
    principleTitle: "3D 씬 엔지니어링",
    principleSummary:
      "메시 압축, 텍스처 크기, 오빗 제한, 저사양 폴백 및 GPU 메모리 해제를 점검합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "Web 3D 씬 감사",
            code: "3d-web-experience",
            cmd: "3d-web-experience로 모델 로딩과 폴백 처리 로직을 최적화해 줘",
            desc: "저사양 기기와 느린 네트워크에서도 안정적인 프레임과 대체 화면을 보장합니다.",
          },
        ],
      },
    ],
    tips: ["언마운트 시 지오메트리·텍스처 해제와 기본 포스터 폴백을 반드시 확인하세요."],
  },
  gcalendar: {
    name: "Google 캘린더 (gcalendar)",
    summary:
      "Google Calendar 일정 조회·생성·수정, 충돌 확인, 집중 시간 블록 및 시간대 조율을 지원합니다.",
    quickCmd: "오늘과 내일 내 Google 캘린더 일정을 확인해 줘",
    principleTitle: "캘린더 연동",
    principleSummary:
      "권한이 부여된 캘린더의 일정, 가능 시간대, 참석 응답 및 ICS 가져오기를 처리합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "빈 시간대 찾기",
            code: "gcalendar",
            cmd: "내일 오후 Google 캘린더에서 1시간 비어 있는 시간대를 찾아 줘",
            desc: "참석자 일정과 시간대 차이를 자동으로 확인합니다.",
          },
        ],
      },
    ],
    tips: ["이메일이나 채팅 메시지는 Gmail 등 해당 도구를 사용하세요."],
  },
  gmail: {
    name: "Gmail 어시스턴트 (gmail)",
    summary:
      "받은편지함 검색, 긴 스레드 요약, 라벨 관리, 답장 초안 작성 및 첨부파일 다운로드를 지원합니다.",
    quickCmd: "지난 일주일간 읽지 않은 중요 업무 메일을 Gmail에서 검색해 줘",
    principleTitle: "이메일 워크플로",
    principleSummary:
      "스레드를 검색·요약하고 검토용 답장 초안을 작성하며 첨부파일을 추출합니다.",
    skillGroups: [
      {
        title: "자주 쓰는 프롬프트",
        items: [
          {
            title: "요약 및 답장 초안 작성",
            code: "gmail",
            cmd: "오늘 받은 중요 메일을 요약하고 확인 답장 초안을 작성해 줘",
            desc: "오발송을 막기 위해 먼저 초안으로 저장합니다.",
          },
        ],
      },
    ],
    tips: ["외부 회신은 발송 전 반드시 초안으로 저장해 검토하세요."],
  },
};
