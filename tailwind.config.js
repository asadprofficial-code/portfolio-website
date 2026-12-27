/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#1F7A63", dark: "#17604E", light: "#E3F2EC" },
        ink: { DEFAULT: "#081C2D", muted: "#4A5862" },
        line: "#DDE3E7", gray: "#9AA3A8",
      },
      maxWidth: { site: "1160px" },
    },
  },
  plugins: [],
};
