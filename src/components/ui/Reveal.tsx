"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

type RevealProps = HTMLMotionProps<"div"> & {
    delay?: number;
    y?: number;
};

/** Fades + lifts + un-blurs its children the first time they scroll into view. */
export function Reveal({ delay = 0, y = 28, children, ...rest }: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ duration: 0.8, delay, ease }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

/** Splits a string into words that slide up from a mask, one after another. */
export function SplitWords({
    text,
    className = "",
    wordClassName = "",
    delay = 0,
    stagger = 0.06,
    animateOnMount = false,
}: {
    text: string;
    className?: string;
    wordClassName?: string;
    delay?: number;
    stagger?: number;
    animateOnMount?: boolean;
}) {
    const words = text.split(" ");
    const trigger = animateOnMount
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

    return (
        <motion.span
            className={className}
            initial="hidden"
            {...trigger}
            transition={{ staggerChildren: stagger, delayChildren: delay }}
            aria-label={text}
        >
            {words.map((word, i) => (
                <span
                    key={`${word}-${i}`}
                    className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
                    aria-hidden
                >
                    <motion.span
                        className={`inline-block ${wordClassName}`}
                        variants={{
                            hidden: { y: "110%", rotate: 4 },
                            show: {
                                y: "0%",
                                rotate: 0,
                                transition: { duration: 0.9, ease },
                            },
                        }}
                    >
                        {word}
                        {i < words.length - 1 ? " " : ""}
                    </motion.span>
                </span>
            ))}
        </motion.span>
    );
}
