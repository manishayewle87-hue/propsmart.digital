import type { Config } from "tailwindcss";

export default <Config>{
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        "midnight-navy": "#071321",
        "royal-blue": "#2563EB",
        "champagne-gold": "#C7A96B",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};
