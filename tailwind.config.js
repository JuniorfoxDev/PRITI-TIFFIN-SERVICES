export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#ff9220",
        secondary: "#16a34a",
        "background-light": "#fffaf5",
        "background-dark": "#1e1b17",
        "card-light": "#ffffff",
        "card-dark": "#2b241c",
        "border-light": "#ece7e2",
        "border-dark": "#3d352e",
        "text-light": "#1c1917",
        "text-dark": "#f6f4f2",
      },
      fontFamily: {
        display: ["Plus Jakarta Sans", "sans-serif"],
      },
      boxShadow: {
        soft: "0 5px 25px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};
