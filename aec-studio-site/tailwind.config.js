module.exports = {
  content: ["./app/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"], serif: ["var(--font-serif)", "Georgia", "serif"] },
      colors: {
        slate: { 50: "#FAF8F4", 100: "#F3EFE8", 200: "#E5DED2", 300: "#D3C9B8", 400: "#ADA294", 500: "#736A5F", 600: "#5A5249", 700: "#443E37", 800: "#2B2622", 900: "#1C1917", 950: "#14110F" },
        orange: { 50: "#FBF6EA", 400: "#D4AF6A", 500: "#C49B55", 600: "#A67C3A", 700: "#85601F" },
      },
    },
  },
  plugins: [],
};
