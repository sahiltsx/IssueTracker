"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Layers3, Mail, Lock, ArrowRight } from "lucide-react";

const DEFAULT_ERROR = "Something went wrong. Please try again.";

const inputClass =
  "h-11 rounded-xl border-zinc-700 bg-zinc-950/70 text-white placeholder:text-zinc-600 focus-visible:border-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500/20 sm:h-12";

const primaryButtonClass =
  "h-11 w-full rounded-xl bg-blue-600 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-500 disabled:opacity-60 sm:h-12";

function AuthBackground() {
  const fadeMask =
    "radial-gradient(ellipse at center, black 30%, transparent 100%)";

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: fadeMask,
          WebkitMaskImage: fadeMask,
        }}
      />
    </div>
  );
}

function GithubLogo() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.73-1.54-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.47.11-3.06 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.73 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.77.11 3.06.74.81 1.18 1.84 1.18 3.1 0 4.42-2.68 5.4-5.24 5.69.41.36.78 1.05.78 2.12v3.15c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function RegisterPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axios.post(
        "/api/v1/register",
        { email, password },
        { headers: { "Content-Type": "application/json" } }
      );
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.response?.data?.message || DEFAULT_ERROR);
    } finally {
      setLoading(false);
    }
  }

  function loginWithGithub() {
    window.location.href = "/api/v1/Github";
  }

  return (
    <div className="relative flex h-dvh flex-col overflow-hidden text-zinc-100">
      <AuthBackground />

      <header className="relative z-10 shrink-0 border-b border-white/[0.06]">
        <nav className="mx-auto flex h-14 max-w-7xl items-center px-5 sm:h-16 sm:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 shadow-lg shadow-blue-600/20 sm:h-10 sm:w-10 sm:rounded-xl">
              <Layers3 className="h-5 w-5 text-white sm:h-6 sm:w-6" />
            </div>
            <span className="text-lg font-bold tracking-tight sm:text-xl">
              Issue<span className="text-blue-500">Tracker</span>
            </span>
          </Link>
        </nav>
      </header>

      <main className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-5 py-4 sm:px-8 sm:py-6">
        <Card className="relative w-full max-w-[470px] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:rounded-3xl sm:p-9">
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

          <div className="mb-5 text-center sm:mb-8">
            <div className="mx-auto mb-5 hidden h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/20 sm:flex">
              <Layers3 className="h-7 w-7 text-white" />
            </div>

            <h2 className="text-xl font-bold tracking-tight text-white sm:text-3xl">
              Create your account
            </h2>

            <p className="mt-1.5 text-sm leading-6 text-zinc-400 sm:mt-2">
              Start managing your issues in one place
            </p>
          </div>

          <form className="space-y-4 sm:space-y-5" onSubmit={handleRegister}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-zinc-200">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className={`${inputClass} pl-12`}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-zinc-200">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
                <Input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className={`${inputClass} pl-12`}
                />
              </div>
            </div>

            <Button type="submit" disabled={loading} className={primaryButtonClass}>
              {loading ? "Creating account..." : "Create an account"}
              {!loading && <ArrowRight className="ml-2 h-4 w-4" />}
            </Button>
          </form>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-2.5 text-sm text-red-400"
            >
              {error}
            </p>
          )}

          <div className="my-5 flex items-center gap-4 sm:my-7">
            <Separator className="flex-1 bg-zinc-800" />
            <span className="text-xs font-medium uppercase tracking-wider text-zinc-500">or</span>
            <Separator className="flex-1 bg-zinc-800" />
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={loginWithGithub}
            className="h-11 w-full gap-3 rounded-xl border-zinc-700 bg-white/[0.03] font-semibold text-zinc-200 transition-all hover:border-zinc-600 hover:bg-white/[0.08] hover:text-white sm:h-12"
          >
            <GithubLogo />
            Continue with GitHub
          </Button>

          <p className="mt-5 text-center text-sm text-zinc-400 sm:mt-8">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              Log in
            </Link>
          </p>
        </Card>
      </main>

      <footer className="relative z-10 shrink-0 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 px-5 py-3 text-[11px] text-zinc-500 sm:flex-row sm:gap-3 sm:px-8 sm:py-4 sm:text-xs">
          <p>© {new Date().getFullYear()} IssueTracker. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with Next.js & Prisma
            <span className="text-zinc-700">|</span>
            <span className="text-blue-400">Made for developers</span>
          </p>
        </div>
      </footer>
    </div>
  );
}