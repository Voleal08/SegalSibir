/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0ea5e9", // Sky Blue
        secondary: "#64748b", // Slate
        background: "#0f172a", // Dark Blue Slate
        card: "rgba(30, 41, 59, 0.8)", // Dark Card with transparency
        textPrimary: "#e2e8f0", // Light Text
        textSecondary: "#94a3b8", // Muted Text
        success: "#22c55e", // Green
        warning: "#f59e0b", // Yellow-Orange
        danger: "#ef4444", // Red
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'lg': '0 10px 30px rgba(0,0,0,0.3)',
        'xl': '0 20px 40px rgba(0,0,0,0.5)',
      },
      borderColor: {
        DEFAULT: 'rgba(148, 163, 184, 0.1)', // Muted border for cards
      }
    },
  },
  plugins: [],
};