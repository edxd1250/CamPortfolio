import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0B2A3D",
        deep: "#123A52",
        accent: "#2F80ED",
        light: "#F7FAFC",
        graytext: "#4A5568",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(11, 42, 61, 0.08)",
      },
      borderRadius: {
        xl: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
