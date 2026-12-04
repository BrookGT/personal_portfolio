"use client";

import { navLinks, profile } from "@/lib/data";
import { ArrowUp } from "./ui/Icons";

export default function Footer() {
    const go = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <footer className="relative overflow-hidden border-t border-line">
            <div className="shell py-12">
                <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="font-display text-xl font-semibold tracking-tight">
                            {profile.name}
                            <span className="text-primary">.</span>
                        </p>
                        <p className="mt-1 text-sm text-muted">
                            {profile.role} · {profile.location}
                        </p>
                    </div>
                    <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                        {navLinks.map((l) => (
                            <button
                                key={l.id}
                                onClick={() => go(l.id)}
                                className="transition-colors hover:text-fg"
                            >
                                {l.label}
                            </button>
                        ))}
                    </nav>
                    <button
                        onClick={() => go("top")}
                        className="group inline-flex items-center gap-2 self-start rounded-full border border-line px-4 py-2 text-sm transition-colors hover:bg-fg hover:text-bg md:self-auto"
                    >
                        Back to top
                        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                    </button>
                </div>
            </div>

            {/* Oversized wordmark */}
            <div aria-hidden className="pointer-events-none select-none overflow-hidden">
                <p className="translate-y-[22%] whitespace-nowrap text-center font-display text-[22vw] font-bold leading-none tracking-[-0.06em] text-transparent bg-gradient-to-b from-fg/15 to-fg/0 bg-clip-text md:text-[18vw]">
                    BIRUK GT
                </p>
            </div>

            <div className="shell flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between">
                <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
                <p>Designed &amp; built with Next.js, Tailwind and Framer Motion.</p>
            </div>
        </footer>
    );
}
