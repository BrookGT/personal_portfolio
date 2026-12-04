"use client";

import { motion } from "framer-motion";
import { achievements, dsaTopics } from "@/lib/data";
import { CountUp, SpotlightCard } from "./ui/Interactive";
import { ease, Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

export default function Achievements() {
    return (
        <section id="achievements" className="section">
            <div className="shell">
                <SectionHeading
                    index="05"
                    eyebrow="Problem solving"
                    title="Craft backed by"
                    accent="algorithmic rigor."
                    description="Regular practice on competitive programming platforms keeps my thinking sharp and the systems I build reliable."
                    align="center"
                />

                <div className="grid gap-4 md:grid-cols-3">
                    {achievements.map((a, i) => (
                        <Reveal key={a.title} delay={i * 0.08}>
                            <SpotlightCard className="group h-full p-8">
                                <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted">
                                    {a.title}
                                </p>
                                <p className="mt-6 font-display text-6xl font-semibold tracking-tight md:text-7xl">
                                    {a.value !== null ? (
                                        <span className="text-gradient">
                                            <CountUp to={a.value} suffix={a.suffix} />
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-3">
                                            <span className="relative flex h-4 w-4">
                                                <span className="absolute inline-flex h-full w-full animate-ping2 rounded-full bg-accent" />
                                                <span className="relative inline-flex h-4 w-4 rounded-full bg-accent" />
                                            </span>
                                            <span className="text-gradient">Live</span>
                                        </span>
                                    )}
                                </p>
                                <p className="mt-3 text-muted">{a.caption}</p>
                                <div className="mt-8 h-px w-full bg-gradient-to-r from-primary/60 via-line to-transparent transition-all duration-700 group-hover:from-accent" />
                            </SpotlightCard>
                        </Reveal>
                    ))}
                </div>

                <Reveal delay={0.1} className="mt-4">
                    <div className="card overflow-hidden p-8 md:p-10">
                        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                            <h3 className="font-display text-2xl font-semibold tracking-tight">
                                Data structures &amp; algorithms
                            </h3>
                            <p className="font-mono text-sm text-muted">
                                O(n log n) and beyond
                            </p>
                        </div>
                        <div className="mt-8 flex flex-wrap gap-3">
                            {dsaTopics.map((t, i) => (
                                <motion.span
                                    key={t}
                                    initial={{ opacity: 0, y: 16, scale: 0.9 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: 0.1 + i * 0.06, ease }}
                                    whileHover={{ y: -4 }}
                                    className="cursor-default rounded-2xl border border-line bg-subtle/60 px-5 py-3 font-medium transition-colors hover:border-primary/50 hover:text-primary"
                                >
                                    {t}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
