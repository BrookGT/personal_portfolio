"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { heroStats, marqueeTech, profile, socials } from "@/lib/data";
import { ArrowRight, MapPin, Sparkle, socialIcon } from "./ui/Icons";
import { CountUp, Magnetic, Marquee, Tilt } from "./ui/Interactive";
import { ease, SplitWords } from "./ui/Reveal";

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 24, filter: "blur(6px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });
    const contentY = useTransform(scrollYProgress, [0, 1], [0, 140]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
    const cardY = useTransform(scrollYProgress, [0, 1], [0, -60]);

    const scrollTo = (id: string) =>
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <section
            id="top"
            ref={ref}
            className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 md:pt-32"
        >
            {/* ---------- Background ---------- */}
            <div aria-hidden className="absolute inset-0 -z-10">
                <div className="absolute inset-0 grid-bg mask-radial" />
                <div className="absolute -left-[10%] top-[5%] h-[42rem] w-[42rem] animate-aurora rounded-full bg-primary/25 blur-[120px] will-change-transform dark:bg-primary/20" />
                <div
                    className="absolute -right-[10%] top-[20%] h-[36rem] w-[36rem] animate-aurora rounded-full bg-secondary/20 blur-[120px] will-change-transform dark:bg-secondary/15"
                    style={{ animationDelay: "-6s" }}
                />
                <div
                    className="absolute bottom-[-10%] left-[30%] h-[28rem] w-[28rem] animate-aurora rounded-full bg-accent/10 blur-[120px] will-change-transform"
                    style={{ animationDelay: "-12s" }}
                />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
            </div>

            <div className="shell relative flex flex-1 flex-col">
                <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.3fr_0.8fr] lg:gap-10">
                    {/* ---------- Copy ---------- */}
                    <motion.div style={{ y: contentY, opacity: contentOpacity }}>
                        <motion.div {...fadeUp(0.1)}>
                            <span className="eyebrow !normal-case !tracking-normal !text-sm">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-accent" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                                </span>
                                Available for new projects
                            </span>
                        </motion.div>

                        <h1 className="mt-8 font-display text-[2.9rem] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[5.4rem] xl:text-[6rem]">
                            <SplitWords text="Designing &" animateOnMount delay={0.2} />
                            <br />
                            <SplitWords
                                text="engineering"
                                animateOnMount
                                delay={0.32}
                            />{" "}
                            <SplitWords
                                text="products"
                                animateOnMount
                                delay={0.4}
                                wordClassName="text-muted/70"
                            />
                            <br />
                            <SplitWords text="that" animateOnMount delay={0.5} />{" "}
                            <SplitWords
                                text="feel alive."
                                animateOnMount
                                delay={0.58}
                                wordClassName="font-serif italic font-normal tracking-normal text-gradient animate-shimmer pr-2"
                            />
                        </h1>

                        <motion.p
                            {...fadeUp(0.85)}
                            className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
                        >
                            I&apos;m <span className="font-medium text-fg">{profile.name}</span>, a
                            software engineer and UI/UX designer. I take web and mobile
                            products from the first sketch to production code, with
                            careful design and solid engineering at every step.
                        </motion.p>

                        <motion.div
                            {...fadeUp(1)}
                            className="mt-10 flex flex-wrap items-center gap-4"
                        >
                            <Magnetic>
                                <button
                                    onClick={() => scrollTo("projects")}
                                    className="btn btn-primary group !px-7 !py-4 text-base"
                                >
                                    View selected work
                                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                </button>
                            </Magnetic>
                            <Magnetic>
                                <button
                                    onClick={() => scrollTo("contact")}
                                    className="btn btn-ghost !px-7 !py-4 text-base"
                                >
                                    Book a call
                                </button>
                            </Magnetic>
                            <div className="ml-1 flex items-center gap-1">
                                {socials.map((s) => {
                                    const Icon = socialIcon[s.name];
                                    return (
                                        <a
                                            key={s.name}
                                            href={s.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label={s.name}
                                            className="grid h-11 w-11 place-items-center rounded-full text-muted transition-all hover:-translate-y-0.5 hover:bg-card hover:text-fg"
                                        >
                                            <Icon className="h-5 w-5" />
                                        </a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* ---------- Portrait card ---------- */}
                    <motion.div
                        style={{ y: cardY }}
                        initial={{ opacity: 0, scale: 0.92, rotate: 4 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        transition={{ duration: 1.2, delay: 0.4, ease }}
                        className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
                    >
                        <Tilt className="relative [transform-style:preserve-3d]" max={8}>
                            {/* glowing animated ring */}
                            <div className="absolute -inset-[2px] overflow-hidden rounded-[2.1rem] opacity-80">
                                <div className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow conic-ring" />
                            </div>
                            <div className="absolute -inset-6 -z-10 rounded-[3rem] conic-ring opacity-30 blur-3xl" />

                            <div className="relative overflow-hidden rounded-[2rem] bg-card p-2.5">
                                <div className="relative aspect-[4/4.4] overflow-hidden rounded-[1.6rem]">
                                    <Image
                                        src={profile.portrait}
                                        alt={`Portrait of ${profile.name}`}
                                        fill
                                        priority
                                        sizes="(max-width: 1024px) 352px, 420px"
                                        className="object-cover object-top"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
                                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                                        <p className="font-display text-2xl font-semibold tracking-tight">
                                            {profile.name}
                                        </p>
                                        <p className="mt-1 text-sm text-white/75">
                                            {profile.role}
                                        </p>
                                        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs backdrop-blur-md">
                                            <MapPin className="h-3.5 w-3.5" />
                                            {profile.location}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* floating chips */}
                            <div
                                className="absolute -left-6 top-10 animate-float sm:-left-12"
                                style={{ transform: "translateZ(60px)" }}
                            >
                                <div className="flex items-center gap-2 rounded-2xl border border-line bg-bg/80 px-3.5 py-2.5 text-sm font-medium shadow-xl backdrop-blur-xl">
                                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-secondary/15 text-secondary">
                                        ⚛
                                    </span>
                                    React Native
                                </div>
                            </div>
                            <div
                                className="absolute -right-4 top-1/3 animate-float sm:-right-10"
                                style={{ animationDelay: "-2s" }}
                            >
                                <div className="flex items-center gap-2 rounded-2xl border border-line bg-bg/80 px-3.5 py-2.5 text-sm font-medium shadow-xl backdrop-blur-xl">
                                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-primary/15 text-primary">
                                        <Sparkle className="h-3.5 w-3.5" />
                                    </span>
                                    UI/UX in Figma
                                </div>
                            </div>
                            <div
                                className="absolute -bottom-10 -right-3 w-44 animate-float sm:-right-8 sm:w-56"
                                style={{ animationDelay: "-4s" }}
                            >
                                <div className="rounded-2xl border border-line bg-bg/85 p-3.5 shadow-xl backdrop-blur-xl">
                                    <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                                        Now building
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        Bete, a rental marketplace
                                    </p>
                                    <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-subtle">
                                        <motion.div
                                            initial={{ width: "0%" }}
                                            animate={{ width: "78%" }}
                                            transition={{ duration: 2, delay: 1.4, ease }}
                                            className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Tilt>
                    </motion.div>
                </div>

                {/* ---------- Stats ---------- */}
                <motion.dl
                    {...fadeUp(1.2)}
                    className="mt-24 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4"
                >
                    {heroStats.map((s) => (
                        <div key={s.label} className="bg-bg/80 p-6 backdrop-blur md:p-7">
                            <dt className="sr-only">{s.label}</dt>
                            <dd className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                                <CountUp to={s.value} suffix={s.suffix} />
                            </dd>
                            <p className="mt-2 text-sm text-muted">{s.label}</p>
                        </div>
                    ))}
                </motion.dl>
            </div>

            {/* ---------- Tech marquee ---------- */}
            <motion.div {...fadeUp(1.4)} className="relative mt-16 border-y border-line py-5">
                <Marquee speed={45}>
                    {marqueeTech.map((t) => (
                        <span
                            key={t}
                            className="flex items-center gap-8 px-4 font-display text-xl font-medium text-muted/80 md:text-2xl"
                        >
                            {t}
                            <Sparkle className="h-3.5 w-3.5 text-primary/70" />
                        </span>
                    ))}
                </Marquee>
            </motion.div>

        </section>
    );
}
