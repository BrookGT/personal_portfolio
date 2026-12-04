"use client";

import {
    AnimatePresence,
    motion,
    useMotionValueEvent,
    useScroll,
    useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks, profile, socials } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import { ArrowUpRight, Moon, Sun } from "./ui/Icons";
import { ease } from "./ui/Reveal";

export default function Header() {
    const { theme, toggleTheme } = useTheme();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState<string>("");
    const { scrollY, scrollYProgress } = useScroll();
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

    useMotionValueEvent(scrollY, "change", (y) => {
        const prev = scrollY.getPrevious() ?? 0;
        setScrolled(y > 24);
        setHidden(y > prev && y > 600 && !open);
    });

    // Highlight the section currently in view.
    useEffect(() => {
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) setActive(e.target.id);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" },
        );
        ["top", ...navLinks.map((l) => l.id)].forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, []);

    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "";
    }, [open]);

    const go = (id: string) => {
        setOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <motion.div
                className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-primary via-secondary to-accent"
                style={{ scaleX: progress }}
            />
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: hidden ? -100 : 0, opacity: 1 }}
                transition={{ duration: 0.6, ease }}
                className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4"
            >
                <nav
                    className={`flex w-full max-w-shell items-center justify-between gap-4 rounded-full border px-3 py-2 transition-all duration-500 ${
                        scrolled
                            ? "border-line bg-bg/70 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.35)] backdrop-blur-xl"
                            : "border-transparent bg-transparent"
                    }`}
                >
                    <button
                        onClick={() => go("top")}
                        className="group flex items-center gap-2.5 rounded-full pl-1 pr-3"
                        aria-label="Back to top"
                    >
                        <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-fg font-display text-sm font-bold text-bg">
                            <span className="transition-transform duration-500 group-hover:-translate-y-8">
                                BG
                            </span>
                            <span className="absolute translate-y-8 transition-transform duration-500 group-hover:translate-y-0">
                                ↑
                            </span>
                        </span>
                        <span className="hidden font-display text-base font-semibold tracking-tight sm:block">
                            {profile.short}
                            <span className="text-primary">.</span>
                        </span>
                    </button>

                    <ul className="hidden items-center gap-1 rounded-full border border-line bg-card/50 p-1 md:flex">
                        {navLinks.map((link) => (
                            <li key={link.id}>
                                <button
                                    onClick={() => go(link.id)}
                                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                                        active === link.id
                                            ? "text-bg"
                                            : "text-muted hover:text-fg"
                                    }`}
                                >
                                    {active === link.id && (
                                        <motion.span
                                            layoutId="nav-pill"
                                            className="absolute inset-0 -z-0 rounded-full bg-fg"
                                            transition={{
                                                type: "spring",
                                                stiffness: 380,
                                                damping: 30,
                                            }}
                                        />
                                    )}
                                    <span className="relative z-10">{link.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={toggleTheme}
                            className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-line bg-card/50 text-fg transition-colors hover:border-fg/30"
                            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                        >
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={theme}
                                    initial={{ y: 20, rotate: -90, opacity: 0 }}
                                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                                    exit={{ y: -20, rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {theme === "dark" ? (
                                        <Sun className="h-[18px] w-[18px]" />
                                    ) : (
                                        <Moon className="h-[18px] w-[18px]" />
                                    )}
                                </motion.span>
                            </AnimatePresence>
                        </button>
                        <button
                            onClick={() => go("contact")}
                            className="btn btn-primary hidden !py-2.5 !px-5 sm:inline-flex"
                        >
                            Let&apos;s talk
                            <ArrowUpRight className="h-4 w-4" />
                        </button>
                        <button
                            onClick={() => setOpen((o) => !o)}
                            className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card/50 md:hidden"
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                        >
                            <span
                                className={`absolute h-[1.5px] w-4 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-[3px]"}`}
                            />
                            <span
                                className={`absolute h-[1.5px] w-4 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-[3px]"}`}
                            />
                        </button>
                    </div>
                </nav>
            </motion.header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
                        animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
                        exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
                        transition={{ duration: 0.7, ease }}
                        className="fixed inset-0 z-40 flex flex-col justify-between bg-bg px-6 pb-10 pt-28 md:hidden"
                    >
                        <div className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-primary/25 blur-3xl" />
                        <ul className="relative space-y-2">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease }}
                                >
                                    <button
                                        onClick={() => go(link.id)}
                                        className="flex w-full items-baseline gap-4 border-b border-line py-4 text-left"
                                    >
                                        <span className="font-mono text-xs text-primary">
                                            0{i + 1}
                                        </span>
                                        <span className="font-display text-4xl font-semibold tracking-tight">
                                            {link.label}
                                        </span>
                                    </button>
                                </motion.li>
                            ))}
                        </ul>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="relative space-y-4"
                        >
                            <a href={`mailto:${profile.email}`} className="block text-lg font-medium">
                                {profile.email}
                            </a>
                            <div className="flex gap-3">
                                {socials.map((s) => (
                                    <a
                                        key={s.name}
                                        href={s.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="chip"
                                    >
                                        {s.name}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
