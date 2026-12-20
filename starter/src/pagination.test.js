import test from "node:test";
import assert from "node:assert/strict";
import { paginate } from "./pagination.js";

// 仕様: spec/pagination.spec.md の受け入れ基準と1対1で対応させる

const data = Array.from({ length: 25 }, (_, i) => i + 1); // 1..25

test("正常系: 1ページ目は先頭 pageSize 件を返す", () => {
  const r = paginate(data, 1, 10);
  assert.deepEqual(r.items, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(r.page, 1);
  assert.equal(r.total, 25);
  assert.equal(r.totalPages, 3);
});

test("正常系: 最終ページは端数分を返す", () => {
  const r = paginate(data, 3, 10);
  assert.deepEqual(r.items, [21, 22, 23, 24, 25]);
});

test("境界: 範囲外のページは空配列を返す", () => {
  const r = paginate(data, 99, 10);
  assert.deepEqual(r.items, []);
  assert.equal(r.page, 99);
});

test("境界: 0件でも totalPages は 1、items は空", () => {
  const r = paginate([], 1, 10);
  assert.deepEqual(r.items, []);
  assert.equal(r.total, 0);
  assert.equal(r.totalPages, 1);
});

test("異常系: 不正な page / pageSize は例外", () => {
  assert.throws(() => paginate(data, 0, 10), RangeError);
  assert.throws(() => paginate(data, 1, 0), RangeError);
  assert.throws(() => paginate(data, 1.5, 10), RangeError);
});

test("異常系: items が配列でなければ例外", () => {
  assert.throws(() => paginate(null, 1, 10), TypeError);
  assert.throws(() => paginate("abc", 1, 10), TypeError);
});
