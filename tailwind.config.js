/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#c20a0a",
                "background-light": "#f8f5f5",
                "background-dark": "#1a0d0d",
                "surface-dark": "#2a1515",
                "text-silver": "#e0dada",
                "border-dark": "#492222",
            },
            fontFamily: {
                "display": ["Manrope", "sans-serif"]
            },
            borderRadius: {
                DEFAULT: "0.25rem",
                lg: "0.5rem",
                xl: "0.75rem",
                full: "9999px"
            },
        },
    },
    plugins: [],
}
