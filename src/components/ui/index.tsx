"use client";

import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { buttonVariants, type Variant, type Size } from "./button-variants";

/* ---------- Button（shadcn 风格基类，去掉 Radix 依赖） ---------- */

export { buttonVariants, type Variant as ButtonVariant, type Size as ButtonSize } from "./button-variants";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant = "default", size = "default", type = "button", ...props }, ref) => (
  <button ref={ref} type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";

/* ---------- Card ---------- */

export const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} data-slot="card" className={cn("text-card-foreground flex flex-col rounded-xl py-6 gap-6 shadow-none border-[0.5px] border-border-300/15", className)} {...props} />
));
Card.displayName = "Card";

export const CardHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div data-slot="card-header" className={cn("grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6", className)} {...props} />
);
export const CardTitle = ({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) => (
  <h3 data-slot="card-title" className={cn("text-base font-medium text-text-300", className)} {...props} />
);
export const CardDescription = ({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) => (
  <p data-slot="card-description" className={cn("text-muted-foreground", className)} {...props} />
);
export const CardContent = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div data-slot="card-content" className={cn("px-6", className)} {...props} />
);

/* ---------- Badge ---------- */

export const Badge = ({ className, ...props }: HTMLAttributes<HTMLSpanElement>) => (
  <span data-slot="badge" className={cn("inline-flex items-center rounded-md border px-2 py-1 text-xs font-medium", className)} {...props} />
);

/* ---------- Input ---------- */

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input
    ref={ref}
    data-slot="input"
    className={cn(
      "flex h-9 w-full min-w-0 rounded-md border-[0.5px] border-border-300/30 bg-background px-3 py-1 text-sm shadow-xs transition-colors placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:border-amber-300 disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";

/* ---------- 分段切换（Tabs） ---------- */

export function Tabs<T extends string>({
  value,
  onChange,
  items,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  items: { value: T; label: string; icon?: ReactNode }[];
  className?: string;
}) {
  return (
    <div role="tablist" className={cn("inline-flex rounded-full bg-bg-200 p-1", className)}>
      {items.map((it) => (
        <button
          key={it.value}
          role="tab"
          type="button"
          aria-selected={value === it.value}
          onClick={() => onChange(it.value)}
          className={cn(
            "flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-all",
            value === it.value ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {it.icon}
          {it.label}
        </button>
      ))}
    </div>
  );
}

/* ---------- 进入视口时淡入 ---------- */

export function Reveal({ children, className, delay = 0, as: Tag = "div", ...rest }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "p" | "h2" | "h3" } & HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      data-reveal
      style={{ transitionDelay: `${delay}ms` }}
      className={cn("reveal", className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
