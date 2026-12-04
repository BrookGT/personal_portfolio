"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { forwardRef, useEffect, useState } from "react";
import { projects, type Project } from "@/lib/data";
import { ArrowUpRight, Expand } from "./ui/Icons";
import { trackSpotlight } from "./ui/Interactive";
import { ease, Reveal } from "./ui/Reveal";
import { SectionHeading } from "./ui/SectionHeading";
import ProjectGallery from "./ProjectGallery";

const filters = ["All", "Engineering", "Design"] as const;
type Filter = (typeof filters)[number];

/** Image stage: crossfades through screenshots while hovered. */
function Media({
    project,
    active,
    sizes,
    priority = false,
}: {
    project: Project;
    active: boolean;
    sizes: string;
    priority?: boolean;
}) {
    const [i, setI] = useState(0);

    useEffect(() => {
        if (!active) {
            setI(0);
            return;
        }
        const id = setInterval(
            () => setI((n) => (n + 1) % project.images.length),
            1600,
        );
        return () => clearInterval(id);
    }, [active, project.images.length]);

    const src = project.images[i];
    const contain = project.fit === "contain";

    return (
        <div className="absolute inset-0 overflow-hidden">
            <AnimatePresence initial={false}>
                <motion.div
                    key={src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                    className="absolute inset-0"
                >
                    {contain && (
                        <Image
                            src={src}
                            alt=""
                            aria-hidden
                            fill
                            sizes={sizes}
                            className="scale-125 object-cover opacity-70 blur-2xl"
                        />
                    )}
                    <Image
                        src={src}
                        alt={`${project.title} screenshot ${i + 1}`}
                        fill
                        sizes={sizes}
                        priority={priority && i === 0}
                        className={`${contain ? "object-contain" : "object-cover object-top"} transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]`}
                    />
                </motion.div>
            </AnimatePresence>

            {/* progress dots */}
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/30 px-2.5 py-1.5 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                {project.images.map((_, d) => (
                    <span
                        key={d}
                        className={`h-1.5 rounded-full transition-all duration-500 ${d === i ? "w-5 bg-white" : "w-1.5 bg-white/50"}`}
                    />
                ))}
            </div>
        </div>
    );
}

function Links({ project }: { project: Project }) {
    if (!project.links.length) return null;
    return (
        <div className="flex flex-wrap gap-2">
            {project.links.map((l) => (
                <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link inline-flex items-center gap-1.5 rounded-full border border-line bg-subtle/60 px-4 py-2 text-sm font-medium transition-all hover:border-fg hover:bg-fg hover:text-bg"
                >
                    {l.label}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
            ))}
        </div>
    );
}

type CardProps = {
    project: Project;
    index: number;
    onOpen: () => void;
    featured?: boolean;
};

const ProjectCard = forwardRef<HTMLElement, CardProps>(function ProjectCard(
    { project, index, onOpen, featured = false },
    ref,
) {
    const [hover, setHover] = useState(false);
    const num = String(index + 1).padStart(2, "0");

    return (
        <motion.article
            ref={ref}
            layout
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6, ease }}
            onMouseMove={trackSpotlight}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            className={`group card spotlight overflow-hidden ${featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr]" : ""}`}
        >
            <button
                onClick={onOpen}
                aria-label={`Open ${project.title} gallery`}
                className={`relative block w-full overflow-hidden bg-subtle ${featured ? "aspect-[4/3] lg:order-2 lg:aspect-auto lg:min-h-[30rem]" : "aspect-[16/10]"}`}
            >
                <Media
                    project={project}
                    active={hover}
                    priority={featured}
                    sizes={
                        featured
                            ? "(max-width: 1024px) 100vw, 600px"
                            : "(max-width: 768px) 100vw, 600px"
                    }
                />
                <span className="absolute right-4 top-4 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-black/45 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                    {project.images.length} shots
                </span>
            </button>

            <div className={`flex flex-col p-7 md:p-8 ${featured ? "lg:justify-between lg:p-12" : ""}`}>
                <div>
                    <div className="flex items-center gap-3 text-xs">
                        <span className="font-mono text-primary">{num}</span>
                        <span className="h-px w-6 bg-line" />
                        <span className="uppercase tracking-[0.16em] text-muted">
                            {project.platform}
                        </span>
                        {featured && (
                            <span className="ml-auto rounded-full bg-accent/15 px-2.5 py-1 font-medium text-accent">
                                Featured
                            </span>
                        )}
                    </div>
                    <h3
                        className={`mt-5 font-display font-semibold tracking-tight ${featured ? "text-4xl md:text-5xl" : "text-2xl md:text-[1.7rem]"}`}
                    >
                        {project.title}
                    </h3>
                    <p className="mt-1.5 font-serif text-lg italic text-muted">
                        {project.tagline}
                    </p>
                    <p className={`mt-4 leading-relaxed text-muted ${featured ? "md:text-lg" : ""}`}>
                        {project.description}
                    </p>
                </div>

                <div className="mt-7 space-y-6">
                    <div className="flex flex-wrap gap-2">
                        {project.techStack.map((t) => (
                            <span key={t} className="chip">
                                {t}
                            </span>
                        ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <button
                            onClick={onOpen}
                            className="inline-flex items-center gap-1.5 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
                        >
                            View gallery
                            <Expand className="h-3.5 w-3.5" />
                        </button>
                        <Links project={project} />
                    </div>
                </div>
            </div>
        </motion.article>
    );
});

export default function Projects() {
    const [filter, setFilter] = useState<Filter>("All");
    const [open, setOpen] = useState<Project | null>(null);

    const visible = projects.filter((p) => filter === "All" || p.kind === filter);

    return (
        <section id="projects" className="section">
            <div className="shell">
                <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <SectionHeading
                        index="03"
                        eyebrow="Selected work"
                        title="Products shipped"
                        accent="end-to-end."
                        description="Real launches, design systems and prototypes, each one built on careful UX and solid engineering."
                    />
                    <Reveal className="mb-14 md:mb-20">
                        <div
                            role="tablist"
                            aria-label="Filter projects"
                            className="inline-flex rounded-full border border-line bg-card/60 p-1 backdrop-blur"
                        >
                            {filters.map((f) => (
                                <button
                                    key={f}
                                    role="tab"
                                    aria-selected={filter === f}
                                    onClick={() => setFilter(f)}
                                    className={`relative rounded-full px-5 py-2 text-sm font-medium transition-colors ${filter === f ? "text-bg" : "text-muted hover:text-fg"}`}
                                >
                                    {filter === f && (
                                        <motion.span
                                            layoutId="filter-pill"
                                            className="absolute inset-0 rounded-full bg-fg"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="relative">
                                        {f}
                                        <span className="ml-1.5 text-xs opacity-60">
                                            {f === "All"
                                                ? projects.length
                                                : projects.filter((p) => p.kind === f).length}
                                        </span>
                                    </span>
                                </button>
                            ))}
                        </div>
                    </Reveal>
                </div>

                <motion.div layout className="grid gap-5 md:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                        {visible.map((p) => (
                            <ProjectCard
                                key={p.title}
                                project={p}
                                index={projects.indexOf(p)}
                                featured={p.featured && filter !== "Design"}
                                onOpen={() => setOpen(p)}
                            />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>

            <ProjectGallery project={open} onClose={() => setOpen(null)} />
        </section>
    );
}
