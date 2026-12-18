import { AuthLogo } from "@/components/auth/auth-card";

/** Logo, title and subtitle shared by the email and phone sign in cards (3a). */
export function SignInHeader() {
  return (
    <header className="text-center">
      <AuthLogo />
      <h1 className="mt-6 text-[20px] leading-7 font-semibold tracking-[0.4px] text-ink">Welcome to Creators.app</h1>
      <p className="mt-1 text-[16px] leading-6 text-ink-secondary">Please sign in or sign up below.</p>
    </header>
  );
}
