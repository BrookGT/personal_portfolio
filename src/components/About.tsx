"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { focusAreas, profile } from "@/lib/data";
import { GraduationCap, MapPin } from "./ui/Icons";
import { SpotlightCard } from "./ui/Interactive";
import { Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";

function LocalClock() {
    const [now, setNow] = useState<string>("--:--:--");
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat("en-GB", {
            timeZone: profile.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        });
        const tick = () => setNow(fmt.format(new Date()));
        tick();
        const id = setInterval(tick, 1000);
        return () => clearInterval(id);
    }, []);
    return <span className="tabular-nums">{now}</span>;
}

const focusIcons = ["◆", "⌘", "✦"];

export default function About() {
    return (
        <section id="about" className="section">
            <div className="shell">
                <SectionHeading
                    index="01"
                    eyebrow="About"
                    title="Where design craft meets"
                    accent="engineering discipline."
                    description="I work end-to-end: research, UX flows, visual systems, and production code that holds up as the product grows."
                />

                <div className="grid gap-4 lg:grid-cols-12">
                    {/* Statement */}
                    <Reveal className="lg:col-span-7">
                        <SpotlightCard className="flex h-full flex-col justify-between p-8 md:p-10">
                            <p className="font-display text-2xl font-medium leading-snug tracking-tight md:text-[2rem] md:leading-[1.2]">
                                From prototype to production, I care about{" "}
                                <span className="text-gradient">usable flows</span>,
                                resilient architecture and{" "}
                                <span className="font-serif italic font-normal">
                                    purposeful
                                </span>{" "}
                                visuals.
                            </p>
                            <p className="mt-8 max-w-xl leading-relaxed text-muted">
                                I work closely with founders and teams to test ideas
                                early and launch with confidence. Every pixel and every
                                line of code is there to serve the people using the
                                product.
                            </p>
                        </SpotlightCard>
                    </Reveal>

                    {/* Photo */}
                    <Reveal delay={0.1} className="lg:col-span-5 lg:row-span-2">
                        <div className="card group relative h-full min-h-[22rem] overflow-hidden">
                            <Image
                                src={profile.workPhoto}
                                alt="Biruk working on code at his desk"
                                fill
                                sizes="(max-width: 1024px) 100vw, 40vw"
                                className="object-cover object-[72%_center] transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/10" />
                            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                                Heads-down mode
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                <p className="font-serif text-3xl italic">
                                    &ldquo;Ship it, then make it sing.&rdquo;
                                </p>
                            </div>
                        </div>
                    </Reveal>

                    {/* Location + clock */}
                    <Reveal delay={0.15} className="lg:col-span-4">
                        <SpotlightCard className="relative h-full overflow-hidden p-7">
                            <div className="flex items-center gap-2 text-sm text-muted">
                                <MapPin className="h-4 w-4" /> Based in
                            </div>
                            <p className="mt-2 font-display text-2xl font-semibold tracking-tight">
                                {profile.location}
                            </p>
                            <p className="mt-6 font-mono text-3xl font-medium text-fg/90">
                                <LocalClock />
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">
                                Local time · GMT+3
                            </p>
                            {/* orbit decoration */}
                            <div aria-hidden className="absolute -bottom-16 -right-16 h-48 w-48">
                                <div className="absolute inset-0 rounded-full border border-line" />
                                <div className="absolute inset-6 rounded-full border border-line" />
                                <div className="absolute inset-12 rounded-full border border-primary/40" />
                                <div className="absolute inset-0 animate-spin-slow">
                                    <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-[0_0_16px_hsl(var(--primary))]" />
                                </div>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Education */}
                    <Reveal delay={0.2} className="lg:col-span-3">
                        <SpotlightCard className="flex h-full flex-col justify-between p-7">
                            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/10 text-primary">
                                <GraduationCap className="h-5 w-5" />
                            </span>
                            <div className="mt-8">
                                <p className="text-sm text-muted">Education</p>
                                <p className="mt-1 font-display text-lg font-semibold leading-snug">
                                    B.Sc. Software Engineering
                                </p>
                                <p className="mt-1 text-sm text-muted">
                                    ASTU · Graduated 2026
                                </p>
                            </div>
                        </SpotlightCard>
                    </Reveal>

                    {/* Focus areas */}
                    {focusAreas.map((f, i) => (
                        <Reveal key={f.title} delay={0.1 + i * 0.08} className="lg:col-span-4">
                            <SpotlightCard className="group h-full p-7">
                                <div className="flex items-center justify-between">
                                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-line bg-subtle text-lg text-primary transition-transform duration-500 group-hover:rotate-[20deg] group-hover:scale-110">
                                        {focusIcons[i]}
                                    </span>
                                    <span className="font-mono text-xs text-muted">
                                        0{i + 1}
                                    </span>
                                </div>
                                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">
                                    {f.title}
                                </h3>
                                <p className="mt-2 text-muted">{f.detail}</p>
                            </SpotlightCard>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
