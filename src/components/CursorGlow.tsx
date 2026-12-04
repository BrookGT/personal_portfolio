"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/** Soft light that trails the cursor (desktop / fine pointers only). */
export default function CursorGlow() {
    const [enabled, setEnabled] = useState(false);
    const x = useMotionValue(-600);
    const y = useMotionValue(-600);
    const sx = useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 });
    const sy = useSpring(y, { stiffness: 120, damping: 20, mass: 0.6 });

    useEffect(() => {
        const mq = window.matchMedia(
            "(pointer: fine) and (prefers-reduced-motion: no-preference)",
        );
        if (!mq.matches) return;
        setEnabled(true);
        const move = (e: PointerEvent) => {
            x.set(e.clientX - 300);
            y.set(e.clientY - 300);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
    }, [x, y]);

    if (!enabled) return null;

    return (
        <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-0 h-[600px] w-[600px] rounded-full opacity-60 dark:opacity-100"
            style={{
                x: sx,
                y: sy,
                background:
                    "radial-gradient(circle, hsl(var(--primary) / 0.10), transparent 60%)",
            }}
        />
    );
}
