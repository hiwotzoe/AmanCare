import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        lavender: {
          50: "#F5F3FF",
          100: "#EDE9FE",
          200: "#DDD6FE",
          500: "#8B7FD7",
          600: "#7C3AED",
        },
        teal: {
          50: "#F0FDFA",
          100: "#CCFBF1",
          500: "#06B6D4",
          700: "#0E7490",
        },
        cream: {
          50: "#FDFBF7",
          100: "#F8F6F0",
        },
        rose: {
          50: "#FFF1F2",
          100: "#FCE7F3",
          400: "#F472B6",
        },
      },
    },
  },
  plugins: [],
};
export default config;
