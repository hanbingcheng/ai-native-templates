/**
 * メールアドレスの簡易バリデーション。
 * ※ RFC完全準拠ではなく、実務でよく使う「明らかな誤りを弾く」ための最小実装。
 *   仕様は spec/email.spec.md を参照。
 *
 * @param {unknown} value
 * @returns {boolean} 妥当そうなら true
 */
export function isValidEmail(value) {
  if (typeof value !== "string") return false;
  const s = value.trim();
  if (s.length === 0 || s.length > 254) return false;
  // local@domain.tld の最小チェック（空白・@の欠落・TLD無しを弾く）
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}
