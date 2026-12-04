"use client";

import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useSpring,
    useTransform,
} from "framer-motion";
import {
    useEffect,
    useRef,
    useState,
    type MouseEvent,
    type ReactNode,
} from "react";

/** Sets --mx / --my CSS variables so `.spotlight` cards glow under the cursor. */
export function trackSpotlight(e: MouseEvent<HTMLElement>) {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function SpotlightCard({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div onMouseMove={trackSpotlight} className={`card spotlight ${className}`}>
            {children}
        </div>
    );
}

/** Element that is gently pulled toward the cursor. */
export function Magnetic({
    children,
    strength = 0.35,
    className = "",
}: {
    children: ReactNode;
    strength?: number;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
    const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

    const onMove = (e: MouseEvent<HTMLDivElement>) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={onMove}
            onMouseLeave={reset}
            style={{ x: sx, y: sy }}
            className={`inline-block ${className}`}
        >
            {children}
        </motion.div>
    );
}

/** 3D tilt that follows the pointer. */
export function Tilt({
    children,
    className = "",
    max = 10,
}: {
    children: ReactNode;
    className?: string;
    max?: number;
}) {
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const rx = useSpring(useTransform(py, [0, 1], [max, -max]), {
        stiffness: 150,
        damping: 18,
    });
    const ry = useSpring(useTransform(px, [0, 1], [-max, max]), {
        stiffness: 150,
        damping: 18,
    });

    return (
        <motion.div
            className={className}
            style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
            onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                px.set((e.clientX - r.left) / r.width);
                py.set((e.clientY - r.top) / r.height);
            }}
            onMouseLeave={() => {
                px.set(0.5);
                py.set(0.5);
            }}
        >
            {children}
        </motion.div>
    );
}

/** Counts up from 0 when scrolled into view. */
export function CountUp({
    to,
    suffix = "",
    duration = 1.8,
}: {
    to: number;
    suffix?: string;
    duration?: number;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
    const [val, setVal] = useState(0);

    useEffect(() => {
        if (!inView) return;
        const controls = animate(0, to, {
            duration,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setVal(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, to, duration]);

    return (
        <span ref={ref} className="tabular-nums">
            {val}
            {suffix}
        </span>
    );
}

/** Infinite horizontally scrolling strip. Content is duplicated for a seamless loop. */
export function Marquee({
    children,
    speed = 40,
    reverse = false,
    className = "",
}: {
    children: ReactNode;
    speed?: number;
    reverse?: boolean;
    className?: string;
}) {
    return (
        <div className={`group flex overflow-hidden mask-fade-x ${className}`}>
            <div
                className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]"
                style={
                    {
                        "--marquee-speed": `${speed}s`,
                        animationDirection: reverse ? "reverse" : "normal",
                    } as React.CSSProperties
                }
            >
                <div className="flex shrink-0 items-center">{children}</div>
                <div className="flex shrink-0 items-center" aria-hidden>
                    {children}
                </div>
            </div>
        </div>
    );
}
