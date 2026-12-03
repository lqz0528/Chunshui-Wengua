// 按原站模块 716 + 68378 + 25182 的调用方式复算，仅用于核对 spec 里的「已人工核实的期望值」
import { SolarDay, SolarTime } from "tyme4ts";
const XT = {1:"乾",2:"兑",3:"离",4:"震",5:"巽",6:"坎",7:"艮",8:"坤"};
const BR = ["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];
function lunarInfo(y,m,d,h,mi){                       // 模块 716
  const o = SolarDay.fromYmd(y,m,d), s = SolarTime.fromYmdHms(y,m,d,h,mi,0);
  const c = o.getLunarDay(), l = o.getSixtyCycleDay(), u = s.getSixtyCycleHour().getSixtyCycle();
  return { lunarYear: c.getYear().toString(), lunarMonth: c.getMonth().toString(), lunarDay: c.getDay(),
    yearBranch: l.getYear().getEarthBranch().getName(), hourBranch: u.getEarthBranch().getName(),
    yP: l.getYear().toString(), mP: l.getMonth().toString(), dP: l.getSixtyCycle().toString(), hP: u.toString() };
}
function meihua(li){                                    // 模块 68378 o()/i()
  const bn = b => BR.indexOf(b)+1;
  const upperSum = bn(li.yearBranch) + (parseInt(li.lunarMonth)||0) + li.lunarDay;
  const lowerSum = upperSum + bn(li.hourBranch);
  const t = s => XT[(s-1)%8+1], constt = t(upperSum), low = t(lowerSum);
  return { upperSum, lowerSum, upper: constt, lower: low, moving: (lowerSum-1)%6+1 };
}
const PAL = ["大安","留连","速喜","赤口","小吉","空亡"];
const BRN = b => BR.indexOf(b)+1;
const shichen = h => (h===23||h===0) ? 0 : Math.floor((h+1)/2);
const cases = [[2026,2,10,12,0],[2025,1,30,12,0],[2025,8,1,10,0],[2026,12,2,12,0],[2026,12,2,17,0]];
for (const [y,m,d,h,mi] of cases) {
  const li = lunarInfo(y,m,d,h,mi);
  const mh = meihua(li);
  const i = (parseInt(li.lunarMonth)-1)%6, s=(i+li.lunarDay-1)%6, hi = BR.indexOf(li.hourBranch), o=(s+hi)%6;
  console.log(`${y}-${m}-${d} ${h}:${mi} 农历=${li.lunarYear}年 ${li.lunarMonth}月 ${li.lunarDay}日 | 四柱 ${li.yP} ${li.mP} ${li.dP} ${li.hP} | 年支=${li.yearBranch} 时支=${li.hourBranch}`);
  console.log(`   梅花 上卦和=${mh.upperSum}(${mh.upper}) 下卦和=${mh.lowerSum}(${mh.lower}) 动爻=${mh.moving}  => 上${mh.upper}下${mh.lower}`);
  console.log(`   小六壬 原站无兜底: 月宫idx=${i}(${PAL[i]}) 日宫idx=${s}(${PAL[s]}) 时宫idx=${o}(${PAL[o]})${i<0?"  <-- r[-1] undefined":""}`);
  const ig = i<0? i+6 : i, sg=(ig+li.lunarDay-1)%6, og=(sg+hi)%6;
  console.log(`   小六壬 加6兜底:   月宫=${PAL[ig]} 日宫=${PAL[sg]} 人宫=${PAL[og]}`);
}
