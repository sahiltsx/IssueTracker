import Link from "next/link";
import { Button } from "@/components/ui/button";

const grainTexture = `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

const gridMask =
  "radial-gradient(ellipse at center, black 30%, transparent 75%)";

export default function LandingPage() {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-between overflow-hidden bg-zinc-950 px-6 py-8 text-zinc-100 selection:bg-blue-500 selection:text-white sm:p-8">
      <div className="pointer-events-none absolute inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #a1a1aa 1px, transparent 1px), linear-gradient(to bottom, #a1a1aa 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage: gridMask,
            WebkitMaskImage: gridMask,
          }}
        />
        <div className="absolute -top-40 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="absolute -bottom-32 -right-24 h-[380px] w-[520px] rounded-full bg-indigo-600/[0.07] blur-[120px]" />

        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{ backgroundImage: grainTexture }}
        />
      </div>

        <main className="relative z-10 my-auto flex max-w-xl flex-1 flex-col items-center justify-center py-6 text-center sm:py-12">
         <h1 className="mb-4 font-mono text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-7xl">
            IssueTracker
          </h1>

        <p className="mb-10 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Manage internal sprints with fluid Kanban boards and track open-source
          GitHub issues effortlessly.
        </p>

        <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
            asChild
            className="h-11 w-full rounded-xl bg-blue-600 px-8 text-sm font-medium text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-500 sm:w-40">
            <Link href="/register">Sign Up</Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-11 w-full rounded-xl border-zinc-800 bg-zinc-900/60 px-8 text-sm font-medium text-zinc-200 transition-all hover:bg-zinc-800 sm:w-40">
            <Link href="/login">Login</Link>
          </Button>
        </div>
      </main>

     <footer className="relative z-10 px-2 text-center font-mono text-[11px] leading-relaxed text-zinc-500 sm:px-0 sm:text-xs sm:leading-normal sm:text-zinc-600">
        <p>
          © {new Date().getFullYear()} IssueTracker • Built with Next.js & Prisma
        </p>
      </footer>
    </div>
  );
}