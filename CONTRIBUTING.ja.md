# コントリビュートガイド

> [English](CONTRIBUTING.md) | [Français](CONTRIBUTING.fr.md) | [Deutsch](CONTRIBUTING.de.md) | [Español](CONTRIBUTING.es.md) | [Português](CONTRIBUTING.pt.md) | 日本語 | [한국어](CONTRIBUTING.ko.md) | [简体中文](CONTRIBUTING.zh-CN.md) | [繁體中文](CONTRIBUTING.zh-TW.md)

**SkillHub** にご関心をお寄せいただきありがとうございます。Issue の起票、新しいクライアント向けアダプターの追加、UX 改善の提案を歓迎します。

## 開発原則

1. **コアロジックとクライアント差分を分離する**：複数クライアント共通のスキャン・解析・キャッシュ処理は `shared/` と `ui/` に集約し、サイドバー入口やセッション遷移仕様などのホスト固有差分のみを `server/` または `adapters/` に置きます。
2. **既存設定に対する厳格な読み取り専用**：本ツールは読み取り専用の資産・チートシート管理ボードです。Antigravity / Codex / Claude の有効化設定や導入設定ファイルを書き換えないでください。
3. **分かりやすい文言と抑制の効いた UI**：内部プロトコル用語を露出せず、実用的な説明文とすぐ使えるプロンプトを提供します。

## プルリクエストの手順

1. 本リポジトリを Fork し、`main` から機能ブランチを作成します（例：`feat/codex-session-parser`）。
2. ローカルで型チェック・ビルド・テストがすべて通ることを確認します（`npm run lint && npm run build && npm test`）。
3. PR テンプレートに沿って変更目的、影響範囲、検証結果を記載し、Pull Request を提出してください。
