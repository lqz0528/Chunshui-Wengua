/**
 * 参考答案 · 原站农历/干支（webpack 模块 716，chunk 032_page）。
 *
 * 逐函数移植自 `.scratch/tool-parity/rea/mod/032-716.js`（导出 `x` → 这里叫 lunarInfo）。
 * 关键口径：年/月干支取 **当日的** 六十甲子（节气年、节气月），日干支取当日、不进位，
 * 时干支按传入的本地时分取；所有输入分量都来自 Date 的本地 getter。
 * 测试专用，应用代码不得引用。
 */
import { SolarDay, SolarTime } from "tyme4ts";

export interface RefLunarInfo {
  yearHeavenlyStem: string;
  yearEarthlyBranch: string;
  monthHeavenlyStem: string;
  monthEarthlyBranch: string;
  dayHeavenlyStem: string;
  dayEarthlyBranch: string;
  hourHeavenlyStem: string;
  hourEarthlyBranch: string;
  lunarYear: string;
  lunarMonth: string;
  lunarDay: string;
  error?: string;
}

export async function lunarInfo(date: Date): Promise<RefLunarInfo> {
  try {
    if (!date || isNaN(date.getTime())) throw Error("输入日期无效");
    const y = date.getFullYear();
    const mo = date.getMonth() + 1;
    const d = date.getDate();
    const h = date.getHours();
    const mi = date.getMinutes();
    const day = SolarDay.fromYmd(y, mo, d);
    const time = SolarTime.fromYmdHms(y, mo, d, h, mi, 0);
    const lunarDay = day.getLunarDay();
    const sixtyCycleDay = day.getSixtyCycleDay();
    const sixtyCycleHour = time.getSixtyCycleHour();
    const year = sixtyCycleDay.getYear().toString();
    const month = sixtyCycleDay.getMonth().toString();
    const dayGz = sixtyCycleDay.getSixtyCycle().toString();
    const hourGz = sixtyCycleHour.getSixtyCycle().toString();
    if (!year || !month || !dayGz || !hourGz) throw Error("干支数据获取失败");
    if (year.length !== 2 || month.length !== 2 || dayGz.length !== 2 || hourGz.length !== 2) throw Error("干支数据格式错误");
    return {
      yearHeavenlyStem: year[0],
      yearEarthlyBranch: year[1],
      monthHeavenlyStem: month[0],
      monthEarthlyBranch: month[1],
      dayHeavenlyStem: dayGz[0],
      dayEarthlyBranch: dayGz[1],
      hourHeavenlyStem: hourGz[0],
      hourEarthlyBranch: hourGz[1],
      lunarYear: lunarDay.getYear().toString(),
      lunarMonth: lunarDay.getMonth().toString(),
      lunarDay: lunarDay.getDay().toString(),
    };
  } catch (e) {
    return {
      yearHeavenlyStem: "－",
      yearEarthlyBranch: "－",
      monthHeavenlyStem: "－",
      monthEarthlyBranch: "－",
      dayHeavenlyStem: "－",
      dayEarthlyBranch: "－",
      hourHeavenlyStem: "－",
      hourEarthlyBranch: "－",
      lunarYear: "0",
      lunarMonth: "0",
      lunarDay: "0",
      error: e instanceof Error ? e.message : "获取农历日期失败",
    };
  }
}
