/** @type {import('tailwindcss').Config} */
export default {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        black: {
          DEFAULT: "#000",
          100: "#000319",
        },
      },
      fontFamily: {
        sans: ["var(--font-roboto)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
        display: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
// This configuration file sets up Tailwind CSS for a Next.js project.
// It specifies the content paths for Tailwind to scan for class names,
