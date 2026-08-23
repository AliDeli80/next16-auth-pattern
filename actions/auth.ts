"use server";

// ۱. تعریف وضعیت‌ها با استفاده از Discriminated Union
// ویژگی مشترک (Discriminator) در اینجا فیلد 'status' است.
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

// ۲. اکشن سرور
export async function loginAction(
  prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  // شبیه‌سازی تاخیر شبکه (۱.۵ ثانیه) برای دیدن حالت Loading
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // استخراج داده‌ها بر اساس صفت 'name' در Input ها
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // ۳. اعتبارسنجی (Validation)
  const errors: { email?: string; password?: string } = {};

  if (!email || !email.includes("@")) {
    errors.email = "لطفا یک ایمیل معتبر وارد کنید.";
  }

  if (!password || password.length < 6) {
    errors.password = "رمز عبور باید حداقل ۶ کاراکتر باشد.";
  }

  // اگر خطای اعتبارسنجی داشتیم، با وضعیت error برمی‌گردانیم
  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "مشکلی در اطلاعات وارد شده وجود دارد.",
      errors,
    };
  }

  // ۴. شبیه‌سازی دیتابیس (بررسی صحت ایمیل و رمز)
  if (email === "test@example.com" && password === "123456") {
    return {
      status: "success",
      message: "ورود با موفقیت انجام شد!",
    };
  }

  // اگر ایمیل یا رمز اشتباه بود
  return {
    status: "error",
    message: "ایمیل یا رمز عبور اشتباه است.",
  };
}
