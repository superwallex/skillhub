# SkillHub

> [English](README.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Español](README.es.md) | [Português](README.pt.md) | 日本語 | [한국어](README.ko.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-TW.md)

**Antigravity・Codex・Claude（Desktop & CLI）** 向けの完全ローカル動作 **スキル＆プラグイン統合管理・チートシートダッシュボード** です。

複数の AI コーディングアシスタントに多数のプラグインやスキルを導入すると、用途や呼び出しプロンプト、どのプロジェクトで使ったかを忘れがちです。**SkillHub** は 3 つのクライアントを 1 つのローカルボードに集約し、散在する `SKILL.md` や `plugin.json` を検索可能な一覧・ワンクリックでコピーできるプロンプト・クライアント間同期ギャップ表示へと整理します。

![SkillHub ダッシュボード概要](docs/screenshots/dashboard-overview.png)

---

## 主な機能

- **3 クライアント統合スキャン**：Antigravity（`~/.gemini/`）、共通スキル（`~/.agents/skills/`）、Codex（`~/.codex/`）、Claude（`~/.claude/`）、およびプロジェクト固有の `.agents/skills/`・`AGENTS.md`・`CLAUDE.md` を自動索引します。
- **構造化チートシート＆プロンプトコピー**：各プラグイン・スキルの概要、グループ別コマンド、コピー用プロンプト、実践ヒントを整理して表示します。
- **クライアント間同期マトリクス**：Antigravity・Codex・Claude での有効化状況を一覧し、未導入クライアント向けの共有・補完コマンドを提示します。
- **プロジェクト別利用履歴＆セッション連携**：静的設定とローカル履歴（Antigravity `transcript.jsonl` / Codex `sessions/*.jsonl`）を突き合わせて利用プロジェクトを表示します。
- **個人メモのローカル保存**：よく使う引数や注意点を `~/.skillhub/user-data.json` に自動保存します。
- **9 言語対応 UI（デフォルト英語）**：English、Français、Deutsch、Español、Português、日本語、한국어、简体中文、繁體中文を上部ヘッダーの言語メニューから即時切り替え・永続化できます。

<details>
<summary>アセット詳細・コマンドチートシート画面を見る</summary>

![SkillHub アセット詳細](docs/screenshots/asset-detail.png)

</details>

---

## インストールと使い方

ローカル実行には **Node.js `>= 20.0.0`**（Node 22+ 推奨）が必要です。Claude Desktop では `.mcpb` デスクトップパッケージをそのまま利用できます。依存不要のビルド済み単体ファイル `bundle/skillhub-mcp.mjs` を同梱しているため、クローン後に `npm install` なしで導入できます。

| クライアント | 対応状況 | 推奨インストール方法 | ローカルスクリプト |
| :--- | :---: | :--- | :--- |
| **Antigravity** | ✅ | `git clone` 後に `node adapters/install.mjs --target antigravity` | `--target antigravity` |
| **Claude Code（CLI & IDE）** | ✅ | `/plugin marketplace add superwallex/skillhub` → `/plugin install skillhub@superwallex-skillhub` | `--target claude` |
| **Codex（Desktop & CLI）** | ✅ | `codex plugin marketplace add superwallex/skillhub` → `codex plugin add skillhub@superwallex-skillhub` | `--target codex` |
| **Claude Desktop** | ✅ | Releases から `rocky-skillhub-mcp.mcpb` をダブルクリック | — |

> **3 クライアントへ一括導入（クローン後）**：まず `node adapters/install.mjs --dry-run` で対象パスを確認し、`node adapters/install.mjs --target all` を実行してください（既存設定の変更前に `.bak-skillhub` バックアップを自動作成します）。

### 1. Codex（Desktop & CLI）

GitHub プラグインマーケットプレイスから導入：

```bash
codex plugin marketplace add superwallex/skillhub
codex plugin add skillhub@superwallex-skillhub
```

**使い方**：
- Codex Desktop または CLI で次のように依頼します：
  - *"Open SkillHub to show all installed skills and plugins"*
  - *"Check cross-client sync gaps across Antigravity, Codex, and Claude"*
  - *"Export a Markdown cheat sheet via SkillHub"*

---

### 2. Claude Code（CLI & IDE）

Claude Code セッション内で実行：

```text
/plugin marketplace add superwallex/skillhub
/plugin install skillhub@superwallex-skillhub
```

またはターミナルから実行：

```bash
claude plugin marketplace add superwallex/skillhub
claude plugin install skillhub@superwallex-skillhub
```

**使い方**：
- `/plugin` または `claude mcp list` で `skillhub` が有効であることを確認します。
- チャットで *"Open SkillHub dashboard"* や *"このプロジェクトで使われているスキルとプラグインを教えて"* と尋ねます。

---

### 3. Claude Desktop

1. [GitHub Releases](https://github.com/superwallex/skillhub/releases) から **`rocky-skillhub-mcp.mcpb`** をダウンロードします。
2. `.mcpb` ファイルを **ダブルクリック** して Claude Desktop にインストールします。

---

### 4. Antigravity

リポジトリをクローンしてインストーラーを実行します：

```bash
git clone https://github.com/superwallex/skillhub.git
cd skillhub
node adapters/install.mjs --target antigravity
```

**使い方**：
- 左のグローバルサイドバー、右サイドペインの `+` メニュー、またはチャットで *"Open SkillHub"* と入力して起動します。
- プロジェクト使用履歴の **セッションを開く** をクリックすると、該当の Antigravity 会話へ移動できます。

---

## プライバシーとセキュリティ

SkillHub は **100% ローカル動作** で、既存のクライアント設定は **読み取り専用** として扱います：

1. **ネットワーク送信ゼロ**：ソースコード、プロンプト、セッションログ、資産一覧を外部へ送信しません。
2. **許可リスト方式の設定読込**：`~/.gemini/config/config.json`・`~/.codex/config.toml`・`~/.claude/settings.json` からプラグイン有効フラグとプロジェクトパスのみを抽出し、`env`・`apiKey`・`token`・`secret`・`password`・`credentials` は無視します。
3. **シークレット自動マスク**：抽出した Markdown テキストは表示・キャッシュ前に機密パターンを伏字化します。
4. **隔離ストレージ**：個人メモと要約キャッシュは `~/.skillhub/` 配下にのみ保存します。
5. **許可パス限定フォルダ起動**：ローカルフォルダを開く操作は索引済みパスのみ許可されます。

詳細は [SECURITY.ja.md](SECURITY.ja.md) を参照してください。

---

## ローカル開発

```bash
npm install
npm run lint
npm run build        # ui/app.html と単体サーバーバンドルをビルド
npm run build:mcpb   # dist/rocky-skillhub-mcp.mcpb を生成
npm test             # ユニットテストおよび結合テストを実行
```

## ドキュメント

- [技術アーキテクチャ](docs/ARCHITECTURE.ja.md)
- [クライアントアダプター＆ローカル導入ガイド](adapters/README.ja.md)
- [コントリビュートガイド](CONTRIBUTING.ja.md)
- [セキュリティポリシー](SECURITY.ja.md)

## ライセンス

[MIT License](LICENSE) の下で公開されています。
