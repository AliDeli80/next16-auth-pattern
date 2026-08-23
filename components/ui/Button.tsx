import { cn } from "@/lib/utils";
import React from "react";

interface buttonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
}

export const Button = React.forwardRef<HTMLButtonElement, buttonProps>(
  (
    { className, variant = "primary", size = "default", children, ...props },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        className={cn(
          // کلاس‌های پایه: مشترک برای تمام دکمه‌ها
          "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20",
          "disabled:opacity-50 disabled:pointer-events-none",

          // مدیریت سایزها
          size === "default" && "h-11 px-4 py-2",
          size === "sm" && "h-9 px-3",
          size === "lg" && "h-12 px-8 text-base",
          size === "icon" && "h-11 w-11", // برای دکمه‌هایی که فقط آیکون دارن

          // استایل‌های مربوط به variant (primary & Outline)
          variant === "primary" &&
            "bg-white text-zinc-950 hover:bg-zinc-200 shadow-sm active:scale-[0.98]",
          variant === "outline" &&
            "border border-white/10 bg-transparent text-zinc-100 hover:bg-white/5 active:scale-[0.98]",

          // کلاس‌های سفارشی که توسعه‌دهنده از بیرون پاس می‌ده
          className,
        )}
        {...props}
      >
        {children}
      </button>
    );
  },
);

Button.displayName = "Button"; // برای دیباگ بهتر در React DevTools
