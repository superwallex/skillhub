/**
 * 21 個內建外掛與技能速查卡：繁體中文（zh-TW）
 */
export const GUIDES_ZH_TW = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "主助手帶著完整上下文撰寫方案，再派發零歷史記憶的獨立子智能體評審團查漏洞、檢查程式碼與文件漂移。",
    quickCmd: "用 EGM 檢查目前專案文件漂移",
    principleTitle: "核心原理：大象與金魚的分工",
    principleSummary:
      "Elephant（大象 / 主對話）保留全部業務決策與專案背景；Goldfish（金魚 / 獨立子智能體）以零上下文審視文件與原始碼，避免自己審自己造成的盲區。",
    skillGroups: [
      {
        title: "1. 新功能從零梳理到落地（主流程）",
        items: [
          {
            title: "腦力激盪",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <需求描述>",
            desc: "先對齊邊界與方案取捨，再派發多視角獨立評審挑毛病，沉澱 concepts_brief.md。",
          },
          {
            title: "起草設計文件",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "按章節逐段起草技術方案 design_draft.md，每寫完一章停下來確認。",
          },
          {
            title: "多視角設計評審",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "調度架構、極簡、實作細節、可執行就緒度與可讀性等獨立角色集中檢核。",
          },
          {
            title: "消化評審意見",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "逐條審視評審意見，拍板修什麼、放行什麼，定稿後再寫程式。",
          },
        ],
      },
      {
        title: "2. 針對既有專案的常用工具",
        items: [
          {
            title: "檢查文件與程式碼漂移",
            code: "egm-drift-report",
            cmd: "用 EGM 檢查目前專案文件漂移",
            desc: "比對儲存庫文件與目前原始碼，列出程式已改但說明文件未同步的漂移清單。",
          },
          {
            title: "補齊程式碼庫目錄文件",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "按目錄遞迴掃描既有專案，自動產生或更新子模組說明文件。",
          },
          {
            title: "通用文件評審循環",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "針對規範、制度或一般文件，自選評審角色與標準執行多輪評審。",
          },
        ],
      },
    ],
    tips: [
      "如果桌面端輸入斜線指令未直接觸發，用自然語言說「用 EGM 檢查 docs/ 下的文件漂移」最穩。",
      "平時評審順手附上「按 P1/P2/P3 分級，P3 直接放行，最多複審 2 輪」，避免被枝節拖慢進度。",
      "在專案 AGENTS.md 中加上 EGM artifact directory: .dev/docs 可與 Codex 共用輸出目錄。",
    ],
  },
  "project-progress": {
    name: "專案進度 (project-progress)",
    summary:
      "彙總所有本機儲存庫的工作包與子包總進度，即時連動 Git main 提交與中台任務狀態，點一下直跳開發對話。",
    quickCmd: "開啟專案進度右側欄面板",
    principleTitle: "核心用途與連動邏輯",
    principleSummary:
      "解析各工作區專案總進度一覽表，將階段交付進度、Git 主幹狀態與中台背景任務偏差合一展示，並關聯歷史對話支援直接跳轉。",
    skillGroups: [
      {
        title: "主要使用入口",
        items: [
          {
            title: "開啟全螢幕或右側欄看板",
            code: "open_project_progress",
            cmd: "開啟專案進度右側欄面板",
            desc: "按工作包與子包縮排展示進度，隨時在右側邊欄切換專案。",
          },
          {
            title: "核對過審待合項目",
            code: "reconcile",
            cmd: "核對哪些工作包已過審待合入 main",
            desc: "篩出已過審未合入的交付項，並標出與中台狀態有差異的工作包。",
          },
        ],
      },
    ],
    tips: [
      "儲存庫內需存在里程碑進度表，或在 ~/.agent-autoloop/devloop/projects.json 中登記。",
    ],
  },
  "quota-dashboard": {
    name: "額度與流量看板 (quota-dashboard)",
    summary:
      "統計本週與上週同期消耗、5 小時視窗強度、各模型與子智能體管道拆解，精準排查最耗額度的對話。",
    quickCmd: "開啟全域額度與流量看板",
    principleTitle: "核心用途",
    principleSummary:
      "按步驟級時間戳記統計多維度額度消耗趨勢與快取命中率，方便定位推理鏈膨脹與錯用重型模型的子任務。",
    skillGroups: [
      {
        title: "主要入口",
        items: [
          {
            title: "開啟全域看板",
            code: "open_quota_dashboard",
            cmd: "開啟全域額度與流量看板",
            desc: "支援左側全螢幕與右側欄精簡版，按週/日/專案檢視消耗。",
          },
          {
            title: "匯出消耗週報",
            code: "export_quota_report",
            cmd: "匯出本週 AI 額度消耗週報",
            desc: "產生 Markdown 週報用於每週預算盤點。",
          },
        ],
      },
    ],
    tips: ["定期檢視管道拆解，常規編碼與建置子智能體盡量走輕量執行檔模型。"],
  },
  "xiaoma-director": {
    name: "編導分鏡與出片 (xiaoma-director)",
    summary:
      "依片種寫出包含時間碼、景別運鏡與旁白字幕的完整分鏡腳本，強制經節奏審片後出圖並匯出單頁 HTML。",
    quickCmd: "用 xiaoma-director 策劃一條 45 秒產品宣傳片並出分鏡表",
    principleTitle: "工作流程",
    principleSummary:
      "判定片種後按結構與節奏撰寫專業分鏡表；出圖前先跑節奏機檢與獨立導演審片，防止分鏡拖沓，最後渲染成可傳送的 HTML 分鏡板。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "策劃與出分鏡表",
            code: "storyboard",
            cmd: "用 xiaoma-director 策劃一條 45 秒產品宣傳片並出分鏡表",
            desc: "支援 TVC、品牌宣傳片、直式短劇、教學與 MG 動畫等 17 類片種。",
          },
          {
            title: "導演節奏審片與出圖",
            code: "render-board",
            cmd: "檢視目前分鏡節奏並匯出可傳送的單檔 HTML 分鏡板",
            desc: "產生每一鏡分鏡圖；若配置影片模型可逐鏡產片並做七維質檢。",
          },
        ],
      },
    ],
    tips: [
      "只想要單張 3×3 九宮格分鏡提示詞時改用 ai-storyboard。",
      "放在 ~/.agents/skills/ 目錄，Antigravity、Codex、Claude 三端通用。",
    ],
  },
  "social-writing": {
    name: "社群內容寫作 (social-writing)",
    summary:
      "將開發日誌或長文改寫為高傳播 X Thread、社群貼文或電子報，寫後自動過 5 項質檢與去 AI 味清單。",
    quickCmd: "用 social-writing 把本次版本更新改寫成英文 X Thread",
    principleTitle: "寫作與質檢機制",
    principleSummary:
      "先定敘事主線，按平台調性成稿後再跑去 AI 味與 5 項質檢，支援自動讀取專案級 marketing-context.md。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "開發日誌轉多平台內容",
            code: "social-rewrite",
            cmd: "用 social-writing 把本次版本更新改寫成 X Thread 與中文推廣文",
            desc: "自動調整開頭鉤子與口語節奏，剔除空洞模板句。",
          },
          {
            title: "草稿潤飾去 AI 味",
            code: "copy-review",
            cmd: "審一遍這段產品文案草稿，去掉生硬翻譯腔與空泛形容詞",
            desc: "保留真實細節與產品價值點。",
          },
        ],
      },
    ],
    tips: ["僅用於對外行銷與社群傳播，內部研發文件不建議使用。"],
  },
  "ui-ux-pro-max": {
    name: "介面視覺系統庫 (ui-ux-pro-max)",
    summary:
      "內建 80 套視覺風格、192 套產品配色與 120 條 UX 指南，先查設計系統再寫介面程式碼。",
    quickCmd: "結合 ui-ux-pro-max 為目前頁面制定配色與字級規範",
    principleTitle: "本機設計知識庫",
    principleSummary:
      "按產品類型檢索配色、字體搭配、元件規範及對比度清單，避免頁面做成千篇一律的 AI 預設漸層風。",
    skillGroups: [
      {
        title: "典型呼叫",
        items: [
          {
            title: "建立設計系統",
            code: "--design-system",
            cmd: "結合 ui-ux-pro-max 為目前看板制定配色、字級層次與間距規範",
            desc: "先輸出設計權杖與風格約束，再寫前端樣式。",
          },
          {
            title: "互動與對比度稽核",
            code: "ux-audit",
            cmd: "對照 ui-ux-pro-max 清單排查目前介面的視覺噪音與對比度問題",
            desc: "核查字體對比度、觸控目標與視覺一致性。",
          },
        ],
      },
    ],
    tips: ["移動至 ~/.agents/skills/ 後可自動同時供 Antigravity、Codex 與 Claude 使用。"],
  },
  "chrome-devtools": {
    name: "瀏覽器除錯工具集 (chrome-devtools)",
    summary:
      "接入 Chrome DevTools 診斷頁面 Cookie 登入態失效、首屏載入速度、記憶體洩漏與無障礙問題。",
    quickCmd: "用 cookie-debugging 排查目前頁面的登入回跳與 Cookie 問題",
    principleTitle: "適用場景",
    principleSummary:
      "當靜態程式碼看不出原因的執行期問題出現時（例如 401/403 迴圈跳轉、首屏卡頓、記憶體持續上升），直接連線真實瀏覽器抓取執行期資料。",
    skillGroups: [
      {
        title: "專項除錯技能",
        items: [
          {
            title: "Cookie 與登入態排錯",
            code: "cookie-debugging",
            cmd: "用 cookie-debugging 排查登入回跳後的 Session 遺失與 401 問題",
            desc: "檢查 Set-Cookie、SameSite 與跨網域驗證標頭。",
          },
          {
            title: "首屏載入速度最佳化",
            code: "debug-optimize-lcp",
            cmd: "用 debug-optimize-lcp 分析這個頁面首屏渲染慢的原因",
            desc: "定位阻塞渲染的資源與腳本。",
          },
          {
            title: "記憶體洩漏排查",
            code: "memory-leak-debugging",
            cmd: "用 memory-leak-debugging 比對堆積快照排查頁面記憶體增長",
            desc: "排查長時間執行頁面的記憶體佔用。",
          },
          {
            title: "無障礙與焦點檢查",
            code: "a11y-debugging",
            cmd: "用 a11y-debugging 檢查頁面鍵盤導覽與對比度",
            desc: "核查語意標籤與表單可達性。",
          },
        ],
      },
    ],
    tips: ["遇到空白頁面或連線失敗時可搭配 troubleshooting 排查瀏覽器除錯埠。"],
  },
  "frontend-design": {
    name: "前端審美與設計規範 (frontend-design)",
    summary:
      "在建構新頁面或重構介面樣式時提供明確的審美方向、字體排版約束與去模板化設計指引。",
    quickCmd: "用 frontend-design 重構這個頁面的排版與配色",
    principleTitle: "外掛與技能用途",
    principleSummary:
      "在動手寫元件與樣式前先確定設計主色調、字級層次與留白比例，確保最終頁面具備專業產品質感。",
    skillGroups: [
      {
        title: "呼叫方式",
        items: [
          {
            title: "重構頁面視覺與排版",
            code: "frontend-design",
            cmd: "用 frontend-design 參考目前桌面工作台風格重構頁面",
            desc: "適合新建登陸頁、工作台或重構既有粗糙樣式。",
          },
        ],
      },
    ],
    tips: ["做互動原型或看板介面時可與 ui-ux-pro-max 搭配查閱配色規範。"],
  },
  "agent-autoloop": {
    name: "自動化中台與背景調度 (agent-autoloop)",
    summary:
      "設定專案自動化規則、背景任務路由、多端評審管道（飛書/QQ/釘釘等）與多模型協同策略。",
    quickCmd: "幫我檢視或新增 agent-autoloop 的專案自動化規則",
    principleTitle: "中台架構協同",
    principleSummary:
      "統一管理事件觸發規則、專案測試檢查指令與管道簽核流程，讓長週期開發與巡檢任務在背景自動流轉。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "新增或調整專案規則",
            code: "agent-autoloop",
            cmd: "用 agent-autoloop 給目前專案加一條定時檢查或事件觸發規則",
            desc: "設定觸發條件、處理手冊、簽核管道與目標執行器。",
          },
        ],
      },
    ],
    tips: ["三端皆已設定同名技能，可直接從專案設定讀取 projects.json。"],
  },
  "dev-loop-handoff": {
    name: "開發需求背景交付 (dev-loop-handoff)",
    summary:
      "把目前對話已經討論清楚的需求與驗收標準直接交給自動化中台，在背景執行編碼、檢查與自動評審。",
    quickCmd: "把剛才定好的方案交給中台去開發並自檢",
    principleTitle: "交付流程",
    principleSummary:
      "目前對話對齊需求與邊界後，產生任務包移交中台工作流，在隔離分支跑通測試並經過獨立審查後再等待合入。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "派發背景開發任務",
            code: "dev-loop-handoff",
            cmd: "交給中台在背景開發這個功能，用 Codex 開發、Claude 審查",
            desc: "可指定開發與審查分工，自動產生規範的任務描述。",
          },
        ],
      },
    ],
    tips: ["移交前務必確認驗收標準（AC）與測試指令已清晰。"],
  },
  "doc-review-handoff": {
    name: "文件背景多方評審 (doc-review-handoff)",
    summary:
      "把已提交的設計方案、ADR 或約定文件交給背景中台，指定 Claude、Codex 或 Antigravity 做獨立評審。",
    quickCmd: "把這篇設計文件交給中台請 Codex 評審一輪",
    principleTitle: "非同步評審流",
    principleSummary:
      "無需在目前視窗枯等評審完成，中台非同步拉起獨立審稿人輸出結構化意見檔落回儲存庫，隨後回到對話集中消化。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "發起背景文件評審",
            code: "doc-review-handoff",
            cmd: "發起文件評審，請 Codex 評審 docs/designs/xxx.md",
            desc: "將意見回傳儲存庫約定目錄後繼續分析取捨。",
          },
        ],
      },
    ],
    tips: ["寫程式用 dev-loop-handoff，純設計或規範評審用 doc-review-handoff。"],
  },
  "deep-research": {
    name: "多角度深度調研 (deep-research)",
    summary:
      "拆分複雜議題並發起多路並行檢索與交叉驗證，彙整成結構清晰的深度對比研究報告。",
    quickCmd: "用 deep-research 對比調研這幾個技術方案的優缺點",
    principleTitle: "研究分工機制",
    principleSummary:
      "面對需要多維度取證的複雜問題，自動拆分調研維度並行查找，再由主視角彙總去蕪存菁並列出參考依據。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "多維技術或市場調研",
            code: "deep-research",
            cmd: "用 deep-research 深入調研並對比這 3 個方案的落地成本",
            desc: "適合競品對比、技術選型與複雜專題調查。",
          },
        ],
      },
    ],
    tips: ["簡單單點事實查詢直接提問即可，無需啟動多路深度調研。"],
  },
  "product-demo-video": {
    name: "產品展示影片剪輯 (product-demo-video)",
    summary:
      "策劃、剪輯並交付產品發布、功能錄影與官方素材混剪成片，包含動態片頭、章節配音、背景音樂與台標規範。",
    quickCmd: "用 product-demo-video 策劃並剪輯一條產品發布展示片",
    principleTitle: "成片交付管線",
    principleSummary:
      "將錄影或素材按結構拆為片頭、章節報幕、配音旁白與片尾台標，自動化合成節奏緊湊的展示影片。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "製作或調整產品展示片",
            code: "product-demo-video",
            cmd: "用 product-demo-video 把這幾段錄影合成為帶配音和片頭的展示影片",
            desc: "支援按固定規範產生或二次調整既有展示成片。",
          },
        ],
      },
    ],
    tips: ["提前準備好核心亮點台詞與乾淨的螢幕錄影片段，成片節奏更俐落。"],
  },
  "video-shotcraft": {
    name: "電影感產品宣傳片製作 (video-shotcraft)",
    summary:
      "結合鏡頭配方卡與真實網頁截圖，在本機合成帶 2.5D 運鏡、音樂卡點與音效設計的電影感產品影片。",
    quickCmd: "用 video-shotcraft 把這個網頁做成產品宣傳影片",
    principleTitle: "鏡頭配方驅動",
    principleSummary:
      "擷取網頁真實高解析度畫面作為素材，按已驗收模板編排 2.5D 推拉搖移與節奏卡點，透過 Remotion 直接渲染高幀率宣傳片。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "網頁轉電影感宣傳片",
            code: "video-shotcraft",
            cmd: "用 video-shotcraft 把目前前端頁面做成 30 秒產品宣傳片",
            desc: "支援複用 Ink Press 等模板及單個高光動效鏡頭。",
          },
        ],
      },
    ],
    tips: ["先啟動本機前端開發伺服器，高解析度截圖效果最真實。"],
  },
  "modern-web-guidance": {
    name: "現代 Web 標準規範庫 (modern-web-guidance)",
    summary:
      "在寫彈窗、表格、暗黑模式、表單校驗與瀏覽器原生特性前優先檢索最新標準做法，規避過時寫法。",
    quickCmd: "先查 modern-web-guidance 再實作這個互動彈窗",
    principleTitle: "標準檢索機制",
    principleSummary:
      "寫 HTML/CSS/前端互動前按具體元件能力檢索目前瀏覽器最佳實踐與降級策略，避免引入不必要的重型第三方函式庫。",
    skillGroups: [
      {
        title: "適用場景",
        items: [
          {
            title: "查現代瀏覽器原生實作",
            code: "modern-web-guidance",
            cmd: "檢索 modern-web-guidance 關於輕量彈窗與剪貼簿按鈕的規範",
            desc: "涵蓋無障礙、表單自動填入、錨點定位、安全與效能。",
          },
        ],
      },
    ],
    tips: ["後端介面或純命令列工具開發無需觸發此技能。"],
  },
  "design-taste-frontend": {
    name: "高質感登陸頁設計 (design-taste-frontend)",
    summary:
      "專注打造無 AI 模板味的企業官網、產品登陸頁與軟體展示站，強調克制版面、真實截圖與瀏覽器驗收。",
    quickCmd: "用 design-taste-frontend 重新打磨這個產品官網首頁",
    principleTitle: "反模板化準則",
    principleSummary:
      "一屏聚焦一個核心表達、對齊邊距與真實產品截圖，杜絕千篇一律的紫藍漸層卡片堆疊。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "重構官網或產品展示頁",
            code: "design-taste-frontend",
            cmd: "用 design-taste-frontend 最佳化這個登陸頁的質感與資訊節奏",
            desc: "適用 React / Next.js / 靜態 HTML 等前端專案。",
          },
        ],
      },
    ],
    tips: ["需要高密度管理後台設計時可配合 ui-ux-pro-max 使用。"],
  },
  "ui-ux-designer": {
    name: "介面互動與線框設計 (ui-ux-designer)",
    summary:
      "協助梳理介面資訊架構、線框佈局、可用性標準與完整設計系統規範。",
    quickCmd: "用 ui-ux-designer 規劃這個新頁面的資訊層級與互動流程",
    principleTitle: "設計流程",
    principleSummary:
      "從使用者核心操作路徑出發規劃介面骨架、狀態回饋與無障礙細節，再進入視覺細節打磨。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "輸出互動方案與設計規範",
            code: "ui-ux-designer",
            cmd: "用 ui-ux-designer 給出這個工作台的互動線框與層級建議",
            desc: "涵蓋導覽邏輯、空態錯誤態與響應式佈局。",
          },
        ],
      },
    ],
    tips: ["放在 ~/.agents/skills/ 下，三端皆可直接呼叫。"],
  },
  "aceternity-ui": {
    name: "動效元件庫整合 (aceternity-ui)",
    summary:
      "提供 100+ React/Next.js 與 Tailwind 動態元件指南，涵蓋首屏視差、3D 卡片與微互動動效排查。",
    quickCmd: "結合 aceternity-ui 給產品首屏加一個克制的互動展示區",
    principleTitle: "元件整合指南",
    principleSummary:
      "協助正確引入動態元件並處理動畫效能、相依性相容及 shadcn CLI 安裝問題。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "動效元件整合與排錯",
            code: "aceternity-ui",
            cmd: "參考 aceternity-ui 實作這個產品特性展示動效",
            desc: "適合科技類官網與產品首屏亮點展示。",
          },
        ],
      },
    ],
    tips: ["營運管理後台保持簡潔，避免過度堆疊全螢幕重動效。"],
  },
  "3d-web-experience": {
    name: "Web 3D 互動體驗 (3d-web-experience)",
    summary:
      "建構或除錯基於 Three.js、React Three Fiber 或 Spline 的網頁 3D 場景、載入效能與降級方案。",
    quickCmd: "用 3d-web-experience 排查這個網頁 3D 場景的載入卡頓",
    principleTitle: "3D 場景工程規範",
    principleSummary:
      "重點審核模型資源體積、貼圖壓縮、相機控制邊界、行動端降級與幀率穩定性。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "搭建或審查 Web 3D 場景",
            code: "3d-web-experience",
            cmd: "用 3d-web-experience 檢查目前 3D 展廳的模型載入與降級邏輯",
            desc: "確保弱網與低配裝置下仍能平滑展示。",
          },
        ],
      },
    ],
    tips: ["3D 資源務必做好首屏兜底佔位圖與卸載時的 GPU 記憶體釋放。"],
  },
  gcalendar: {
    name: "Google 日曆助手 (gcalendar)",
    summary:
      "讀取、建立與調整 Google Calendar 日程，排查時段衝突、專注時間塊或與會人空檔。",
    quickCmd: "檢視我今天和明天在 Google Calendar 上的日程安排",
    principleTitle: "日曆連接能力",
    principleSummary:
      "直接讀寫已授權帳號的日程事件與忙閒狀態，支援解析日程連結與匯入 ICS 檔案。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "查詢日程與空檔",
            code: "gcalendar",
            cmd: "幫我查一下明天下午有哪些空檔可以安排 1 小時評審會",
            desc: "自動檢查衝突並考量時區差異。",
          },
        ],
      },
    ],
    tips: ["僅用於日曆日程，郵件與群聊請改用對應信箱或協作工具。"],
  },
  gmail: {
    name: "Gmail 郵件助手 (gmail)",
    summary:
      "檢索收件匣、歸納長郵件往來、起草與傳送郵件、管理標籤及下載附件。",
    quickCmd: "在 Gmail 裡檢索最近一週未讀的重要工作郵件",
    principleTitle: "郵件處理能力",
    principleSummary:
      "支援關鍵字搜尋、對話串閱讀、草稿整理與附件提取，適合快速梳理收件匣積壓資訊。",
    skillGroups: [
      {
        title: "常用指令",
        items: [
          {
            title: "收件匣歸納與起草回覆",
            code: "gmail",
            cmd: "總結今天收到的客戶郵件並幫我起草一封確認回覆草稿",
            desc: "先產生草稿供人工確認後再寄出，避免誤發。",
          },
        ],
      },
    ],
    tips: ["寄出對外郵件前建議先存為草稿供人工複核。"],
  },
};
