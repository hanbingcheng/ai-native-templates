# ai-native-starter

AI-Native開発ガイドブックの**スターターキット**です。
**依存ゼロ**で、Node.js だけでテストが走ります。

## 必要環境
- Node.js 20 以上（推奨: LTS）

## 使い方
```bash
# 1. テストを実行（成功すれば環境構築はOK）
npm test

# 2. デモを実行
npm start
```

> 依存インストール（`npm install`）は不要です。Node 組み込みのテストランナーを使っています。

## 構成
- `src/email.js` / `src/pagination.js` … 実装サンプル
- `src/*.test.js` … テスト（正常系・異常系・境界）
- `spec/*.spec.md` … 仕様書（実装より先に読む/更新する）
- `AGENTS.md` … AIエージェント向け説明書
- `.clinerules` … Cline 用ルール
- `.github/workflows/ci.yml` … CI（push/PRで `npm test`）

## AIと開発を進める手順（要約）
1. `spec/` の仕様を読む／必要なら先に更新
2. AIに「変更方針を3行」で出させる → 承認
3. 実装 → `npm test` で検証
4. 仕様・テスト・実装が一致しているか確認してコミット
