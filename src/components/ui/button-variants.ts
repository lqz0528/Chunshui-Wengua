import { cn } from "@/lib/utils";

/* ---------- Button 变体（无 "use client"，服务端组件也可调用） ---------- */

type Variant = "default" | "outline" | "ghost" | "secondary" | "amber" | "round";
type Size = "default" | "sm" | "lg" | "icon" | "round";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]";

export const buttonVariants = ({ variant = "default", size = "default", className }: { variant?: Variant; size?: Size; className?: string } = {}) =>
  cn(
    base,
    variant === "default" && "bg-primary text-primary-foreground hover:bg-primary/90",
    variant === "outline" && "border-[0.5px] bg-background shadow-xs hover:bg-bg-200/60",
    variant === "ghost" && "hover:bg-bg-300",
    variant === "secondary" && "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    // 原站"实体按压"按钮：底部 5px 硬阴影，按下时位移
    variant === "amber" &&
      "!text-white text-shadow-md rounded-xl bg-amber-500 hover:bg-amber-700 shadow-[0_5px_0_0_rgba(120,53,15,1)] hover:shadow-[0_1px_0_0_rgba(120,53,15,1)] hover:translate-y-[4px] border-0 inset-shadow-sm",
    // 圆角胶囊（会员开通等）
    variant === "round" && "bg-background shadow-xs rounded-full border-[0.5px] hover:bg-bg-200",
    size === "default" && "h-9 px-4 py-2 has-[>svg]:px-3",
    size === "sm" && "h-8 rounded-md px-3 text-xs",
    size === "lg" && "h-10 px-6",
    size === "icon" && "size-9",
    size === "round" && "px-9 py-3 h-9",
    className,
  );

export type { Variant, Size };
