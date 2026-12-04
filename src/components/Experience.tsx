"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experiences } from "@/lib/data";
import { SpotlightCard } from "./ui/Interactive";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export default function Experience() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 75%", "end 55%"],
    });
    const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

    return (
        <section id="experience" className="section">
            <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <SectionHeading
                        index="04"
                        eyebrow="Experience"
                        title="Where design, code and"
                        accent="delivery meet."
                        description="Hands-on roles that combine UX strategy, prototyping and production engineering."
                    />
                </div>

                <div ref={ref} className="relative pl-10 md:pl-14">
                    {/* rail */}
                    <div className="absolute bottom-2 left-[11px] top-2 w-px bg-line md:left-[15px]" />
                    <motion.div
                        style={{ scaleY }}
                        className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-gradient-to-b from-primary via-secondary to-accent md:left-[15px]"
                    />

                    <ol className="space-y-8">
                        {experiences.map((exp, i) => (
                            <li key={exp.title} className="relative">
                                <span className="absolute -left-10 top-8 grid h-6 w-6 place-items-center rounded-full border border-line bg-bg md:-left-14 md:h-8 md:w-8">
                                    <span
                                        className={`h-2 w-2 rounded-full md:h-2.5 md:w-2.5 ${exp.current ? "bg-accent shadow-[0_0_14px_hsl(var(--accent))]" : "bg-primary"}`}
                                    />
                                </span>
                                <Reveal delay={i * 0.1}>
                                    <SpotlightCard className="p-7 md:p-9">
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="font-mono text-sm text-muted">
                                                {exp.period}
                                            </span>
                                            {exp.current && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent">
                                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                                                    Current
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                                            {exp.title}
                                        </h3>
                                        <p className="mt-1 font-serif text-lg italic text-primary">
                                            @ {exp.company}
                                        </p>
                                        <ul className="mt-6 space-y-3">
                                            {exp.description.map((d) => (
                                                <li key={d} className="flex gap-3 text-muted">
                                                    <span className="mt-2.5 h-px w-4 shrink-0 bg-primary/70" />
                                                    {d}
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="mt-7 flex flex-wrap gap-2">
                                            {exp.tags.map((t) => (
                                                <span key={t} className="chip">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </SpotlightCard>
                                </Reveal>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </section>
    );
}
