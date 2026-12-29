# SkillHub 技術アーキテクチャ

> [English](ARCHITECTURE.md) | [Français](ARCHITECTURE.fr.md) | [Deutsch](ARCHITECTURE.de.md) | [Español](ARCHITECTURE.es.md) | [Português](ARCHITECTURE.pt.md) | 日本語 | [한국어](ARCHITECTURE.ko.md) | [简体中文](ARCHITECTURE.zh-CN.md) | [繁體中文](ARCHITECTURE.zh-TW.md)

## 1. コア設計：単一コア＋3クライアント同時マウント

Antigravity・Codex・Claude Code 向けに 3 つの別個のコードベースを開発・保守するのを避けるため、SkillHub はオープン標準 **MCP Apps (SEP-1865)** を採用し、**1 つのコードベースで 3 クライアントすべてに対応**しています：

```text
SkillHub コアリポジトリ
├── shared/          # ローカル読み取り専用スキャナー（3クライアントディレクトリ + セッション履歴 + キャッシュ）
├── ui/              # 単一ページダッシュボード UI（MCP Apps JSON-RPC 経由で通信）
├── server/          # ローカル MCP サーバー（ui:// リソースと各ホスト向けメタデータを登録）
└── adapters/        # 同一サーバーエントリを各クライアントへ接続する導入スクリプト＆マニフェスト
```

## 2. クライアント互換性とフォールバック戦略

1. **リソースとエントリメタデータの統一**：
   - `ui://skillhub/board.html` を `mimeType: "text/html;profile=mcp-app"` として提供します。
   - ツールの `_meta` に標準の `ui.resourceUri`、Antigravity サイドバー入口（`global` / `aux_pane` を持つ `"com.google.antigravity/ui"`）、および OpenAI ウィジェットヒントを競合なく同時定義します。
2. **ホスト機能に応じたグレースフル・デグラデーション**：
   - **Antigravity**：サイドバーアイコンから直接ダッシュボードを起動し、プロジェクト利用履歴から当時の会話セッションへ直接ジャンプできます。
   - **Codex / Claude（Desktop & CLI）**：同一のローカルランタイム（`bundle/skillhub-mcp.mjs` または `server/index.mjs`）を接続して同じ画面を表示します。会話遷移 API が無い環境では「セッション ID コピー / プロジェクトフォルダを開く」へ自動的に切り替わります。
3. **幅に応じたレイアウト最適化**：
   - コンテナ幅に応じて、1 列表示（狭いサイドペイン）と 2 列表示（全画面パネル）を自動切り替えします。
