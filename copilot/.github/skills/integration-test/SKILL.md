---
name: integration-test
description: 試験設計書の結合試験シナリオ（IT-xx）から tests/integration/ の結合テストを作る。結合試験を追加するとき、IF・認証・エラー伝播を確かめるとき、性能を実測して結果を記録するときに使う。
---

# 結合試験（IT）

## 手順
1. `docs/test/test-design/PBI-xxx-*.md` の「結合試験シナリオ」を読む
2. `tests/integration/<機能名>.test.js` を作り、`node:test` の `before` / `after` でサーバを起動・停止する
   - `createServer(handler)` を `127.0.0.1` の **ポート0**（空きポート）で listen する
   - `after` フックで必ず `server.close` する
   - URL は `http://127.0.0.1:${server.address().port}`
3. シナリオごとに `test(...)` を1つ書き、テスト名に `IT番号` と `AC番号` を含める
   - 確認する観点: ステータスコード、エラーコード、レスポンスの形、順序、件数
4. 性能シナリオは `performance.now()` で実測し、合否基準（例: 200ms）と実測値を出力する
   - 通常のテストとコマンドを分ける（例: `node --test tests/integration` と `npm run test:perf`）
5. 実行して結果を報告する。失敗したら「実装か、テストか、設計か」を切り分ける
6. 結果を `docs/test/test-result/PBI-xxx.md` に記録する（ケース数、Pass/Fail、実測値、未決事項）
7. 試験設計書の「状態」列を「済」に更新する

## 制約
- 依存を追加しない（`node:http` と組み込み `fetch` だけを使う）
- 実サーバは必ず閉じる（テスト後にハンドルを残さない）
- 外部ネットワーク・実DBに依存しない（インメモリのデータを使う）
- 性能の合否は実測値と基準を並べて記録する（「速いはず」は不可）

## 出力前チェック
- [ ] 試験設計書の IT-xx がすべてテストとして存在する
- [ ] 401 / 400 / 200 / 空結果 / 境界 が確認されている
- [ ] 性能の実測値が記録されている
- [ ] `docs/test/test-result/` に試験結果が書かれている
