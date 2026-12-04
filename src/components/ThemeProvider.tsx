"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

export const THEME_KEY = "bg-theme";

/** Runs before paint (inlined in <head>) so the correct theme shows with no flash. */
export const themeScript = `(function(){try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t='dark'}document.documentElement.classList.toggle('dark',t==='dark')}catch(e){document.documentElement.classList.add('dark')}})()`;

const ThemeContext = createContext<{ theme: Theme; toggleTheme: () => void }>({
    theme: "dark",
    toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("dark");

    useEffect(() => {
        setTheme(
            document.documentElement.classList.contains("dark") ? "dark" : "light",
        );
    }, []);

    const toggleTheme = useCallback(() => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        const apply = () => {
            document.documentElement.classList.toggle("dark", next === "dark");
            localStorage.setItem(THEME_KEY, next);
            setTheme(next);
        };
        // Smooth cross-fade where the View Transitions API is supported.
        const doc = document as Document & {
            startViewTransition?: (cb: () => void) => unknown;
        };
        if (
            doc.startViewTransition &&
            !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
            doc.startViewTransition(apply);
        } else {
            apply();
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);
