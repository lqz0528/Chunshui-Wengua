import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 0~61 → "00".."61" 之类的前导零 */
export const pad2 = (n: number): string => String(n).padStart(2, "0");

/** 在 [min, max] 内取整数随机数（含两端），使用 crypto */
export function randInt(min: number, max: number): number {
  const range = max - min + 1;
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    let v = 0;
    // 拒绝采样，避免取模偏差
    const limit = Math.floor(0x100000000 / range) * range;
    do {
      crypto.getRandomValues(buf);
      v = buf[0];
    } while (v >= limit);
    return min + (v % range);
  }
  return min + Math.floor(Math.random() * range);
}

export const randFloat = (): number =>
  typeof crypto !== "undefined" && crypto.getRandomValues
    ? crypto.getRandomValues(new Uint32Array(1))[0] / 0x100000000
    : Math.random();

export const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** 把 "2026-12-02T16:30" 这种 input[type=datetime-local] 的值解析成本地时间 Date */
export function parseDatetimeLocal(value: string): Date | null {
  if (!value) return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})/.exec(value);
  if (!m) return null;
  const d = new Date(
    Number(m[1]),
    Number(m[2]) - 1,
    Number(m[3]),
    Number(m[4]),
    Number(m[5]),
    0,
    0,
  );
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Date → datetime-local 控件值（本地时区） */
export function toDatetimeLocal(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
}
