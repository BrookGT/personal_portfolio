import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeScript } from "@/components/ThemeProvider";

const sans = Inter({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

const display = Bricolage_Grotesque({
    subsets: ["latin"],
    variable: "--font-display",
    display: "swap",
    adjustFontFallback: false,
});

const serif = Instrument_Serif({
    subsets: ["latin"],
    weight: "400",
    style: ["normal", "italic"],
    variable: "--font-serif",
    display: "swap",
    adjustFontFallback: false,
});

const title = "Biruk Gebisa — Software Engineer & UI/UX Designer";
const description =
    "Biruk Gebisa designs and engineers web and mobile products end-to-end: React, Next.js, React Native and Figma. Based in Addis Ababa, Ethiopia.";

export const metadata: Metadata = {
    title,
    description,
    keywords: [
        "Biruk Gebisa",
        "Software Engineer",
        "UI/UX Designer",
        "React Native",
        "Next.js",
        "Ethiopia",
        "Portfolio",
    ],
    authors: [{ name: "Biruk Gebisa" }],
    openGraph: {
        title,
        description,
        type: "website",
        images: [{ url: "/img/portrait.webp", width: 900, height: 900 }],
    },
    twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: dark)", color: "#09090b" },
        { media: "(prefers-color-scheme: light)", color: "#f9f8f6" },
    ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`dark ${sans.variable} ${display.variable} ${serif.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeScript }} />
            </head>
            <body>
                <ThemeProvider>{children}</ThemeProvider>
            </body>
        </html>
    );
}
