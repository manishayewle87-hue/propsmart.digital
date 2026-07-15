// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  darkMode: "media", // or 'class'
  theme: {
    extend: {
      colors: {
        "midnight-navy": "#0a0f2c",
        "royal-blue": "#2b3b8c",
        "champagne-gold": "#d4b96a"
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Playfair Display", "serif"]
      }
    }
  },
  plugins: []
};
