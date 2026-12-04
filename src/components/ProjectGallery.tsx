"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { Project } from "@/lib/data";
import { ArrowUpRight, ChevronLeft, ChevronRight, Close } from "./ui/Icons";
import { ease } from "./ui/Reveal";

export default function ProjectGallery({
    project,
    onClose,
}: {
    project: Project | null;
    onClose: () => void;
}) {
    const [[index, dir], setState] = useState<[number, number]>([0, 0]);
    const count = project?.images.length ?? 0;

    const paginate = useCallback(
        (d: number) =>
            setState(([i]) => [(i + d + count) % Math.max(count, 1), d]),
        [count],
    );

    useEffect(() => {
        setState([0, 0]);
    }, [project]);

    useEffect(() => {
        if (!project) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            if (e.key === "ArrowRight") paginate(1);
            if (e.key === "ArrowLeft") paginate(-1);
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [project, onClose, paginate]);

    return (
        <AnimatePresence>
            {project && (
                <motion.div
                    key="gallery"
                    role="dialog"
                    aria-modal="true"
                    aria-label={`${project.title} gallery`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[80] flex flex-col bg-black/90 text-white backdrop-blur-xl"
                    onClick={onClose}
                >
                    {/* Top bar */}
                    <div
                        className="flex items-center justify-between gap-4 px-5 py-4 md:px-8"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="min-w-0">
                            <p className="truncate font-display text-lg font-semibold md:text-xl">
                                {project.title}
                            </p>
                            <p className="text-sm text-white/60">
                                <span className="tabular-nums">
                                    {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                                </span>{" "}
                                · {project.tagline}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            {project.links.map((l) => (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hidden items-center gap-1 rounded-full border border-white/20 px-4 py-2 text-sm transition-colors hover:bg-white hover:text-black sm:inline-flex"
                                >
                                    {l.label}
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                </a>
                            ))}
                            <button
                                onClick={onClose}
                                aria-label="Close gallery"
                                className="grid h-11 w-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-black"
                            >
                                <Close className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* Stage */}
                    <div className="relative flex-1 overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <AnimatePresence initial={false} custom={dir}>
                            <motion.div
                                key={index}
                                custom={dir}
                                variants={{
                                    enter: (d: number) => ({ x: d > 0 ? "60%" : d < 0 ? "-60%" : 0, opacity: 0, scale: 0.96 }),
                                    center: { x: 0, opacity: 1, scale: 1 },
                                    exit: (d: number) => ({ x: d > 0 ? "-60%" : "60%", opacity: 0, scale: 0.96 }),
                                }}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.55, ease }}
                                drag="x"
                                dragConstraints={{ left: 0, right: 0 }}
                                dragElastic={0.6}
                                onDragEnd={(_, info) => {
                                    if (info.offset.x < -80) paginate(1);
                                    else if (info.offset.x > 80) paginate(-1);
                                }}
                                className="absolute inset-0 cursor-grab px-4 py-2 active:cursor-grabbing md:px-24"
                            >
                                <div className="relative h-full w-full">
                                    <Image
                                        src={project.images[index]}
                                        alt={`${project.title} screenshot ${index + 1}`}
                                        fill
                                        priority
                                        sizes="(max-width: 768px) 100vw, 1280px"
                                        className="pointer-events-none select-none object-contain"
                                        draggable={false}
                                    />
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        {count > 1 && (
                            <>
                                <button
                                    onClick={() => paginate(-1)}
                                    aria-label="Previous image"
                                    className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white hover:text-black md:grid md:left-6"
                                >
                                    <ChevronLeft className="h-5 w-5" />
                                </button>
                                <button
                                    onClick={() => paginate(1)}
                                    aria-label="Next image"
                                    className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white hover:text-black md:grid md:right-6"
                                >
                                    <ChevronRight className="h-5 w-5" />
                                </button>
                            </>
                        )}
                    </div>

                    {/* Thumbnails */}
                    <div
                        className="flex justify-center gap-2 overflow-x-auto px-5 py-5"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {project.images.map((src, i) => (
                            <button
                                key={src}
                                onClick={() => setState([i, i > index ? 1 : -1])}
                                aria-label={`Show image ${i + 1}`}
                                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition-all duration-300 ${i === index ? "ring-2 ring-white" : "opacity-40 hover:opacity-80"}`}
                            >
                                <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                            </button>
                        ))}
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
