import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
        center: true,
        padding: "1rem",
    },
    screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
    },
    fontFamily:{
      primary : "var(--font-montserrat)",
      secondary : "var(--font-felipa)",
    },
    
    extend: { 
        colors: {
            primary: "#F4EBD1",
            secondary: "#BA6D4E",
            accent: "#2D553D",
            border: "#D7D7D7"
        },
        boxShadow: {
            "custom": "0 4px 54px 10px rgba(18, 19, 21, 0.06)",
        },
    },
  },
  plugins: [],
};
export default config;
