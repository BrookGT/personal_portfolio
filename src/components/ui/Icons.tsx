import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 24 24",
    "aria-hidden": true,
};

export const ArrowUpRight = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M7 17 17 7M8 7h9v9" />
    </svg>
);

export const ArrowRight = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
);

export const ArrowDown = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
);

export const ArrowUp = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
);

export const ChevronLeft = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="m15 18-6-6 6-6" />
    </svg>
);

export const ChevronRight = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="m9 18 6-6-6-6" />
    </svg>
);

export const Close = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M18 6 6 18M6 6l12 12" />
    </svg>
);

export const Sun = (p: P) => (
    <svg {...stroke} {...p}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
);

export const Moon = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
);

export const Mail = (p: P) => (
    <svg {...stroke} {...p}>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
    </svg>
);

export const Copy = (p: P) => (
    <svg {...stroke} {...p}>
        <rect x="9" y="9" width="12" height="12" rx="2.5" />
        <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </svg>
);

export const Check = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="m5 12 5 5L20 7" />
    </svg>
);

export const Expand = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
);

export const Sparkle = (p: P) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
        <path d="M12 2c.4 4.6 2.9 7.6 8 8-5.1.4-7.6 3.4-8 8-.4-4.6-2.9-7.6-8-8 5.1-.4 7.6-3.4 8-8Z" />
    </svg>
);

export const MapPin = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.5" />
    </svg>
);

export const GraduationCap = (p: P) => (
    <svg {...stroke} {...p}>
        <path d="m2 9 10-5 10 5-10 5L2 9Z" />
        <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </svg>
);

export const GitHub = (p: P) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
        <path
            fillRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            clipRule="evenodd"
        />
    </svg>
);

export const LinkedIn = (p: P) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

export const Telegram = (p: P) => (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
        <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
);

export const socialIcon = { GitHub, LinkedIn, Telegram } as const;
