/**
 * 配列をページ分割する（カーソルではなくページ番号方式）。
 * 仕様は spec/pagination.spec.md を参照。
 *
 * @template T
 * @param {T[]} items 分割対象
 * @param {number} [page=1] 1始まりのページ番号
 * @param {number} [pageSize=10] 1ページあたりの件数（1以上）
 * @returns {{items: T[], page: number, pageSize: number, total: number, totalPages: number}}
 */
export function paginate(items, page = 1, pageSize = 10) {
  if (!Array.isArray(items)) {
    throw new TypeError("items は配列である必要があります");
  }
  if (!Number.isInteger(page) || page < 1) {
    throw new RangeError("page は 1 以上の整数である必要があります");
  }
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError("pageSize は 1 以上の整数である必要があります");
  }

  const total = items.length;
  // 0件でも totalPages は 1 とする（UIの破綻を防ぐ）
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = (page - 1) * pageSize;

  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
  };
}
