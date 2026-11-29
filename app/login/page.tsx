"use client";

import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { Layers3 } from "lucide-react";

function AuthBackground() {
    return (
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-zinc-950">
            {/* Single soft glow, centered above the card */}
            <div className="absolute left-1/2 top-[-120px] h-72 w-[360px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[110px] sm:h-96 sm:w-[560px] sm:blur-[130px]" />

            {/* Vignette keeps the edges quiet */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage:
                        "radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, 0.55) 100%)",
                }}
            />
        </div>
    );
}

export default function Login() {
    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [step, setStep] = useState<"email" | "code">("email");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    async function handleSendCode(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await axios.post("/api/v1/login", { email });
            setStep("code");
        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    async function handleVerifyCode(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);

        try {
            await axios.post("/api/verify-otp", { email, code });
            router.push("/dashboard");
        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6 py-8 text-zinc-100">
            <AuthBackground />

            <div className="relative z-10 w-full max-w-sm">

                <Card className="relative w-full rounded-2xl border border-white/[0.08] bg-zinc-900/80 p-8 shadow-2xl shadow-black/60 backdrop-blur-xl">
                    <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                    <div className="space-y-6">
                        <div className="space-y-1 text-center">
                            <h3 className="text-2xl font-semibold tracking-tight text-white">
                                Welcome back
                            </h3>
                            <p className="text-sm text-zinc-400">
                                Sign in to continue to your workspace
                            </p>
                        </div>

                        {step === "email" && (
                            <form className="space-y-4" onSubmit={handleSendCode}>
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-zinc-300">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@company.com"
                                        className="h-11 border-white/10 bg-zinc-950/60 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-blue-500 focus-visible:ring-blue-500/30"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="h-11 w-full bg-blue-600 font-medium text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500"
                                    disabled={loading}
                                >
                                    {loading ? "Sending..." : "Send code"}
                                </Button>
                            </form>
                        )}

                        {step === "code" && (
                            <form className="space-y-4" onSubmit={handleVerifyCode}>
                                <div className="space-y-2">
                                    <Label htmlFor="code" className="text-zinc-300">
                                        Verification code
                                    </Label>
                                    <Input
                                        id="code"
                                        type="text"
                                        maxLength={6}
                                        required
                                        value={code}
                                        onChange={(e) => setCode(e.target.value)}
                                        placeholder="Enter the 6-digit code"
                                        className="h-11 border-white/10 bg-zinc-950/60 text-zinc-100 placeholder:text-zinc-600 focus-visible:border-blue-500 focus-visible:ring-blue-500/30"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="h-11 w-full bg-blue-600 font-medium text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500"
                                    disabled={loading}
                                >
                                    {loading ? "Verifying..." : "Verify"}
                                </Button>
                            </form>
                        )}

                        {error && (
                            <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                                {error}
                            </p>
                        )}

                        <div className="flex items-center gap-3">
                            <Separator className="flex-1 bg-white/10" />
                            <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                                or
                            </span>
                            <Separator className="flex-1 bg-white/10" />
                        </div>

                        <Button
                            variant="outline"
                            className="h-11 w-full border-white/10 bg-white/[0.03] font-medium text-zinc-200 hover:bg-white/[0.07] hover:text-white"
                            onClick={() => (window.location.href = "/api/v1/Github")}
                        >
                            Continue with Github
                        </Button>

                        <p className="text-center text-sm text-zinc-400">
                            Don&apos;t have an account?{" "}
                            <Link
                                href="/register"
                                className="font-medium text-blue-400 transition-colors hover:text-blue-300"
                            >
                                Register
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>
        </div>
    );
}