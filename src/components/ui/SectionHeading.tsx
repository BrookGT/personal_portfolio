"use client";

import { Reveal, SplitWords } from "./Reveal";

export function SectionHeading({
    index,
    eyebrow,
    title,
    accent,
    description,
    align = "left",
}: {
    index: string;
    eyebrow: string;
    title: string;
    /** Rendered in italic serif + gradient after the title. */
    accent?: string;
    description?: string;
    align?: "left" | "center";
}) {
    const center = align === "center";
    return (
        <div
            className={`mb-14 md:mb-20 max-w-3xl ${center ? "mx-auto text-center" : ""}`}
        >
            <Reveal className={center ? "flex justify-center" : ""}>
                <span className="eyebrow">
                    <span className="font-mono text-primary">{index}</span>
                    <span className="h-3 w-px bg-line" />
                    {eyebrow}
                </span>
            </Reveal>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
                <SplitWords text={title} />
                {accent && (
                    <>
                        {" "}
                        <SplitWords
                            text={accent}
                            delay={0.15}
                            wordClassName="font-serif italic font-normal text-gradient pr-1"
                        />
                    </>
                )}
            </h2>
            {description && (
                <Reveal delay={0.2}>
                    <p
                        className={`mt-6 text-lg leading-relaxed text-muted ${center ? "mx-auto" : ""} max-w-2xl`}
                    >
                        {description}
                    </p>
                </Reveal>
            )}
        </div>
    );
}
