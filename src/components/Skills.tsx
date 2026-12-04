"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { SpotlightCard } from "./ui/Interactive";
import { ease, Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

const spans = [
    "lg:col-span-3",
    "lg:col-span-3",
    "lg:col-span-2",
    "lg:col-span-2",
    "lg:col-span-2",
];

const glyphs = ["</>", "▢", "{ }", "✎", "∑"];

export default function Skills() {
    return (
        <section id="skills" className="section">
            <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-full">
                <div className="absolute left-1/2 top-1/3 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
            </div>
            <div className="shell">
                <SectionHeading
                    index="02"
                    eyebrow="Skills"
                    title="A toolkit tuned for shipping"
                    accent="fast & clean."
                    description="A balance of product thinking and execution: design systems, real-time experiences, and fast frontends backed by reliable APIs."
                />

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                    {skills.map((group, gi) => (
                        <Reveal
                            key={group.category}
                            delay={gi * 0.07}
                            className={`${spans[gi]} ${gi === skills.length - 1 ? "md:col-span-2 lg:col-span-2" : ""}`}
                        >
                            <SpotlightCard className="group h-full p-7 md:p-8">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-display text-2xl font-semibold tracking-tight">
                                            {group.category}
                                        </h3>
                                        <p className="mt-1.5 text-sm text-muted">
                                            {group.blurb}
                                        </p>
                                    </div>
                                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-subtle font-mono text-sm text-primary transition-all duration-500 group-hover:border-primary/40 group-hover:shadow-[0_0_30px_-6px_hsl(var(--primary)/0.6)]">
                                        {glyphs[gi]}
                                    </span>
                                </div>

                                <motion.ul
                                    className="mt-8 space-y-5"
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }}
                                >
                                    {group.items.map((skill, si) => (
                                        <li key={skill.name}>
                                            <div className="flex items-baseline justify-between gap-3 text-sm">
                                                <span className="font-medium text-fg">
                                                    {skill.name}
                                                </span>
                                                <span className="text-xs text-muted">
                                                    {skill.level}
                                                </span>
                                            </div>
                                            <div className="relative mt-2.5 h-1.5 overflow-hidden rounded-full bg-subtle">
                                                <motion.div
                                                    variants={{
                                                        hidden: { scaleX: 0 },
                                                        show: {
                                                            scaleX: skill.proficiency / 100,
                                                            transition: {
                                                                duration: 1.4,
                                                                delay: 0.2 + si * 0.1,
                                                                ease,
                                                            },
                                                        },
                                                    }}
                                                    className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                                                />
                                            </div>
                                        </li>
                                    ))}
                                </motion.ul>
                            </SpotlightCard>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
