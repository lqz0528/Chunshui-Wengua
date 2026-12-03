/**
 * 积分（本地体验模式）。
 *
 * 复刻站没有后端账户体系，「每次消耗 N 积分」只是文案，从不真正扣减或拦截。
 * 设置 NEXT_PUBLIC_UNLIMITED_CREDITS=1 后进入本地体验模式：
 * - 账户按钮显示「∞ 积分」徽标，点击可看到当前 AI 模型连接状态；
 * - 所有「消耗积分」的入口照常可用（本来也没有拦截，这里只是把它说清楚）。
 *
 * 这是构建期内联的公共变量，改完 .env.local 需要 `npm run build` 再重启 `npm start`。
 */
export const UNLIMITED_CREDITS = process.env.NEXT_PUBLIC_UNLIMITED_CREDITS === "1";

/** 账户处展示的积分文案；未开启体验模式时为 null（沿用原站的「登录/注册」） */
export const CREDIT_BADGE: string | null = UNLIMITED_CREDITS ? "∞ 积分" : null;
