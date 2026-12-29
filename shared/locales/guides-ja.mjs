/**
 * 21 built-in plugin & skill guides: Japanese (ja)
 */
export const GUIDES_JA = {
  egm: {
    name: "Elephant-Goldfish Model (EGM)",
    summary:
      "メインセッションの文脈で仕様を起草し、履歴を持たない独立レビュー用サブエージェントで設計の抜け漏れやドキュメント乖離を検出します。",
    quickCmd: "EGM で現在のプロジェクトのドキュメント乖離をチェックして",
    principleTitle: "基本原理：象と金魚の役割分担",
    principleSummary:
      "Elephant（メインセッション）は業務背景や判断経緯を保持し、Goldfish（独立レビュアー）は先入観ゼロの状態で設計書とコードを監査して見落としを防ぎます。",
    skillGroups: [
      {
        title: "1. 設計から確定までの標準フロー",
        items: [
          {
            title: "ブレインストーミング",
            code: "egm-brainstorm",
            cmd: "/egm:egm-brainstorm <機能の概要>",
            desc: "スコープとトレードオフを整理し、独立レビューの指摘を concepts_brief.md に集約します。",
          },
          {
            title: "設計書の起草",
            code: "egm-draft",
            cmd: "/egm:egm-draft",
            desc: "チェックポイントを挟みながら design_draft.md をセクションごとに作成します。",
          },
          {
            title: "多角レビュー",
            code: "egm-review",
            cmd: "/egm:egm-review docs/designs/xxx.md",
            desc: "アーキテクチャ、簡潔性、実装準備度、文章品質の観点で独立レビュアーを並列実行します。",
          },
          {
            title: "指摘のトリアージ",
            code: "egm-resolve",
            cmd: "/egm:egm-resolve",
            desc: "各指摘を修正するか見送るか判断し、実装前に仕様を確定します。",
          },
        ],
      },
      {
        title: "2. 既存コードベース向けユーティリティ",
        items: [
          {
            title: "乖離レポート",
            code: "egm-drift-report",
            cmd: "EGM を使ってこのリポジトリのコードとドキュメントの乖離を確認して",
            desc: "リポジトリ内のドキュメントと現在の実装を突き合わせ、陳腐化した箇所を洗い出します。",
          },
          {
            title: "ディレクトリ README 自動生成",
            code: "egm-bootstrap",
            cmd: "/egm:egm-bootstrap",
            desc: "サブディレクトリを再帰的に走査し、モジュール単位の README を生成・更新します。",
          },
          {
            title: "汎用レビューループ",
            code: "egm-review-loop",
            cmd: "/egm:egm-review-loop",
            desc: "任意の仕様書や規約ドキュメントに対し、観点を選んで複数ラウンドのレビューを実行します。",
          },
        ],
      },
    ],
    tips: [
      "デスクトップ UI でスラッシュコマンドが反応しない場合は「EGM で docs/ の乖離を調べて」と自然文で依頼するのが確実です。",
      "「P1/P2/P3 に分類し、P3 は通過、最大 2 ラウンド」と添えると細かい指摘ループを防げます。",
      "AGENTS.md に 'EGM artifact directory: .dev/docs' を書くと他クライアントと出力先を共有できます。",
    ],
  },
  "project-progress": {
    name: "プロジェクト進捗 (project-progress)",
    summary:
      "ローカルリポジトリ横断で作業パッケージの進捗を集計し、Git main の履歴やバックグラウンドタスクと連動表示します。",
    quickCmd: "プロジェクト進捗のサイドパネルを開いて",
    principleTitle: "連携と同期の仕組み",
    principleSummary:
      "各プロジェクトの進捗管理表を解析し、Git main ブランチの状態やバックグラウンド実行状況と照合して過去のセッションへ直接遷移できます。",
    skillGroups: [
      {
        title: "主な操作",
        items: [
          {
            title: "進捗ボードを開く",
            code: "open_project_progress",
            cmd: "プロジェクト進捗のサイドパネルを開いて",
            desc: "ワークパッケージとサブタスクの進捗をプロジェクト単位で確認します。",
          },
          {
            title: "マージ待ち項目の確認",
            code: "reconcile",
            cmd: "レビュー完了済みで main 未マージのパッケージを確認して",
            desc: "レビュー済み未マージの項目やステータス不整合を一覧化します。",
          },
        ],
      },
    ],
    tips: [
      "リポジトリ内に進捗一覧表があるか、~/.agent-autoloop/devloop/projects.json に登録されている必要があります。",
    ],
  },
  "quota-dashboard": {
    name: "クォータ＆使用量ボード (quota-dashboard)",
    summary:
      "週次・5時間枠のトークン消費量、モデル別内訳、キャッシュヒット率、高コストなセッションを可視化します。",
    quickCmd: "グローバルのクォータ・使用量ダッシュボードを開いて",
    principleTitle: "コストとキャッシュ診断",
    principleSummary:
      "ステップ単位のトークン記録とキャッシュ読込率を集計し、冗長な推論ループや重量モデルの過剰利用を特定します。",
    skillGroups: [
      {
        title: "主な操作",
        items: [
          {
            title: "クォータボードを開く",
            code: "open_quota_dashboard",
            cmd: "グローバルのクォータ・使用量ダッシュボードを開いて",
            desc: "週次・日次・5時間枠の推移をプロジェクト別・モデル別に確認します。",
          },
          {
            title: "週次レポート出力",
            code: "export_quota_report",
            cmd: "今週の AI クォータ使用量レポートを出力して",
            desc: "予算振り返り用の Markdown サマリーを生成します。",
          },
        ],
      },
    ],
    tips: ["定型的なビルドやテスト担当のサブエージェントは軽量モデルへ割り当てると消費を抑えられます。"],
  },
  "xiaoma-director": {
    name: "映像コンテ＆制作ディレクター (xiaoma-director)",
    summary:
      "17種類の映像ジャンルに対応し、タイムコード・カメラワーク・ナレーション付き絵コンテを作成、テンポ監査後に単一 HTML を出力します。",
    quickCmd: "xiaoma-director で 45 秒のプロダクト紹介動画の絵コンテを企画して",
    principleTitle: "制作パイプライン",
    principleSummary:
      "映像種別を判定してショットリストを作成し、画像生成前にテンポ自動チェックと監督レビューを通してから共有可能な HTML ボードを出力します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "企画と絵コンテ作成",
            code: "storyboard",
            cmd: "xiaoma-director で 45 秒の製品プロモ動画の絵コンテを作って",
            desc: "CM、ブランド映像、縦型ショート、チュートリアル、MG アニメ等 17 ジャンルに対応。",
          },
          {
            title: "テンポ監査と HTML 出力",
            code: "render-board",
            cmd: "現在の絵コンテのテンポを監査して単一 HTML ボードを出力して",
            desc: "カットごとの画像を生成し、動画モデル設定時は7項目品質チェック付きでクリップ化します。",
          },
        ],
      },
    ],
    tips: [
      "3×3 グリッドの単一プロンプトだけ欲しい場合は ai-storyboard を利用してください。",
      "~/.agents/skills/ に配置されているため、Antigravity・Codex・Claude の 3 ツール共通で使えます。",
    ],
  },
  "social-writing": {
    name: "SNS コンテンツ執筆 (social-writing)",
    summary:
      "リリースノートや記事を訴求力の高い X スレッドや投稿へ書き換え、物語構成と AI 臭除去の 5 項目チェックを実行します。",
    quickCmd: "social-writing で今回のリリースノートを英語の X スレッドにして",
    principleTitle: "構成設計と品質ゲート",
    principleSummary:
      "執筆前に一本のストーリー軸を定め、媒体に合わせてトーンを調整した上で定型 AI 表現を削ぎ落とします。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "リリースノートを X スレッド化",
            code: "social-rewrite",
            cmd: "social-writing で最新リリースの変更点を読みやすい X スレッドに書き換えて",
            desc: "冒頭のフックを磨き、空虚なテンプレート表現を除去します。",
          },
          {
            title: "下書きのブラッシュアップ",
            code: "copy-review",
            cmd: "この製品告知の下書きをレビューして不自然な AI 表現を直して",
            desc: "具体的なディテールとユーザー価値を残して自然な文体に整えます。",
          },
        ],
      },
    ],
    tips: ["対外告知や SNS 投稿向けです。社内技術ドキュメントには使用しないでください。"],
  },
  "ui-ux-pro-max": {
    name: "UI/UX デザイン知識ベース (ui-ux-pro-max)",
    summary:
      "80 種のスタイル、192 種のカラーパレット、120 項目の UX ガイドラインを内蔵し、実装前に一貫したデザインシステムを策定します。",
    quickCmd: "ui-ux-pro-max でこの UI の配色とタイポグラフィ規約を定義して",
    principleTitle: "ローカルデザイン参照库",
    principleSummary:
      "プロダクト種別ごとに適切な配色・フォント組・コントラスト基準を検索し、画一的なテンプレート画面を防ぎます。",
    skillGroups: [
      {
        title: "主な使い方",
        items: [
          {
            title: "デザインシステム定義",
            code: "--design-system",
            cmd: "ui-ux-pro-max を使って配色・文字階層・余白ルールを設計して",
            desc: "スタイル実装前に一貫したデザイントークンを出力します。",
          },
          {
            title: "UX・コントラスト監査",
            code: "ux-audit",
            cmd: "ui-ux-pro-max の基準で現在の UI の視覚ノイズとコントラストを監査して",
            desc: "アクセシビリティ対比・操作領域・一貫性を検証します。",
          },
        ],
      },
    ],
    tips: ["~/.agents/skills/ に移すと Antigravity・Codex・Claude で自動共有されます。"],
  },
  "chrome-devtools": {
    name: "ブラウザ開発者ツール群 (chrome-devtools)",
    summary:
      "実ブラウザに接続し、Cookie・認証リダイレクト、LCP 遅延、メモリリーク、アクセシビリティ問題を診断します。",
    quickCmd: "cookie-debugging でこのページの認証リダイレクトと Cookie を調査して",
    principleTitle: "ランタイム診断",
    principleSummary:
      "静的コード解析では追えない 401/403 ループ、初期描画の詰まり、ヒープ増加を実ブラウザから直接計測します。",
    skillGroups: [
      {
        title: "含まれるスキル",
        items: [
          {
            title: "Cookie・認証デバッグ",
            code: "cookie-debugging",
            cmd: "cookie-debugging で 401/403 リダイレクトと Set-Cookie ヘッダを追跡して",
            desc: "SameSite・Partitioned 属性やセッション状態を検証します。",
          },
          {
            title: "LCP 読み込み最適化",
            code: "debug-optimize-lcp",
            cmd: "debug-optimize-lcp で初回描画が遅い原因を特定して",
            desc: "レンダリング阻害リソースと最大コンテンツ描画を分析します。",
          },
          {
            title: "メモリリーク診断",
            code: "memory-leak-debugging",
            cmd: "memory-leak-debugging でヒープスナップショットを比較して残留オブジェクトを探して",
            desc: "解放されない DOM ノードやイベントリスナーを検出します。",
          },
          {
            title: "アクセシビリティ監査",
            code: "a11y-debugging",
            cmd: "a11y-debugging でキーボード操作と ARIA 構造をチェックして",
            desc: "セマンティック HTML、フォーカス移動、コントラストを確認します。",
          },
        ],
      },
    ],
    tips: ["ブラウザ接続やページ遷移に失敗する場合は troubleshooting スキルを併用してください。"],
  },
  "frontend-design": {
    name: "フロントエンド意匠ガイド (frontend-design)",
    summary:
      "新規 UI 構築や刷新時に明確なビジュアル方針・タイポグラフィ規律・脱テンプレート制約を提供します。",
    quickCmd: "frontend-design でこのページのタイポグラフィとレイアウトを洗練して",
    principleTitle: "デザイン方針",
    principleSummary:
      "コンポーネント実装前に統一されたトーン、余白のリズム、明快な情報階層を設計します。",
    skillGroups: [
      {
        title: "使い方",
        items: [
          {
            title: "UI ビジュアル刷新",
            code: "frontend-design",
            cmd: "frontend-design でこのダッシュボードを端正なデスクトップ調に再設計して",
            desc: "ランディングページや業務ボードの品質引き上げに最適です。",
          },
        ],
      },
    ],
    tips: ["体系的な配色や UX チェックが必要なときは ui-ux-pro-max と組み合わせてください。"],
  },
  "agent-autoloop": {
    name: "エージェント自動化オーケストレータ (agent-autoloop)",
    summary:
      "バックグラウンド自動化ルール、検証コマンド、承認通知チャネル、マルチエージェント経路を設定します。",
    quickCmd: "このプロジェクトの agent-autoloop 自動化ルールを確認または追加して",
    principleTitle: "バックグラウンド運用",
    principleSummary:
      "イベントトリガー、テスト検証フック、承認ルートを一元管理し、長時間の開発や巡回作業を自律実行します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "プロジェクトルール設定",
            code: "agent-autoloop",
            cmd: "agent-autoloop でこのリポジトリに定期チェックまたはイベントルールを追加して",
            desc: "トリガー条件、手順書、承認チャネル、実行エージェントを設定します。",
          },
        ],
      },
    ],
    tips: ["3 クライアント共通で利用でき、projects.json から設定を読み込みます。"],
  },
  "dev-loop-handoff": {
    name: "バックグラウンド開発ハンドオフ (dev-loop-handoff)",
    summary:
      "会話で確定した仕様と受入条件をバックグラウンド実行基盤へ引き渡し、実装・検証・レビューを自動化します。",
    quickCmd: "合意した仕様をバックグラウンドの dev-loop に渡して実装とレビューを進めて",
    principleTitle: "非同期実行フロー",
    principleSummary:
      "チャットで要件と受入基準を確定したあと、隔離ブランチ上の自動実装・テスト・独立レビュー工程へタスクを投入します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "実装とレビューの投入",
            code: "dev-loop-handoff",
            cmd: "この機能を dev-loop に渡して Codex で実装、Claude でレビューして",
            desc: "実装担当とレビュー担当を指定し、自動テスト付きで回します。",
          },
        ],
      },
    ],
    tips: ["引き渡す前に受入基準（AC）とテストコマンドを明確にしておくと失敗が減ります。"],
  },
  "doc-review-handoff": {
    name: "非同期ドキュメントレビュー (doc-review-handoff)",
    summary:
      "コミット済みの設計書や ADR をバックグラウンドに渡し、Claude・Codex・Antigravity による独立レビューを実施します。",
    quickCmd: "この設計書をバックグラウンドで Codex にレビュー依頼して",
    principleTitle: "非同期レビュー基盤",
    principleSummary:
      "独立レビュアーを裏側で起動し、構造化された指摘ファイルをリポジトリへ戻してから対話で判断できます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "ドキュメントレビュー依頼",
            code: "doc-review-handoff",
            cmd: "docs/designs/xxx.md の非同期レビューを Codex に依頼して",
            desc: "所定の成果物ディレクトリへレビュー結果を保存します。",
          },
        ],
      },
    ],
    tips: ["コード実装は dev-loop-handoff、設計書や規約のレビューは doc-review-handoff を使い分けます。"],
  },
  "deep-research": {
    name: "多角ディープリサーチ (deep-research)",
    summary:
      "複雑なテーマを並列サブエージェントで多角調査・裏付け検証し、構造化された比較レポートに統合します。",
    quickCmd: "deep-research でこれら技術案のトレードオフを徹底比較して",
    principleTitle: "並列調査と統合",
    principleSummary:
      "複数視点で独立検索を行い、情報間の矛盾を精査したうえで根拠付きの結論へまとめます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "技術・市場比較調査",
            code: "deep-research",
            cmd: "deep-research でこれら 3 案の導入コストとリスクを比較調査して",
            desc: "技術選定、競合調査、詳細監査に適しています。",
          },
        ],
      },
    ],
    tips: ["単純な単一事実の調査では起動せず直接質問してください。"],
  },
  "product-demo-video": {
    name: "製品デモ動画編集 (product-demo-video)",
    summary:
      "画面録画や公式素材からイントロ、チャプター見出し、ナレーション、BGM、ロゴ入りの製品デモ動画を企画・編集します。",
    quickCmd: "product-demo-video でこれらの録画素材からリリース紹介動画を作って",
    principleTitle: "動画制作パイプライン",
    principleSummary:
      "素材をオープニング・章立て・音声ナレーション・BGM・エンドカードへ構成し、テンポよく仕上げます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "デモ動画の組み立て",
            code: "product-demo-video",
            cmd: "product-demo-video でこれらの画面録画をナレーション付きデモ動画に編集して",
            desc: "新規制作だけでなく既存カットの調整にも対応します。",
          },
        ],
      },
    ],
    tips: ["要点メモとクリーンな画面録画を事前に用意すると仕上がりが向上します。"],
  },
  "video-shotcraft": {
    name: "シネマティック製品動画 (video-shotcraft)",
    summary:
      "ショットレシピカードと実際の画面キャプチャを使い、2.5D カメラワークとビート同期演出の製品プロモ動画を生成します。",
    quickCmd: "video-shotcraft でこの Web アプリを 30 秒のプロモ動画にして",
    principleTitle: "レシピ駆動モーション",
    principleSummary:
      "実際の UI を高解像度キャプチャし、Remotion 上で音楽ビートに同期した 2.5D カメラ動作をレンダリングします。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "Web ページからプロモ動画生成",
            code: "video-shotcraft",
            cmd: "video-shotcraft でこのフロントエンドから 30 秒の製品紹介動画を作って",
            desc: "Ink Press などの検証済みテンプレートや単体ショット演出を再利用できます。",
          },
        ],
      },
    ],
    tips: ["高解像度キャプチャのため、先にローカル開発サーバーを起動しておいてください。"],
  },
  "modern-web-guidance": {
    name: "モダン Web 標準ガイド (modern-web-guidance)",
    summary:
      "ダイアログ、ポップオーバー、フォーム、CSS レイアウト、アクセシビリティ、CWV の最新ブラウザ標準を実装前に参照します。",
    quickCmd: "このポップオーバーやコピーボタンを実装する前に modern-web-guidance を確認して",
    principleTitle: "最新標準ルックアップ",
    principleSummary:
      "古い CSS/JS パターンを避け、標準サポート状況とフォールバック戦略を含めた最新実装を案内します。",
    skillGroups: [
      {
        title: "主な使い方",
        items: [
          {
            title: "ネイティブ Web パターン検索",
            code: "modern-web-guidance",
            cmd: "アクセシブルなドロップダウンとコピーボタンの実装規範を modern-web-guidance で調べて",
            desc: "Dialog、フォーム、自動補完、Anchor Positioning、セキュリティ、CWV を網羅。",
          },
        ],
      },
    ],
    tips: ["バックエンド SQL や CLI・インフラ作業では呼び出す必要はありません。"],
  },
  "design-taste-frontend": {
    name: "高品質ランディングページ設計 (design-taste-frontend)",
    summary:
      "AI テンプレート感を排し、節度あるレイアウトと実プロダクト画面、実ブラウザ検収で洗練された Web サイトを構築します。",
    quickCmd: "design-taste-frontend でこの製品ランディングページを磨き上げて",
    principleTitle: "視覚的節度",
    principleSummary:
      "単一のデザイン体系、1画面1メッセージの余白設計、実画面ビジュアルを徹底します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "ランディングページ刷新",
            code: "design-taste-frontend",
            cmd: "design-taste-frontend でこの LP のレイアウトとコピーの質感を高めて",
            desc: "React、Next.js、Vue、Svelte、Astro、静的 HTML に対応します。",
          },
        ],
      },
    ],
    tips: ["情報密度の高い管理画面では ui-ux-pro-max と併用すると効果的です。"],
  },
  "ui-ux-designer": {
    name: "UI/UX ワイヤーフレーム設計 (ui-ux-designer)",
    summary:
      "情報設計、ワイヤーフレーム、アクセシビリティ基準、再利用可能なコンポーネント体系を策定します。",
    quickCmd: "ui-ux-designer でこの新画面の情報構造と操作フローを設計して",
    principleTitle: "デザインプロセス",
    principleSummary:
      "ビジュアル実装前に主要ユーザー導線、空状態・エラー状態、レスポンシブ挙動を整理します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "ワイヤーフレームと階層設計",
            code: "ui-ux-designer",
            cmd: "ui-ux-designer でこのボードのワイヤーフレームと状態遷移案を作って",
            desc: "ナビゲーション明瞭性、アクセシビリティ、レスポンシブ設計を網羅します。",
          },
        ],
      },
    ],
    tips: ["~/.agents/skills/ に配置されており、3 クライアント共通で使えます。"],
  },
  "aceternity-ui": {
    name: "Aceternity UI コンポーネント (aceternity-ui)",
    summary:
      "React/Next.js + Tailwind 向けの 100 以上のアニメーション UI ブロック導入と依存・描画調整を支援します。",
    quickCmd: "aceternity-ui で控えめで洗練されたヒーロー演出セクションを作って",
    principleTitle: "コンポーネント導入ガイド",
    principleSummary:
      "Tailwind v4 や shadcn CLI の互換性を解消しつつ、滑らかなアニメーション性能を保って組み込みます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "動的セクションの実装",
            code: "aceternity-ui",
            cmd: "aceternity-ui を使ってインタラクティブな機能紹介セクションを構築して",
            desc: "製品紹介ページやヒーローセクションの見せ場に最適です。",
          },
        ],
      },
    ],
    tips: ["業務管理ダッシュボードでは過度な全画面演出を避け、落ち着きを保ってください。"],
  },
  "3d-web-experience": {
    name: "Web 3D エクスペリエンス (3d-web-experience)",
    summary:
      "Three.js・React Three Fiber・Spline を用いた Web 3D シーンのアセット容量、カメラ制御、フォールバック、FPS を構築・監査します。",
    quickCmd: "3d-web-experience でこの 3D シーンの読み込み速度とフォールバックを監査して",
    principleTitle: "3D シーン設計基準",
    principleSummary:
      "メッシュ圧縮、テクスチャサイズ、操作範囲制限、低スペック端末向け代替表示、GPU メモリ解放を点検します。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "Web 3D シーン監査",
            code: "3d-web-experience",
            cmd: "3d-web-experience でモデル読込とフォールバック挙動を最適化して",
            desc: "低速回線やモバイル端末でも破綻しない表示品質を確保します。",
          },
        ],
      },
    ],
    tips: ["アンマウント時のジオメトリ・テクスチャ解放と初期ポスター画像を必ず検証してください。"],
  },
  gcalendar: {
    name: "Google カレンダー連携 (gcalendar)",
    summary:
      "Google Calendar の予定確認・作成・変更、空き時間検索、タイムゾーン衝突チェックを行います。",
    quickCmd: "今日と明日の Google カレンダーの予定を確認して",
    principleTitle: "カレンダー連携機能",
    principleSummary:
      "認可済みカレンダーから予定、空き枠、出欠回答、ICS インポートを直接操作できます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "空き時間の検索",
            code: "gcalendar",
            cmd: "明日の午後に 1 時間空いている枠を Google カレンダーで探して",
            desc: "参加者の予定とタイムゾーン差を自動で考慮します。",
          },
        ],
      },
    ],
    tips: ["メールやチャット処理には Gmail や対応するメッセージツールを使用してください。"],
  },
  gmail: {
    name: "Gmail アシスタント (gmail)",
    summary:
      "受信トレイ検索、長いスレッドの要約、ラベル整理、返信下書き作成、添付ファイル取得を支援します。",
    quickCmd: "過去 1 週間の未読の重要な仕事メールを Gmail で検索して",
    principleTitle: "メール業務フロー",
    principleSummary:
      "スレッド検索・要約を行い、確認用の返信下書きを作成してから安全に送信準備を整えます。",
    skillGroups: [
      {
        title: "よく使うプロンプト",
        items: [
          {
            title: "要約と返信下書き作成",
            code: "gmail",
            cmd: "今日届いた重要メールを要約して確認返信の下書きを作って",
            desc: "誤送信を防ぐため、まず下書きとして保存します。",
          },
        ],
      },
    ],
    tips: ["社外向け返信は必ず下書き保存して内容を確認してから送信してください。"],
  },
};
