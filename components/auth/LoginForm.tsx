"use client"; // چون از هوک استفاده می‌کنیم، این یک Client Component است

import { useActionState } from "react";
import { loginAction } from "@/actions/auth";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export function LoginForm() {
  // هوک جدید React 19: دریافت استیت، تابع اکشن و وضعیت لودینگ به صورت همزمان
  const [state, formAction, isPending] = useActionState(loginAction, {
    status: "idle",
  });

  return (
    <form action={formAction} className="flex flex-col space-y-5 w-full">
      {/* فیلد ایمیل */}
      <div className="space-y-1.5">
        <Input
          name="email"
          type="email"
          placeholder="ایمیل (مثال: test@example.com)"
          disabled={isPending}
          className={
            state.status === "error" && state.errors?.email
              ? "border-red-500/50"
              : ""
          }
        />
        {/* استفاده از قدرت Discriminated Union برای Type Safety */}
        {state.status === "error" && state.errors?.email && (
          <p className="text-xs text-red-400 px-1">{state.errors.email}</p>
        )}
      </div>

      {/* فیلد رمز عبور */}
      <div className="space-y-1.5">
        <Input
          name="password"
          type="password"
          placeholder="رمز عبور (مثال: 123456)"
          disabled={isPending}
          className={
            state.status === "error" && state.errors?.password
              ? "border-red-500/50"
              : ""
          }
        />
        {state.status === "error" && state.errors?.password && (
          <p className="text-xs text-red-400 px-1">{state.errors.password}</p>
        )}
      </div>

      {/* پیام خطای کلی (مثلاً رمز اشتباه) یا پیام موفقیت */}
      {state.status === "error" && !state.errors && (
        <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-sm text-red-400 text-center">
          {state.message}
        </div>
      )}
      {state.status === "success" && (
        <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-sm text-emerald-400 text-center">
          {state.message}
        </div>
      )}

      {/* دکمه اصلی */}
      <Button
        type="submit"
        variant="primary"
        disabled={isPending}
        className="w-full mt-2"
      >
        {isPending ? "در حال اعتبارسنجی..." : "ورود به حساب"}
      </Button>

      {/* خط جداکننده و دکمه گوگل (بر اساس طراحی تصویری که آپلود کردی) */}
      <div className="flex items-center gap-3 my-4">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-zinc-500 font-medium">یا</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <Button
        type="button"
        variant="outline"
        className="w-full gap-2"
        disabled={isPending}
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
          <path
            d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z"
            fill="#EA4335"
          />
          <path
            d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z"
            fill="#4285F4"
          />
          <path
            d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z"
            fill="#FBBC05"
          />
          <path
            d="M12.0004 24.0001C15.2404 24.0001 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.87037 19.245 6.21537 17.135 5.26538 14.29L1.27539 17.385C3.25539 21.31 7.3104 24.0001 12.0004 24.0001Z"
            fill="#34A853"
          />
        </svg>
        ورود با گوگل
      </Button>
    </form>
  );
}
