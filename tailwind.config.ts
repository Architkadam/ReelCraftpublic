import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        dark: {
          900: "hsl(15 15% 4%)",
          800: "hsl(15 10% 8%)",
          700: "hsl(15 8% 12%)",
          600: "hsl(15 6% 16%)",
        },
        orange: {
          100: "hsl(24 100% 95%)",
          200: "hsl(24 100% 90%)",
          300: "hsl(24 100% 80%)",
          400: "hsl(24 100% 70%)",
          500: "hsl(24 100% 55%)",
          600: "hsl(24 100% 45%)",
          700: "hsl(24 100% 35%)",
          800: "hsl(24 100% 25%)",
          900: "hsl(24 100% 15%)",
        },
        teal: {
          100: "hsl(180 100% 90%)",
          200: "hsl(180 100% 80%)",
          300: "hsl(180 100% 70%)",
          400: "hsl(180 100% 50%)",
          500: "hsl(180 100% 40%)",
          600: "hsl(180 85% 30%)",
          700: "hsl(180 70% 25%)",
          800: "hsl(180 60% 20%)",
          900: "hsl(180 50% 15%)",
        },
        amber: {
          100: "hsl(45 100% 95%)",
          200: "hsl(45 100% 90%)",
          300: "hsl(45 100% 80%)",
          400: "hsl(45 100% 60%)",
          500: "hsl(45 100% 50%)",
          600: "hsl(45 100% 40%)",
          700: "hsl(45 100% 30%)",
          800: "hsl(45 100% 20%)",
          900: "hsl(45 100% 10%)",
        }
      },
      fontFamily: {
        sans: ["Inter", "var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        "pulse-slow": {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        }
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "pulse-slow": "pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
