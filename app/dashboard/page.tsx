import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { decrypt } from "@/lib/session";
import { Button } from "@/components/ui/Button";

export default async function DashboardPage() {
  // خواندن کوکی
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("session")?.value;

  // اگر کوکی نبود -> برو به صفحه لاگین
  if (!sessionCookie) {
    redirect("/");
  }

  // اعتبارسنجی و رمزگشایی کوکی
  const session = await decrypt(sessionCookie);

  // اگر توکن نامعتبر یا منقضی بود -> برو به صفحه لاگین
  if (!session) {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 p-8">
      <div className="max-w-2xl mx-auto border border-white/10 rounded-2xl p-8 bg-white/[0.02]">
        <h1 className="text-3xl font-bold mb-2">داشبورد کاربری</h1>
        <p className="text-zinc-400 mb-8">شما با موفقیت وارد شدید!</p>

        <div className="bg-white/5 p-4 rounded-xl border border-white/10 mb-8">
          <p className="text-sm text-zinc-500 mb-1">ایمیل شما:</p>
          <p className="font-mono text-emerald-400">{session.email}</p>
        </div>

        {/* دکمه خروج را در مرحله بعد کامل می‌کنیم */}
        <form
          action={async () => {
            "use server";
            const cookieStore = await cookies();
            cookieStore.delete("session");
            redirect("/");
          }}
        >
          <Button
            type="submit"
            variant="outline"
            className="border-red-500/30 text-red-400 hover:bg-red-500/10"
          >
            خروج از حساب
          </Button>
        </form>
      </div>
    </main>
  );
}
