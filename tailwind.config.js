/** @type {import('tailwindcss').Config} */
const token = (name) => `hsl(var(--${name}) / <alpha-value>)`;

module.exports = {
    darkMode: "class",
    content: [
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/lib/**/*.{js,ts}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["var(--font-sans)", "system-ui", "sans-serif"],
                display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
                serif: ["var(--font-serif)", "Georgia", "serif"],
            },
            colors: {
                bg: token("bg"),
                fg: token("fg"),
                muted: token("muted"),
                subtle: token("subtle"),
                card: token("card"),
                line: token("line"),
                primary: token("primary"),
                secondary: token("secondary"),
                accent: token("accent"),
            },
            maxWidth: {
                shell: "76rem",
            },
            keyframes: {
                marquee: {
                    from: { transform: "translateX(0)" },
                    to: { transform: "translateX(-50%)" },
                },
                "spin-slow": {
                    to: { transform: "rotate(360deg)" },
                },
                aurora: {
                    "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
                    "33%": { transform: "translate3d(8%, -6%, 0) scale(1.15)" },
                    "66%": { transform: "translate3d(-6%, 6%, 0) scale(0.92)" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0)" },
                    "50%": { transform: "translateY(-10px)" },
                },
                shimmer: {
                    from: { backgroundPosition: "200% 0" },
                    to: { backgroundPosition: "-200% 0" },
                },
                ping2: {
                    "75%, 100%": { transform: "scale(2.4)", opacity: "0" },
                },
            },
            animation: {
                marquee: "marquee var(--marquee-speed, 40s) linear infinite",
                "spin-slow": "spin-slow 8s linear infinite",
                aurora: "aurora 18s ease-in-out infinite",
                float: "float 6s ease-in-out infinite",
                shimmer: "shimmer 6s linear infinite",
                ping2: "ping2 1.8s cubic-bezier(0,0,0.2,1) infinite",
            },
        },
    },
    plugins: [],
};
