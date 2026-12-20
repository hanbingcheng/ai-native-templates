# AGENTS.md — AIエージェント向けプロジェクト説明書

このファイルは、コーディングエージェント（Cline / Claude Code / Cursor など）が
**最初に読む前提** のプロジェクト説明書です。AIに毎回説明しなくて済むよう、ここに集約します。

## 技術スタック
- 言語: JavaScript（ES Modules, `"type": "module"`）
- ランタイム: Node.js 20 以上（推奨: LTS）
- テスト: Node 組み込みテストランナー（`node --test`）
- 追加依存: なし（ゼロ依存を維持する）

## コマンド
- テスト: `npm test`（= `node --test`）
- デモ実行: `npm start`
- まとめ検証: `npm run verify`

## ディレクトリ構成
- `src/`        実装（`*.js`）
- `src/*.test.js` テスト（実装と同名）
- `spec/`       仕様書（実装より先に更新する）
- `.github/workflows/ci.yml` CI

## コーディング規約
- 2スペースインデント / UTF-8 / LF / 末尾改行（`.editorconfig` 準拠）
- 関数は JSDoc を付ける
- 例外は目的に応じて `TypeError` / `RangeError` を使い分ける
- `console.log` はデモ（`index.js`）以外では使わない

## 進め方（必ず守る）
1. まず `spec/` の該当仕様を読み、必要なら**仕様を先に更新**する
2. 実装前に**変更方針を3行で提示**し、承認後に実装する
3. 実装したら **`npm test` を必ず実行**し、失敗を残さない
4. 受け入れ基準とテストが1対1で対応しているか確認する

## 禁止・注意
- `node_modules/` へのコミット禁止
- 秘密情報（APIキー等）をコード/コミット/プロンプトに含めない
- 破壊的操作（`git push --force`、一括削除、本番操作）は人間承認必須
- 新規の外部依存追加は人間の承認を得る
