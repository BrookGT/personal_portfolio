/* ------------------------------------------------------------------ */
/*  All portfolio content lives here — edit this file to update site.  */
/* ------------------------------------------------------------------ */

export const profile = {
    name: "Biruk Gebisa",
    short: "Biruk",
    role: "Software Engineer & UI/UX Designer",
    location: "Addis Ababa, Ethiopia",
    timezone: "Africa/Addis_Ababa",
    email: "birukgebisa7@gmail.com",
    portrait: "/img/portrait.webp",
    workPhoto: "/img/photo-experience.webp",
};

export const socials = [
    { name: "GitHub", handle: "@BrookGT", url: "https://github.com/BrookGT" },
    {
        name: "LinkedIn",
        handle: "Biruk Gebisa",
        url: "https://www.linkedin.com/in/biruk-gebisa-285b64395/",
    },
    { name: "Telegram", handle: "@Biruk_GT", url: "https://t.me/Biruk_GT" },
] as const;

export const navLinks = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Work" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

export const heroStats = [
    { value: 20, suffix: "+", label: "Projects shipped" },
    { value: 6, suffix: "", label: "Design systems" },
    { value: 200, suffix: "+", label: "DSA problems solved" },
    { value: 3, suffix: "", label: "Platforms · Web, Mobile, SaaS" },
];

export const marqueeTech = [
    "Next.js",
    "React",
    "React Native",
    "TypeScript",
    "Figma",
    "Node.js",
    "NestJS",
    "Tailwind CSS",
    "Expo",
    "MongoDB",
    "Socket.IO",
    "WebRTC",
    "Flutter",
    "Express",
];

export const focusAreas = [
    {
        title: "Design systems",
        detail: "Token-driven, consistent and accessible component libraries.",
    },
    {
        title: "Engineering",
        detail: "Next.js, React Native and TypeScript, built to scale.",
    },
    {
        title: "Collaboration",
        detail: "Clear handoffs, fast iteration and honest communication.",
    },
];

export type SkillGroup = {
    category: string;
    blurb: string;
    items: { name: string; level: string; proficiency: number }[];
};

export const skills: SkillGroup[] = [
    {
        category: "Frontend",
        blurb: "Interfaces that feel fast and look sharp.",
        items: [
            { name: "React", level: "Advanced", proficiency: 90 },
            { name: "Next.js", level: "Advanced", proficiency: 90 },
            { name: "Tailwind CSS", level: "Advanced", proficiency: 88 },
            { name: "HTML/CSS", level: "Expert", proficiency: 95 },
        ],
    },
    {
        category: "Mobile",
        blurb: "Native-feeling apps from a single codebase.",
        items: [
            { name: "React Native", level: "Expert", proficiency: 92 },
            { name: "Flutter", level: "Advanced", proficiency: 80 },
        ],
    },
    {
        category: "Backend",
        blurb: "Reliable APIs and real-time services.",
        items: [
            { name: "Node.js", level: "Advanced", proficiency: 85 },
            { name: "Express", level: "Advanced", proficiency: 82 },
        ],
    },
    {
        category: "UI/UX Design",
        blurb: "Research-led flows, pixel-precise visuals.",
        items: [
            { name: "Figma", level: "Advanced", proficiency: 90 },
            { name: "Adobe Illustrator", level: "Intermediate", proficiency: 75 },
            { name: "Canva", level: "Expert", proficiency: 92 },
        ],
    },
    {
        category: "Problem Solving",
        blurb: "Algorithms that keep systems efficient.",
        items: [
            { name: "DSA", level: "Advanced", proficiency: 85 },
            { name: "LeetCode", level: "200+ problems", proficiency: 80 },
            { name: "Codeforces", level: "Active", proficiency: 78 },
        ],
    },
];

export type ProjectKind = "Engineering" | "Design";

export type Project = {
    title: string;
    tagline: string;
    description: string;
    kind: ProjectKind;
    platform: string;
    images: string[];
    fit: "cover" | "contain";
    techStack: string[];
    links: { label: string; href: string }[];
    featured?: boolean;
};

const imgs = (base: string, nums: (number | string)[]) =>
    nums.map((n) => `/img/${base}${n}.webp`);

