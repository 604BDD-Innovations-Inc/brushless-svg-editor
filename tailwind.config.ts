import type { Config } from "tailwindcss";

// The parts of Brushless's tailwind.config.ts the editor's class names rely on:
// colour tokens, the custom breakpoints (mxs, maxWidth, 2MaxWidth, and "mouse" for devices
// with a fine pointer) and the "grids-2"/"grids-3" row templates.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    screens: {
      xs: "0px",
      mxs: "380px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
      maxWidth: "1680px",
      "2MaxWidth": "2560px",
    },
    extend: {
      screens: {
        touch: { raw: "(pointer: coarse)" },
        mouse: { raw: "(pointer: fine)" },
      },
      fontSize: { xxs: "10px" },
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        "muted-foreground": "hsl(var(--muted-foreground))",
        "surface-background": "hsl(var(--surface-background))",
        sections: "hsl(var(--sections))",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },
      boxShadow: { accent: "0 0 0 2px hsl(var(--accent) / 0.35)" },
      gridTemplateRows: {
        "grids-2": "minmax(0, auto) minmax(0, 1fr)",
        "grids-3": "minmax(0, auto) minmax(0, auto) minmax(0, 1fr)",
      },
    },
  },
  plugins: [],
};

export default config;
