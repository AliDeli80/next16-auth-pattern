import { LoginForm } from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center p-4 overflow-hidden">
      {/* 1. Background Noise / Texture Effect */}
      {/* این یک لایه مطلق است که افکت نویز ملایمی به پس‌زمینه می‌دهد */}
      <div
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* 2. Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-105 rounded-3xl border border-white/8 bg-white/2 p-8 shadow-2xl backdrop-blur-xl">
        {/* Logo (Placeholder based on the image) */}
        <div className="mb-8 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 shadow-inner">
          <svg
            className="h-5 w-5 text-zinc-200"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4L4 8l8 4 8-4-8-4z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 12l8 4 8-4"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16l8 4 8-4"
            />
          </svg>
        </div>

        {/* Header Texts */}
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-100">
            Welcome back
          </h1>
          <p className="text-sm text-zinc-400">
            Please sign in to your account.
          </p>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}
