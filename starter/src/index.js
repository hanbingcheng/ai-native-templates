import { isValidEmail } from "./email.js";
import { paginate } from "./pagination.js";

// 動作確認用のデモ（`npm start` で実行）
console.log("=== メール検証 ===");
for (const v of ["user@example.com", "bad@", "", null]) {
  console.log(`${JSON.stringify(v)} -> ${isValidEmail(v)}`);
}

console.log("\n=== ページネーション ===");
const data = Array.from({ length: 25 }, (_, i) => i + 1);
const first = paginate(data, 1, 10);
const last = paginate(data, 3, 10);
console.log("1ページ目:", first.items, `(${first.page}/${first.totalPages})`);
console.log("3ページ目:", last.items, `(${last.page}/${last.totalPages})`);
