import test from "node:test";
import assert from "node:assert/strict";
import { isValidEmail } from "./email.js";

// 仕様: spec/email.spec.md の受け入れ基準と1対1で対応させる

test("正常系: 一般的なメールは true", () => {
  assert.equal(isValidEmail("user@example.com"), true);
  assert.equal(isValidEmail("a.b+c@sub.example.co.jp"), true);
});

test("正常系: 前後の空白は許容する（trim）", () => {
  assert.equal(isValidEmail("  user@example.com  "), true);
});

test("異常系: 文字列以外は false", () => {
  assert.equal(isValidEmail(null), false);
  assert.equal(isValidEmail(undefined), false);
  assert.equal(isValidEmail(123), false);
  assert.equal(isValidEmail({}), false);
});

test("異常系: 空文字・空白のみは false", () => {
  assert.equal(isValidEmail(""), false);
  assert.equal(isValidEmail("   "), false);
});

test("異常系: @ や ドメイン/TLD の欠落は false", () => {
  assert.equal(isValidEmail("user"), false);
  assert.equal(isValidEmail("user@"), false);
  assert.equal(isValidEmail("user@example"), false); // TLD無し
  assert.equal(isValidEmail("user@@example.com"), false);
});

test("境界: 254文字を超えると false", () => {
  const local = "a".repeat(300);
  assert.equal(isValidEmail(`${local}@example.com`), false);
});
