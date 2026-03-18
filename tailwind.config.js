/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive) / <alpha-value>)",
          foreground: "hsl(var(--destructive-foreground) / <alpha-value>)",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        royal: {
          purple: '#4f46e5',
          'purple-dark': '#4338ca',
          'purple-light': '#818cf8',
        },
        romantic: {
          pink: '#ec4899',
          'pink-light': '#f9a8d4',
        },
        gold: {
          DEFAULT: '#fbbf24',
          light: '#fcd34d',
        },
        medieval: {
          dark: '#0f0a1e',
          purple: '#1a103c',
          'light-purple': '#2d1b69',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        'cinzel-decorative': ['Cinzel Decorative', 'cursive'],
        crimson: ['Crimson Text', 'serif'],
      },
      borderRadius: {
        xl: "calc(var(--radius) + 4px)",
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xs: "calc(var(--radius) - 6px)",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
        'glow-gold': '0 0 20px rgba(251, 191, 36, 0.5)',
        'glow-purple': '0 0 20px rgba(79, 70, 229, 0.5)',
        'glow-pink': '0 0 20px rgba(236, 72, 153, 0.5)',
        'card-3d': '0 20px 40px rgba(0, 0, 0, 0.4)',
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "caret-blink": {
          "0%,70%,100%": { opacity: "1" },
          "20%,50%": { opacity: "0" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "twinkle": {
          "0%, 100%": { opacity: "0.7", transform: "scale(0.7)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 10px #fbbf24, 0 0 20px #fbbf24" },
          "50%": { boxShadow: "0 0 20px #fbbf24, 0 0 40px #fbbf24, 0 0 60px #fbbf24" },
        },
        "heartbeat": {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.1)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.1)" },
          "70%": { transform: "scale(1)" },
        },
        "drift": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(100vw)" },
        },
        "spin-slow": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "wiggle": {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        "sparkle": {
          "0%, 100%": { opacity: "0", transform: "scale(0) rotate(0deg)" },
          "50%": { opacity: "1", transform: "scale(1) rotate(180deg)" },
        },
        "fly": {
          "0%": { transform: "translateX(-100px) translateY(0) scaleX(1)" },
          "25%": { transform: "translateX(25vw) translateY(-20px) scaleX(1)" },
          "50%": { transform: "translateX(50vw) translateY(10px) scaleX(1)" },
          "75%": { transform: "translateX(75vw) translateY(-30px) scaleX(1)" },
          "100%": { transform: "translateX(calc(100vw + 100px)) translateY(0) scaleX(1)" },
        },
        "fly-reverse": {
          "0%": { transform: "translateX(calc(100vw + 100px)) translateY(0) scaleX(-1)" },
          "25%": { transform: "translateX(75vw) translateY(-15px) scaleX(-1)" },
          "50%": { transform: "translateX(50vw) translateY(20px) scaleX(-1)" },
          "75%": { transform: "translateX(25vw) translateY(-25px) scaleX(-1)" },
          "100%": { transform: "translateX(-100px) translateY(0) scaleX(-1)" },
        },
        "unfurl": {
          "0%": { transform: "scaleY(0)", opacity: "0" },
          "100%": { transform: "scaleY(1)", opacity: "1" },
        },
        "slide-up": {
          "0%": { transform: "translateY(50px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-50px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "scale-in": {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "bounce-in": {
          "0%": { transform: "scale(0)", opacity: "0" },
          "50%": { transform: "scale(1.1)" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        "firework-burst": {
          "0%": { transform: "translate(0, 0) scale(1)", opacity: "1" },
          "100%": { transform: "translate(var(--tw-translate-x), var(--tw-translate-y)) scale(0)", opacity: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "caret-blink": "caret-blink 1.25s ease-out infinite",
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float-slow 8s ease-in-out infinite",
        "twinkle": "twinkle 4s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2s ease-in-out infinite",
        "pulse-glow-slow": "pulse-glow 3s ease-in-out infinite",
        "heartbeat": "heartbeat 1.5s ease-in-out infinite",
        "drift": "drift 20s linear infinite",
        "spin-slow": "spin-slow 20s linear infinite",
        "wiggle": "wiggle 1s ease-in-out infinite",
        "sparkle": "sparkle 2s ease-in-out infinite",
        "fly": "fly 15s linear infinite",
        "fly-reverse": "fly-reverse 18s linear infinite",
        "unfurl": "unfurl 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-up": "slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-down": "slide-down 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fade-in 0.6s ease-out forwards",
        "scale-in": "scale-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards",
        "bounce-in": "bounce-in 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
}
