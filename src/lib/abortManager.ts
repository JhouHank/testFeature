/** 指定 request key 用來辨識需要取消哪一隻 request */
const keyMap = new Map<string, Set<AbortController>>();

const controllers = new Set<AbortController>();

/**
 * 追蹤 controller (可選帶 key)
 * key 建議用「去掉 querystring 的 URL path」
 */
export function track(c: AbortController, key?: string) {
  controllers.add(c);
  if (!key) return;
  if (!keyMap.has(key)) keyMap.set(key, new Set());
  keyMap.get(key)!.add(c);
}

/** 移除追蹤 (全域集合 + keyMap) */
export function untrack(c: AbortController) {
  controllers.delete(c);
  keyMap.forEach((set) => set.delete(c));
}

export function abortAll() {
  controllers.forEach((c) => c.abort());
  controllers.clear();
}

/** 只取消指定 key 的所有未完成請求 */
export function abortKey(key: string) {
  const set = keyMap.get(key);
  if (!set) return;
  set.forEach((c) => c.abort());
  set.clear();
}

export function hasPending() {
  return controllers.size > 0;
}
