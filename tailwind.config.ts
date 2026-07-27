import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./scenes/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        dominant: {
          DEFAULT: "#0D0D0D",
          dark: "#1A1A1A",
        },
        secondary: {
          DEFAULT: "#1E1E24",
          surface: "#2D2B38",
        },
        accent: {
          DEFAULT: "#C9A84C",
          hover: "#D8B75B",
        },
        destructive: "#C93B3B",
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
    },
  },
  plugins: [],
};
export default config;
