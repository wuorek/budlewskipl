import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['var(--font-inter)'],
                outfit: ['var(--font-outfit)'],
            },
            colors: {
                orange: {
                    500: '#f97316',
                    600: '#ea580c',
                }
            }
        },
    },
    plugins: [],
};

export default config;
