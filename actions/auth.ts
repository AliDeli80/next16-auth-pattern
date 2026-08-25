"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { encrypt } from "@/lib/session";

export type LoginState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | {
      status: "error";
      message: string;
      errors?: {
        email?: string;
        password?: string;
      };
    };

export async function loginAction(
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // شبیه‌سازی تاخیر شبکه
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const errors: { email?: string; password?: string } = {};

  if (!email || !email.includes("@")) {
    errors.email = "لطفا یک ایمیل معتبر وارد کنید.";
  }

  if (!password || password.length < 6) {
    errors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "مشکلی در اطلاعات وارد شده وجود دارد.",
      errors,
    };
  }

  // بررسی صحت اطلاعات، ساخت کوکی و ریدایرکت (شرط تکراری اول حذف شد)
  if (email === "test@example.com" && password === "123456") {
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000);
    const sessionToken = await encrypt({ userId: "user_1", email, expiresAt });

    const cookieStore = await cookies();
    cookieStore.set("session", sessionToken, {
      httpOnly: true,
      secure: true,
      expires: expiresAt,
      sameSite: "lax",
      path: "/",
    });

    // انتقال کاربر به داشبورد
    redirect("/dashboard");
  }

  // اگر ایمیل یا رمز اشتباه بود
  return {
    status: "error",
    message: "ایمیل یا رمز عبور اشتباه است.",
  };
}