export const projects: Project[] = [
    {
        title: "Bete",
        tagline: "Rental & property marketplace",
        description:
            "A mobile app where users post rental listings or properties for sale with location, chat in-app with landlords, and track rent due dates with a built-in rent management system.",
        kind: "Engineering",
        platform: "Mobile app",
        images: imgs("bete-mobile-app-", [4, 1, 2, 3, 5, 6, 7, 9, 8]),
        fit: "contain",
        techStack: ["React Native", "Expo", "TypeScript"],
        links: [],
        featured: true,
    },
    {
        title: "Digital Wedding Invitations",
        tagline: "Personalised invitation sites for couples",
        description:
            "Client work: custom wedding invitation websites with a personal link for every guest. Each site opens with a wax-seal envelope animation and includes bilingual Amharic/English content, a date calendar with add-to-calendar, venue maps and directions, and a Telegram bot QR code where guests share photos and blessings.",
        kind: "Engineering",
        platform: "Website · Client work",
        images: imgs("wedding-invitation-", [1, 2, 3, 4, 5]),
        fit: "cover",
        techStack: ["Next.js", "Google Maps", "Telegram Bot"],
        links: [
            {
                label: "Live example",
                href: "https://ab-and-sel-wedding-invitation.vercel.app/invite/Guest",
            },
        ],
    },
    {
        title: "Live Communication Platform",
        tagline: "Real-time video & chat",
        description:
            "Real-time communication platform with live messaging and peer-to-peer video calls. Next.js frontend, NestJS backend, Socket.IO and WebRTC.",
        kind: "Engineering",
        platform: "Web app",
        images: imgs("live-communication-platform-", [1, 2, 3, 4, 5, 6]),
        fit: "cover",
        techStack: ["Next.js", "NestJS", "Socket.IO", "WebRTC"],
        links: [
            { label: "Frontend", href: "https://github.com/BrookGT/lcp-frontend" },
            { label: "Backend", href: "https://github.com/BrookGT/lcp-backend" },
        ],
    },
    {
        title: "Library Management System",
        tagline: "Full-stack library platform",
        description:
            "Full-stack website with member-facing pages and an admin dashboard featuring a live activity feed.",
        kind: "Engineering",
        platform: "Web app",
        images: imgs("library-management-system-", [1, 3, 4, 5, 6, 7, 8, 2]),
        fit: "cover",
        techStack: ["React", "Express.js", "MongoDB"],
        links: [
            {
                label: "GitHub",
                href: "https://github.com/BrookGT/Library-Management-System",
            },
        ],
    },
    {
        title: "Melanated E-commerce",
        tagline: "Storefront for a fashion brand",
        description:
            "Responsive e-commerce storefront built with Next.js and Tailwind CSS, shipped and live.",
        kind: "Engineering",
        platform: "Website",
        images: imgs("e-commerce-website-", [1, 2, 3, 4, 5]),
        fit: "cover",
        techStack: ["Next.js", "Tailwind CSS"],
        links: [
            {
                label: "Live site",
                href: "https://melanated-princess-website-b8vc.vercel.app/",
            },
        ],
    },
    {
        title: "REV Fitness",
        tagline: "Fitness tracking app UI · 50+ screens",
        description:
            "Mobile UI in Figma covering onboarding, goals, live workout tracking, progress analytics and social challenges, with motion-ready prototypes.",
        kind: "Design",
        platform: "Mobile UI",
        images: imgs("fitness-app-ui-", [1, 2, 3, 4, 5]),
        fit: "cover",
        techStack: ["Figma", "UI/UX Design", "Prototyping"],
        links: [
            {
                label: "Figma",
                href: "https://www.figma.com/design/eLjv97lAAr3qZcV2SMGt6W/REV-Fitness?node-id=1-19&t=V544XnHhHkPcyoNy-1",
            },
        ],
    },
    {
        title: "Easy Rent",
        tagline: "Rental app prototype",
        description:
            "Interactive Figma prototype of the Easy Rent app with a polished visual design system.",
        kind: "Design",
        platform: "Mobile UI",
        images: imgs("easy-rent-mobile-ui-", [3, 1, 2, 0]),
        fit: "contain",
        techStack: ["Figma", "UI/UX Design"],
        links: [
            {
                label: "Figma",
                href: "https://www.figma.com/design/z9tZ5ey3JgyMI6qOlQo1Lz/Easy-Rent-app?node-id=84-2&t=Rf9I1lUip3FEyH5r-1",
            },
        ],
    },
    {
        title: "Gift Shop Store",
        tagline: "E-commerce design with checkout",
        description:
            "Figma screens for a gift store, covering browsing through a complete checkout flow.",
        kind: "Design",
        platform: "Web UI",
        images: ["/img/ecommerce1.webp", ...imgs("ecommerce-", [2, 3, 4])],
        fit: "cover",
        techStack: ["Figma", "UI/UX Design"],
        links: [
            {
                label: "Figma",
                href: "https://www.figma.com/design/65eYSlofn6BE7A6uDsloAo/Melanated-E-commerce-website?node-id=7-2&t=ArdknqKrGVnUGMuS-1",
            },
        ],
    },
];

export const experiences = [
    {
        title: "UI/UX Design & Development",
        company: "Freelance",
        period: "2023 — Present",
        current: true,
        description: [
            "Designed and developed custom websites for individual clients",
            "Build personalised digital wedding invitation websites for couples",
            "Created user-centered UI/UX designs for product ideas",
            "Implemented responsive designs with modern web technologies",
        ],
        tags: ["Next.js", "React Native", "Figma"],
    },
    {
        title: "Software Design Intern",
        company: "MInArch",
        period: "2023",
        current: false,
        description: [
            "Developed website prototypes and information architecture",
            "Collaborated on software design projects",
            "Created user interface designs and wireframes",
        ],
        tags: ["Prototyping", "IA", "Wireframes"],
    },
];

export const achievements = [
    { title: "LeetCode", value: 200, suffix: "+", caption: "Problems solved" },
    { title: "HackerRank", value: 5, suffix: "★", caption: "Problem-solving badge" },
    { title: "Codeforces", value: null, suffix: "", caption: "Active contest participant" },
];

export const dsaTopics = [
    "Arrays & Strings",
    "Linked Lists",
    "Trees & Graphs",
    "Dynamic Programming",
    "Sorting & Searching",
    "Greedy Algorithms",
];
