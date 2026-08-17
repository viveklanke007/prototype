/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1B5E20",
          hover: "#144718",
          dark: "#0F3812",
          light: "#E8F5E9",
        },
        greenAccent: {
          DEFAULT: "#66BB6A",
          hover: "#4CAF50",
          light: "#A5D6A7",
        },
        mint: {
          50: "#F4F9F5",
          100: "#E8F5E9",
          200: "#C8E6C9",
          300: "#A5D6A7",
          400: "#81C784",
          500: "#66BB6A",
          700: "#388E3C",
          800: "#2E7D32",
          900: "#1B5E20",
        },
        peach: {
          50: "#FCF9F5",
          100: "#FAF5EF",
          200: "#F5ECE1",
          300: "#EBDDCB",
          400: "#DFCCB2",
        },
        canvas: {
          DEFAULT: "#FAF5EF",
          subtle: "#F5ECE1",
          card: "#FFFDFB",
          border: "#E8DBC9",
        },
        charcoal: {
          DEFAULT: "#181E19",
          secondary: "#4E5D50",
          tertiary: "#7A8A7C",
          border: "#E2D8CA",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          hover: "#20BA5A",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Playfair Display", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 1px 3px 0 rgba(27, 94, 32, 0.04), 0 1px 2px -1px rgba(27, 94, 32, 0.04)",
        card: "0 4px 20px -2px rgba(24, 30, 25, 0.05), 0 2px 6px -1px rgba(24, 30, 25, 0.02)",
        elevated: "0 12px 36px -4px rgba(24, 30, 25, 0.08), 0 4px 12px -2px rgba(24, 30, 25, 0.04)",
      },
    },
  },
  plugins: [],
};
