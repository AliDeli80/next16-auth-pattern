import { cn } from "@/lib/utils";
import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean; // برای نمایش خطاهای اعتبارسنجی در آینده
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          // استایل‌های پایه
          "flex h-11 w-full rounded-xl border bg-white/5 px-4 py-2 text-sm text-zinc-100 transition-all duration-200",
          "placeholder:text-zinc-500",
          "disabled: cursor-not-allowed disabled:opaccity-50",

          //   استایل‌های فوکوس
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:bg-white/10",

          //   مدیریت وضعیت خطا
          error
            ? "border-red-500/50 focus-visible:ring-red-500/50"
            : "border-white/10",

          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
