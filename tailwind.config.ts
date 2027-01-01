import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Largest first, each size also applies to the smaller ones
    screens: {
      laptop: { max: "1500px" },
      tablet: { max: "950px" },
      phone: { max: "480px" },
      tiny: { max: "320px" },
    },
    extend: {
      colors: {
        primary: "#111415",
        secondary: "#161A1B",
        accent: "#0f1011",
        steel: "#313b3d",
        body: "#7F97A1",
        muted: "#53646a",
        bright: "#c6d3d7",
        hobby: {
          work: "#68e1a7",
          freetime: "#437ce0",
          culture: "#e59f30",
          other: "#a330e5",
          like: "#dd4444",
        },
      },
      maxWidth: {
        content: "1350px",
      },
      fontFamily: {
        signature: ["TheScientist", "sans-serif"],
      },
      keyframes: {
        glow: {
          to: { color: "white", boxShadow: "0 0px 10px rgb(191, 243, 255)" },
        },
      },
      animation: {
        glow: "glow .75s 2 alternate ease-out",
      },
    },
  },
  // The reset would override the default heading, paragraph and image styles this design builds on
  corePlugins: {
    preflight: false,
  },
  plugins: [],
};
export default config;
