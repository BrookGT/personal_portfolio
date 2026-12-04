"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { profile, socials } from "@/lib/data";
import { ArrowUpRight, Check, Copy, Mail, socialIcon } from "./ui/Icons";
import { Magnetic, trackSpotlight } from "./ui/Interactive";
import { Reveal, SplitWords } from "./ui/Reveal";

export default function Contact() {
    const [copied, setCopied] = useState(false);

    const copy = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${profile.email}`;
        }
    };

    return (
        <section id="contact" className="section overflow-hidden">
            <div aria-hidden className="absolute inset-0 -z-10">
                <div className="absolute inset-0 grid-bg mask-radial opacity-70" />
                <div className="absolute inset-0 grid place-items-center">
                    <div className="h-[36rem] w-[36rem] animate-aurora rounded-full bg-primary/20 blur-[140px]" />
                </div>
            </div>

            <div className="shell text-center">
                <Reveal className="flex justify-center">
                    <span className="eyebrow">
                        <span className="font-mono text-primary">06</span>
                        <span className="h-3 w-px bg-line" />
                        Contact
                    </span>
                </Reveal>

                <h2 className="mx-auto mt-8 max-w-5xl font-display text-5xl font-semibold leading-[0.95] tracking-[-0.035em] sm:text-7xl md:text-8xl">
                    <SplitWords text="Let's build something" />{" "}
                    <SplitWords
                        text="remarkable."
                        delay={0.2}
                        wordClassName="font-serif italic font-normal tracking-normal text-gradient animate-shimmer pr-2"
                    />
                </h2>

                <Reveal delay={0.25}>
                    <p className="mx-auto mt-8 max-w-xl text-lg text-muted">
                        Tell me about your product, your users and your goals. I reply
                        within one business day.
                    </p>
                </Reveal>

                <Reveal delay={0.35} className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Magnetic>
                        <a
                            href={`mailto:${profile.email}`}
                            className="btn btn-primary group !px-8 !py-4 text-base"
                        >
                            <Mail className="h-5 w-5" />
                            Start a conversation
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                    </Magnetic>
                    <button
                        onClick={copy}
                        className="btn btn-ghost !px-6 !py-4 text-base"
                        aria-label="Copy email address"
                    >
                        <span className="font-mono text-sm">{profile.email}</span>
                        <span className="relative grid h-5 w-5 place-items-center">
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={copied ? "y" : "n"}
                                    initial={{ scale: 0.4, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.4, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                    className={copied ? "text-accent" : ""}
                                >
                                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                </motion.span>
                            </AnimatePresence>
                        </span>
                    </button>
                </Reveal>
                <p aria-live="polite" className="sr-only">
                    {copied ? "Email copied to clipboard" : ""}
                </p>

                <div className="mx-auto mt-20 grid max-w-4xl gap-4 sm:grid-cols-3">
                    {socials.map((s, i) => {
                        const Icon = socialIcon[s.name];
                        return (
                            <Reveal key={s.name} delay={0.1 + i * 0.08}>
                                <a
                                    href={s.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onMouseMove={trackSpotlight}
                                    className="card spotlight group flex items-center gap-4 p-5 text-left transition-transform duration-500 hover:-translate-y-1"
                                >
                                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-subtle transition-colors duration-500 group-hover:bg-fg group-hover:text-bg">
                                        <Icon className="h-5 w-5" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-semibold">{s.name}</span>
                                        <span className="block truncate text-sm text-muted">
                                            {s.handle}
                                        </span>
                                    </span>
                                    <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                                </a>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
